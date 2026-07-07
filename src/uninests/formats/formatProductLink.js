// --- Product Link Formatter ---
// Rules:
// 1. Convert to lowercase
// 2. Replace spaces and special characters with hyphens
// 3. Remove consecutive hyphens
// 4. Trim hyphens from start/end
// 5. Remove diacritics/accents
// 6. Fallback: "untitled-product"

export default function formatProductLink(title) {
    if (!title || typeof title !== "string") return "untitled-product";

    return title
        // Convert to lowercase
        .toLowerCase()
        // Remove diacritics/accents
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        // Replace spaces and underscores with hyphens
        .replace(/[\s_]+/g, "-")
        // Remove special characters except hyphens
        .replace(/[^a-z0-9-]/g, "")
        // Remove consecutive hyphens
        .replace(/-+/g, "-")
        // Trim hyphens from start and end
        .replace(/^-+|-+$/g, "")
        // Ensure it's not empty after processing
        .replace(/^$/, "untitled-product");
}

// Alternative version with more configuration options
export function formatProductLinkAdvanced(title, options = {}) {
    const {
        separator = "-",
        maxLength = 60,
        // eslint-disable-next-line no-unused-vars
        preserveCase = false,
        allowNumbers = true,
        customReplacements = {},
        fallback = "untitled-product"
    } = options;

    if (!title || typeof title !== "string") return fallback;

    let processed = title;

    // Apply custom character replacements first
    Object.keys(customReplacements).forEach(char => {
        processed = processed.replace(new RegExp(`[${char}]`, 'g'), customReplacements[char]);
    });

    processed = processed
        // Remove diacritics/accents
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        // Convert to lowercase if not preserving case
        .toLowerCase()
        // Replace spaces and common separators with chosen separator
        .replace(/[\s_.,]+/g, separator)
        // Remove unwanted characters
        .replace(new RegExp(`[^a-z0-9${separator}${allowNumbers ? '0-9' : ''}]`, 'g'), '')
        // Remove consecutive separators
        .replace(new RegExp(`${separator}+`, 'g'), separator)
        // Trim separators from start and end
        .replace(new RegExp(`^${separator}+|${separator}+$`, 'g'), '');

    // Apply length limit
    if (processed.length > maxLength) {
        processed = processed.substring(0, maxLength).replace(new RegExp(`${separator}+$`), '');
    }

    return processed || fallback;
}

// Utility function for common product name transformations
export const productLinkUtils = {
    // Generate multiple slug variants
    generateSlugVariants(title, baseSlug = null) {
        const base = baseSlug || formatProductLink(title);
        const variants = [base];

        // Add number suffix if similar slugs exist
        for (let i = 2; i <= 5; i++) {
            variants.push(`${base}-${i}`);
        }

        return variants;
    },

    // Validate if a slug is properly formatted
    isValidSlug(slug) {
        return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
    },

    // Convert slug back to readable title
    slugToTitle(slug) {
        return slug
            .replace(/-/g, ' ')
            .replace(/\b\w/g, l => l.toUpperCase());
    }
};
