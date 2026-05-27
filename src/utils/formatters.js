/**
 * Display formatters for UI text.
 */

/**
 * Currency formatter helper.
 */
export function formatCurrency(value, currency = 'USD', locale = 'en-US') {
  const amount = Number(value);

  if (!Number.isFinite(amount)) return '$0.00';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * INR currency formatter helper for tax views.
 */
export function formatINRCurrency(value) {
  return formatCurrency(value, 'INR', 'en-IN');
}

/**
 * Percentage formatter helper.
 */
export function formatPercentage(value, digits = 2) {
  const percent = Number(value);

  if (!Number.isFinite(percent)) return '0.00%';

  return `${percent.toFixed(digits)}%`;
}
