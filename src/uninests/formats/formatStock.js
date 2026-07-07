export function formatStock(count, options = {}) {
    const {
        showAlways = false,
        lowStockThreshold = 5,
        outOfStockText = "Out of Stock",
        lowStockTemplate = "Only {count} left in stock!",
        inStockTemplate = "In Stock ({count})",
        unknownText = "—",
        showCountWhenInStock = true
    } = options;

    // Handle null/undefined/NaN
    if (count == null || isNaN(count)) return unknownText;

    // Ensure count is a number
    const stockCount = Number(count);

    if (stockCount <= 0) return outOfStockText;
    if (stockCount < lowStockThreshold) {
        return lowStockTemplate.replace('{count}', stockCount);
    }

    if (showAlways || showCountWhenInStock) {
        return inStockTemplate.replace('{count}', stockCount);
    }

    return "In Stock";
}

// Stock status classification
export function getStockStatus(count, options = {}) {
    const {
        lowStockThreshold = 5,
        criticalStockThreshold = 2
    } = options;

    if (count == null || isNaN(count)) return 'unknown';
    if (count <= 0) return 'out-of-stock';
    if (count <= criticalStockThreshold) return 'critical';
    if (count <= lowStockThreshold) return 'low';
    return 'in-stock';
}

// Unified function that returns both display text and status
export function getStockInfo(stock, options = {}) {
    const status = getStockStatus(stock, options);
    const displayText = formatStock(stock, options);

    return {
        status, // 'unknown' | 'out-of-stock' | 'critical' | 'low' | 'in-stock'
        displayText,
        count: stock == null || isNaN(stock) ? null : Number(stock),
        isLowStock: status === 'low' || status === 'critical',
        isInStock: status === 'in-stock' || status === 'low' || status === 'critical',
        isAvailable: status !== 'out-of-stock' && status !== 'unknown'
    };
}

// Simplified version for your specific use case
export function getStockCount(stock, options = {}) {
    const {
        lowStockThreshold = 5,
        template = "Only {count} left"
    } = options;

    if (stock == null || isNaN(stock)) return null;

    const stockCount = Number(stock);
    if (stockCount <= lowStockThreshold && stockCount > 0) {
        return template.replace('{count}', stockCount);
    }
    return null;
}

// Utility functions for stock management
export const stockUtils = {
    // Check if stock is running low
    isLowStock(count, threshold = 5) {
        return count > 0 && count <= threshold;
    },

    // Check if stock needs restocking
    needsRestock(count, threshold = 3) {
        return count <= threshold;
    },

    // Format stock for different contexts
    forDisplay(count, options = {}) {
        return formatStock(count, options);
    },

    forCart(count, options = {}) {
        return formatStock(count, {
            lowStockTemplate: "Hurry! Only {count} left",
            ...options
        });
    },

    forAdmin(count, options = {}) {
        return formatStock(count, {
            showAlways: true,
            inStockTemplate: "{count} units",
            ...options
        });
    }
};
