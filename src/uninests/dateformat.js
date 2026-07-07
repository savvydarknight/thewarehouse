/* Date formatting */
export function formatDate(date, locale = "en-US", options = {}) {
    return new Intl.DateTimeFormat(locale, { dateStyle: "medium", ...options }).format(new Date(date));
}
