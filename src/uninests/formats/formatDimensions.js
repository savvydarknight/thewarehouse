
// --- Dimensions Formatter ---
export function formatDimensions({ length, width, height }, unit = "cm") {
    if (!length || !width || !height) return "—";
    if (unit === "in")
        return `${length} x ${width} x ${height} in`;
    return `${length} x ${width} x ${height} cm`;
}
