// --- Date Formatter ---
// Example: "2025-09-17T10:00:00Z" -> "Sep 17, 2025"
// Customizable for long or short formats
export function formatDate(date, options = { dateStyle: "medium" }, locale = "en-US") {
    if (!date) return "—";
    try {
        return new Intl.DateTimeFormat(locale, options).format(new Date(date));
    } catch {
        return "Invalid Date";
    }
}