// --- Title Formatter ---
// Rules:
// 1. First letter of each word uppercase
// 2. Small words (and, of, the, with, etc.) stay lowercase
// 3. Fallback: "Untitled Product"

export default function formatTitle(title) {
    if (!title || typeof title !== "string") return "Untitled Product";

    const smallWords = ["and", "or", "of", "the", "with", "in", "on", "for"];

    return title
        .toLowerCase()
        .split(" ")
        .map((word, index) => {
            if (smallWords.includes(word) && index !== 0) {
                return word; // keep lowercase
            }
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}
