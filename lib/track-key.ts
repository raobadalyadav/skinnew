// Shared key so only our own proxy can write analytics (the track endpoint is otherwise public).
// Derived from NEXTAUTH_SECRET, so no extra environment variable is needed; the secret itself
// never leaves the server.
let cached: Promise<string> | undefined;

export function trackKey(): Promise<string> {
  cached ??= crypto.subtle
    .digest("SHA-256", new TextEncoder().encode(`${process.env.NEXTAUTH_SECRET ?? ""}:analytics-track`))
    .then((buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join(""));
  return cached;
}

export const TRACK_KEY_HEADER = "x-track-key";
