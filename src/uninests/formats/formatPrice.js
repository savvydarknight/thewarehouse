// --- Price Formatter ---
// Rules:
// 1. Display with currency symbol ($ by default)
// 2. Use commas for thousands
// 3. Support dynamic locales & currencies
// 4. Fallback: "Coming Soon"

// --- Price Formatter ---
// Always display cents (.00) if not present
export default function formatPrice(
    value,
    { currency = "USD", locale = "en-US" } = {}
) {
    if (value == null || isNaN(value)) return "Coming Soon";

    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits: 2, // ✅ Always show cents
        maximumFractionDigits: 2,
    }).format(value);
}
