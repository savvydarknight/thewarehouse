/* Copy text to clipboard */
export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (e) {
        console.error("Clipboard error:", e);
        return false;
    }
}
