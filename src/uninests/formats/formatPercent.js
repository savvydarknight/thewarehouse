
// --- Percentage (Discounts, etc.) ---
export function formatPercent(value) {
    if (value == null || isNaN(value)) return "—";
    return `${value.toFixed(1)}%`;
}
