import { RefObject, useLayoutEffect, useRef } from 'react';

// Shares of the element (or of the window, if that is shorter) that have scrolled into view.
const FADE_START = 0.15;
const FADE_END = 0.9;
const FAINT = 0.08;

export const getFadeOpacity = (top: number, height: number, viewBottom: number, viewHeight: number): number => {
    // Measured from the bottom of the window, so the element stays solid once it has been scrolled past.
    const inView = (viewBottom - top) / (Math.min(height, viewHeight) || 1);
    const progress = Math.min(1, Math.max(0, (inView - FADE_START) / (FADE_END - FADE_START)));
    return FAINT + (1 - FAINT) * progress;
};

// Fades an element in as it scrolls up into view, and out again on the way back.
// Leaves it fully visible when the browser can't do this or the visitor prefers reduced motion.
export const useScrollFade = <T extends Element & ElementCSSInlineStyle>(): RefObject<T> => {
    const ref = useRef<T>(null);

    useLayoutEffect(() => {
        const element = ref.current;
        if (!element || !('IntersectionObserver' in window)
            || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            const { boundingClientRect, rootBounds } = entries[entries.length - 1];
            const viewHeight = rootBounds?.height ?? window.innerHeight;
            const viewBottom = rootBounds?.bottom ?? window.innerHeight;
            element.style.opacity = String(
                getFadeOpacity(boundingClientRect.top, boundingClientRect.height, viewBottom, viewHeight));
        }, { threshold: Array.from({ length: 41 }, (_, i) => i / 40) });

        element.style.opacity = String(FAINT);
        element.getBoundingClientRect(); // Settle at faint before the transition is switched on.
        element.style.transition = 'opacity 700ms ease-out';
        observer.observe(element);

        return () => {
            observer.disconnect();
            element.style.opacity = '';
            element.style.transition = '';
        };
    }, []);

    return ref;
};
