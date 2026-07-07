/* Safe LocalStorage helpers */
export const storage = {
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error("Storage set error:", e);
        }
    },
    get(key, fallback = null) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : fallback;
        } catch {
            return fallback;
        }
    },
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch { }
    }
};
