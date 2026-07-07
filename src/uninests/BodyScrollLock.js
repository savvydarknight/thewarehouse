/* Body scroll locking utility */

let lockCount = 0;

function getScrollbarWidth() {
    if (typeof window === "undefined") return 0;
    return window.innerWidth - document.documentElement.clientWidth;
}

export function lockBodyScroll() {
    if (typeof document === "undefined") return;

    lockCount += 1;
    if (lockCount === 1) {
        const scrollbarWidth = getScrollbarWidth();
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`;
        }
        document.body.style.overflow = "hidden";
    }
}

export function releaseBodyScroll() {
    if (typeof document === "undefined") return;

    if (lockCount > 0) {
        lockCount -= 1;
        if (lockCount === 0) {
            document.body.style.overflow = "";
            document.body.style.paddingRight = "";
        }
    }
}
