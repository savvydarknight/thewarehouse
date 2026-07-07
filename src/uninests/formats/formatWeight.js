
// --- Weight Formatter ---
export function formatWeight(grams, unit = "kg") {
    if (grams == null || isNaN(grams)) return "—";
    if (unit === "kg") return `${(grams / 1000).toFixed(2)} kg`;
    if (unit === "lb") return `${(grams / 453.592).toFixed(2)} lbs`;
    return `${grams} g`;
}
