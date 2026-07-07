/* Ensures function fires at most once per interval */
export function throttle(fn, interval = 300) {
    let lastTime = 0;
    return (...args) => {
        const now = Date.now();
        if (now - lastTime >= interval) {
            lastTime = now;
            fn(...args);
        }
    };
}
