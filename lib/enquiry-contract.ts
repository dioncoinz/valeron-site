// Requests stop being retryable before Resend's 24-hour deduplication expires.
export const retryWindowMs = 23 * 60 * 60 * 1000;
export function validSubmissionKey(value: unknown, now = Date.now()): value is string {
  if (typeof value !== "string" || !/^\d{13}\.[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) return false;
  const issued = Number(value.split(".")[0]);
  return issued <= now + 5 * 60 * 1000 && issued > now - retryWindowMs;
}
