
// --- Rating Formatter ---
export function formatRating(rating, reviews = 0) {
    if (!rating) return "No ratings yet";
    return `${rating.toFixed(1)} ★ (${reviews.toLocaleString()} reviews)`;
}
