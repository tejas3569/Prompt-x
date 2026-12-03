export interface ZipFileEntryInput {
  path: string;
  content: string;
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function concatUint8Arrays(chunks: Uint8Array[]): Uint8Array {
  const total = chunks.reduce((sum, arr) => sum + arr.length, 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

export function buildZipArchive(entries: ZipFileEntryInput[]): Uint8Array {
  const encoder = new TextEncoder();
  const localChunks: Uint8Array[] = [];
  const centralChunks: Uint8Array[] = [];
  let offset = 0;
  let count = 0;

  for (const entry of entries) {
    const cleanPath = entry.path
      .replace(/\\/g, "/")
      .replace(/^\/+/, "")
      .replace(/\.\.\//g, "");
    if (!cleanPath) continue;

    const nameBytes = encoder.encode(cleanPath);
    const dataBytes = encoder.encode(entry.content);
    const crc = crc32(dataBytes);

    // Local file header (30 bytes + filename)
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(localHeader.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true); // version needed
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // compression: 0 (store)
    lv.setUint16(10, 0, true); // mod time
    lv.setUint16(12, 0x5421, true); // mod date
    lv.setUint32(14, crc, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true); // extra field length
    localHeader.set(nameBytes, 30);

    localChunks.push(localHeader, dataBytes);

    // Central directory header (46 bytes + filename)
    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(centralHeader.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0x5421, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, dataBytes.length, true);
    cv.setUint32(24, dataBytes.length, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);

    centralChunks.push(centralHeader);
    offset += localHeader.length + dataBytes.length;
    count += 1;
  }

  const centralDirBytes = concatUint8Arrays(centralChunks);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, count, true);
  ev.setUint16(10, count, true);
  ev.setUint32(12, centralDirBytes.length, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return concatUint8Arrays([...localChunks, centralDirBytes, eocd]);
}

const SKIP_BINARY_EXT =
  /\.(png|jpg|jpeg|gif|webp|ico|svg|pdf|woff2?|ttf|otf|mp3|mp4|webm|exe|dll|so|dylib|bin|wasm|class|jar)$/i;

async function decompressRawDeflate(data: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream !== "undefined") {
    const copy = new Uint8Array(data.byteLength);
    copy.set(data);
    const stream = new Blob([copy.buffer])
      .stream()
      .pipeThrough(new DecompressionStream("deflate-raw"));
    const buf = await new Response(stream).arrayBuffer();
    return new Uint8Array(buf);
  }
  throw new Error("Deflate-raw decompression stream is unavailable in this environment.");
}

export async function extractZipArchive(
  zipBytes: Uint8Array
): Promise<ZipFileEntryInput[]> {
  if (zipBytes.length < 22) {
    throw new Error("Invalid ZIP archive: file is too small.");
  }

  const view = new DataView(
    zipBytes.buffer,
    zipBytes.byteOffset,
    zipBytes.byteLength
  );
  const decoder = new TextDecoder("utf-8", { fatal: false });
  const results: ZipFileEntryInput[] = [];
  let totalDecodedBytes = 0;
  const MAX_DECODED_BYTES = 12 * 1024 * 1024;
  const MAX_FILES = 60;

  // Locate EOCD signature (PK\x05\x06) near archive tail
  const searchMin = Math.max(0, zipBytes.length - 65557);
  let eocdPos = -1;
  for (let i = zipBytes.length - 22; i >= searchMin; i -= 1) {
    if (
      zipBytes[i] === 0x50 &&
      zipBytes[i + 1] === 0x4b &&
      zipBytes[i + 2] === 0x05 &&
      zipBytes[i + 3] === 0x06
    ) {
      eocdPos = i;
      break;
    }
  }

  const parseLocalEntryAt = async (
    localHeaderOffset: number,
    fallbackMethod?: number,
    fallbackCompressedSize?: number
  ): Promise<{ entry: ZipFileEntryInput | null; nextOffset: number }> => {
    if (localHeaderOffset + 30 > zipBytes.length) {
      return { entry: null, nextOffset: zipBytes.length };
    }
    const sig = view.getUint32(localHeaderOffset, true);
    if (sig !== 0x04034b50) {
      return { entry: null, nextOffset: zipBytes.length };
    }
    const method = fallbackMethod ?? view.getUint16(localHeaderOffset + 8, true);
    const compSize =
      fallbackCompressedSize ?? view.getUint32(localHeaderOffset + 18, true);
    const nameLen = view.getUint16(localHeaderOffset + 26, true);
    const extraLen = view.getUint16(localHeaderOffset + 28, true);
    const nameStart = localHeaderOffset + 30;
    const dataStart = nameStart + nameLen + extraLen;
    const dataEnd = Math.min(zipBytes.length, dataStart + compSize);

    const relPath = decoder
      .decode(zipBytes.subarray(nameStart, nameStart + nameLen))
      .replace(/\\/g, "/");

    if (
      relPath.endsWith("/") ||
      relPath.startsWith("__MACOSX/") ||
      relPath.includes("/node_modules/") ||
      relPath.includes("/.git/") ||
      SKIP_BINARY_EXT.test(relPath)
    ) {
      return { entry: null, nextOffset: dataEnd };
    }

    const compressedSlice = zipBytes.subarray(dataStart, dataEnd);
    let plainBytes: Uint8Array;
    if (method === 0) {
      plainBytes = compressedSlice;
    } else if (method === 8) {
      plainBytes = await decompressRawDeflate(compressedSlice);
    } else {
      return { entry: null, nextOffset: dataEnd };
    }

    totalDecodedBytes += plainBytes.byteLength;
    if (totalDecodedBytes > MAX_DECODED_BYTES) {
      return { entry: null, nextOffset: zipBytes.length };
    }

    return {
      entry: {
        path: relPath,
        content: decoder.decode(plainBytes),
      },
      nextOffset: dataEnd,
    };
  };

  if (eocdPos >= 0) {
    const centralCount = view.getUint16(eocdPos + 10, true);
    let cdOffset = view.getUint32(eocdPos + 16, true);

    for (let i = 0; i < centralCount && results.length < MAX_FILES; i += 1) {
      if (cdOffset + 46 > zipBytes.length) break;
      if (view.getUint32(cdOffset, true) !== 0x02014b50) break;

      const method = view.getUint16(cdOffset + 10, true);
      const compSize = view.getUint32(cdOffset + 20, true);
      const nameLen = view.getUint16(cdOffset + 28, true);
      const extraLen = view.getUint16(cdOffset + 30, true);
      const commentLen = view.getUint16(cdOffset + 32, true);
      const localHeaderOffset = view.getUint32(cdOffset + 42, true);

      const { entry } = await parseLocalEntryAt(
        localHeaderOffset,
        method,
        compSize
      );
      if (entry && entry.content.trim().length > 0) {
        results.push(entry);
      }

      cdOffset += 46 + nameLen + extraLen + commentLen;
    }
    return results;
  }

  // Sequential local-header fallback
  let cursor = 0;
  while (cursor + 30 <= zipBytes.length && results.length < MAX_FILES) {
    if (view.getUint32(cursor, true) !== 0x04034b50) break;
    const { entry, nextOffset } = await parseLocalEntryAt(cursor);
    if (entry && entry.content.trim().length > 0) {
      results.push(entry);
    }
    if (nextOffset <= cursor) break;
    cursor = nextOffset;
  }

  return results;
}
