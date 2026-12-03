import { NextResponse } from "next/server";

export async function parseRequestJsonBody(
  request: Request
): Promise<
  | { ok: true; body: unknown }
  | { ok: false; response: NextResponse }
> {
  try {
    const body = await request.json();
    return { ok: true, body };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        {
          error: "Invalid or malformed JSON request body.",
          code: "INVALID_JSON",
        },
        { status: 400 }
      ),
    };
  }
}

export function unexpectedApiErrorResponse(
  routeName: string,
  err: unknown,
  fallbackMessage = "Unexpected server error. Please try again."
): NextResponse {
  const message =
    err instanceof Error ? err.message : "Unknown error";
  console.error(`[API Error] ${routeName}:`, message);
  return NextResponse.json(
    {
      error: fallbackMessage,
      code: "INTERNAL_ERROR",
    },
    { status: 500 }
  );
}
