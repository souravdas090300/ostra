export function unsupportedAmounts(reply: string, allowed: Set<number>): boolean {
  const re = /(?:€|eur(?:os?)?)\s*(\d[\d.,\s]*\d|\d)|(\d[\d.,\s]*\d|\d)\s*(?:€|eur(?:os?)?)/gi;
  for (const m of reply.matchAll(re)) {
    const raw = (m[1] ?? m[2]).replace(/\s/g, "");
    const n = parseEuro(raw);
    if (n == null || !allowed.has(n)) return true;
  }
  return false;
}

function parseEuro(s: string): number | null {
  const cleaned = s.replace(/[^\d.,]/g, "");
  let normalized: string;
  if (cleaned.includes(",") && cleaned.includes(".")) {
    // Both separators: dots are thousands, comma is decimal (1.200,50)
    normalized = cleaned.replace(/\./g, "").replace(/,/g, ".");
  } else if (cleaned.includes(",")) {
    // Comma decimal (362,10)
    normalized = cleaned.replace(/,/g, ".");
  } else if (cleaned.includes(".")) {
    // Dots only: decimal point when the last group has 1-2 digits
    // (362.10, 362.1), thousands separator otherwise (1.200)
    const parts = cleaned.split(".");
    const last = parts.at(-1) ?? "";
    normalized = last.length <= 2 ? cleaned : parts.join("");
  } else {
    normalized = cleaned;
  }
  const parsed = Number.parseFloat(normalized);
  return Number.isNaN(parsed) ? null : parsed;
}
