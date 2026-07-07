import { useRef, useEffect } from "react";

function BodyScrollLock(isLocked) {
  const scrollBlocked = useRef(false);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (isLocked) {
      if (!scrollBlocked.current) {
        // compute scrollbar width to avoid layout shift
        const scrollBarWidth = window.innerWidth - html.clientWidth;
        const bodyPaddingRight = parseInt(
          window.getComputedStyle(body).getPropertyValue("padding-right") || "0"
        );

        html.style.position = "relative";
        html.style.overflow = "hidden";
        body.style.position = "relative";
        body.style.overflow = "hidden";
        body.style.paddingRight = `${bodyPaddingRight + scrollBarWidth}px`;

        scrollBlocked.current = true;
      }
    } else {
      if (scrollBlocked.current) {
        html.style.position = "";
        html.style.overflow = "";
        body.style.position = "";
        body.style.overflow = "";
        body.style.paddingRight = "";
        scrollBlocked.current = false;
      }
    }

    return () => {
      // cleanup on unmount
      if (scrollBlocked.current) {
        html.style.position = "";
        html.style.overflow = "";
        body.style.position = "";
        body.style.overflow = "";
        body.style.paddingRight = "";
        scrollBlocked.current = false;
      }
    };
  }, [isLocked]);
}

export default BodyScrollLock;