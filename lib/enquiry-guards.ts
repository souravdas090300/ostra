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
  if (!/^\d[\d.,]*$/.test(cleaned)) return null;

  const lastDot = cleaned.lastIndexOf(".");
  const lastComma = cleaned.lastIndexOf(",");
  let normalized: string;

  if (lastDot >= 0 && lastComma >= 0) {
    // Both separators: whichever appears last is the decimal separator
    // (1.234,56 European / 1,234.56 English); strip the other.
    normalized =
      lastDot > lastComma
        ? cleaned.replace(/,/g, "")
        : cleaned.replace(/\./g, "").replace(/,/g, ".");
  } else {
    const sep = lastDot >= 0 ? "." : lastComma >= 0 ? "," : null;
    if (!sep) {
      normalized = cleaned;
    } else {
      const parts = cleaned.split(sep);
      const last = parts.at(-1) ?? "";
      // Exactly two groups with a 1-2 digit tail is a decimal (362.10,
      // 362,10); anything else must be valid thousands grouping —
      // every group after the first exactly 3 digits (1.200, 1,200,
      // 1.200.000) — or the token is malformed.
      const isThousands =
        parts.length > 1 &&
        parts.slice(1).every((g) => g.length === 3) &&
        parts[0].length <= 3;
      normalized =
        parts.length === 2 && last.length <= 2
          ? cleaned.replace(sep, ".")
          : isThousands
            ? parts.join("")
            : "";
    }
  }

  // Reject anything that is not a plain number with at most 2 decimals —
  // parseFloat would otherwise accept a numeric prefix of a malformed token.
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const parsed = Number.parseFloat(normalized);
  return Number.isNaN(parsed) ? null : parsed;
}
