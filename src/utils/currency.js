const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats an integer paise amount into Indian Rupee currency string.
 * @param {number} paise
 * @returns {string}
 */
export function formatCurrency(paise) {
  const safePaise = Number.isFinite(paise) ? Math.round(paise) : 0;
  const rupees = safePaise / 100;
  // Avoid -0.00
  const normalized = Object.is(rupees, -0) || rupees === 0 ? 0 : rupees;
  return inrFormatter.format(normalized);
}

/**
 * Parses a rupee string or number into integer paise.
 * Returns null if invalid.
 * @param {string|number} input
 * @returns {number|null}
 */
export function parseRupeesToPaise(input) {
  if (input === null || input === undefined) return null;
  const str = String(input).trim();
  if (!str) return null;
  if (!/^\d+(\.\d{1,2})?$/.test(str)) return null;
  const parsed = Number(str);
  if (!Number.isFinite(parsed) || parsed <= 0) return null;
  const paise = Math.round(parsed * 100);
  if (!Number.isSafeInteger(paise) || paise <= 0 || paise > 1000000000) {
    return null;
  }
  return paise;
}
