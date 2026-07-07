
// --- Price Formatter (Currency) ---
// Example: 1299.5 -> "$1,299.50"
// Supports i18n via Intl.NumberFormat
export function formatPrice(value, currency = "USD", locale = "en-US") {
    if (value == null || isNaN(value)) return "—";
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: 2,
    }).format(value);
}


