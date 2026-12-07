export interface SafeFetchSuccess<T> {
  ok: true;
  status: number;
  data: T;
}

export interface SafeFetchFailure {
  ok: false;
  status: number;
  error: string;
  code?: string;
}

export type SafeFetchResult<T> = SafeFetchSuccess<T> | SafeFetchFailure;

export function mapHttpStatusToFriendlyError(status: number, fallback?: string): string {
  if (status === 400) return fallback || "Invalid request inputs. Check fields and try again.";
  if (status === 401) return fallback || "Please sign in to complete this action.";
  if (status === 403) return fallback || "You do not have permission for this resource.";
  if (status === 404) return fallback || "Requested record could not be found.";
  if (status === 413) return "Uploaded payload is too large. Try splitting or compressing first.";
  if (status === 429) return fallback || "Rate limit reached. Please wait a moment and retry.";
  if (status === 502 || status === 503 || status === 504) {
    return fallback || "Service temporarily unavailable. Please retry in a few seconds.";
  }
  return fallback || `Request failed (${status}). Please try again.`;
}

export async function parseSafeJsonResponse<T = Record<string, unknown>>(
  res: Response
): Promise<{ ok: boolean; status: number; data: T | null; error?: string; code?: string }> {
  let text = "";
  try {
    text = await res.text();
  } catch {
    return {
      ok: false,
      status: res.status,
      data: null,
      error: "Failed to read server response.",
      code: "READ_ERROR",
    };
  }

  let parsed: unknown = null;
  if (text.trim()) {
    try {
      parsed = JSON.parse(text);
    } catch {
      return {
        ok: res.ok,
        status: res.status,
        data: null,
        error: res.ok
          ? undefined
          : mapHttpStatusToFriendlyError(res.status),
        code: res.ok ? undefined : "NON_JSON_ERROR",
      };
    }
  }

  const obj =
    parsed && typeof parsed === "object"
      ? (parsed as Record<string, unknown>)
      : null;
  const serverMessage =
    obj && typeof obj.error === "string" && obj.error.trim()
      ? obj.error.trim()
      : undefined;
  const serverCode =
    obj && typeof obj.code === "string" ? obj.code : undefined;

  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      data: parsed as T | null,
      error: mapHttpStatusToFriendlyError(res.status, serverMessage),
      code: serverCode,
    };
  }

  return {
    ok: true,
    status: res.status,
    data: parsed as T,
    code: serverCode,
  };
}

export async function safeJsonFetch<T = Record<string, unknown>>(
  input: RequestInfo | URL,
  init: RequestInit & { timeoutMs?: number } = {}
): Promise<SafeFetchResult<T>> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return {
      ok: false,
      status: 0,
      error: "You appear to be offline. Reconnect to the internet and try again.",
      code: "OFFLINE",
    };
  }

  const { timeoutMs = 45_000, signal: externalSignal, ...fetchInit } = init;
  const controller = new AbortController();
  let timedOut = false;

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const forwardAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      clearTimeout(timer);
      return {
        ok: false,
        status: 0,
        error: "Request was cancelled.",
        code: "ABORTED",
      };
    }
    externalSignal.addEventListener("abort", forwardAbort, { once: true });
  }

  try {
    const res = await fetch(input, {
      ...fetchInit,
      signal: controller.signal,
    });
    const parsed = await parseSafeJsonResponse<T>(res);
    if (!parsed.ok || parsed.data === null) {
      return {
        ok: false,
        status: parsed.status,
        error: parsed.error || "Unexpected empty response from server.",
        code: parsed.code,
      };
    }
    return {
      ok: true,
      status: parsed.status,
      data: parsed.data,
    };
  } catch (err) {
    if (timedOut) {
      return {
        ok: false,
        status: 504,
        error: "Request timed out while waiting for the AI service. Please retry.",
        code: "TIMEOUT",
      };
    }
    if (err instanceof Error && err.name === "AbortError") {
      return {
        ok: false,
        status: 0,
        error: "Request was cancelled.",
        code: "ABORTED",
      };
    }
    return {
      ok: false,
      status: 0,
      error: "Network error reaching Skillwick servers. Please check your connection.",
      code: "NETWORK_ERROR",
    };
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener("abort", forwardAbort);
    }
  }
}
