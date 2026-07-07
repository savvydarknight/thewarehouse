
// --- Delivery Estimate ---
export function formatDelivery(date) {
    if (!date) return "—";
    return `Get it by ${formatDate(date, { dateStyle: "long" })}`;
}
