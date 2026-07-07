/* Detect device / viewport info */
export const device = {
    isMobile: () => /Mobi|Android/i.test(navigator.userAgent),
    isTouch: () => "ontouchstart" in window,
    viewport: () => ({ width: window.innerWidth, height: window.innerHeight }),
};
