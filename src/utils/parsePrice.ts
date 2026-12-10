export function parsePrice(text: string): number | null {
  // TODO M08.4.5: trim and validate the whole decimal string, convert safely, require finite EUR 0.01–10000.
  // Accept a dot and at most two fractional digits. Reject commas, exponents and partial numeric strings.
  const trimmed = text.trim();

  if (!trimmed || !/^\d+(\.\d{1,2})?$/.test(trimmed)) {
    return null;
  }

  const parsed = Number(trimmed);

  if (!Number.isFinite(parsed) || parsed < 0.01 || parsed > 10000) {
    return null;
  }

  return parsed;
}