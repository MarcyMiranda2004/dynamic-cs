import {useEffect, useState} from "react";
import type {RefObject} from "react";

// True while scrolling down
export const useHideOnScroll = (scrollRef: RefObject<HTMLElement | null>): boolean => {
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const root = scrollRef.current;
        if (!root) return;

        let source: HTMLElement = root;
        let lastSource: HTMLElement = root;
        let lastY = root.scrollTop;
        let frame: number | null = null;

        const update = () => {
            frame = null;
            const y = source.scrollTop;

            // A different scrolling element: only reset the reference point
            if (source !== lastSource) {
                lastSource = source;
                lastY = y;
                return;
            }

            if (y <= 24) {
                setHidden(false);
                lastY = y;
                return;
            }

            if (y + source.clientHeight >= source.scrollHeight - 2) {
                lastY = y;
                return;
            }

            const diff = y - lastY;
            if (Math.abs(diff) < 8) {
                return;
            }

            setHidden(diff > 0);
            lastY = y;
        };

        const onScroll = (event: Event) => {
            source = event.target instanceof HTMLElement ? event.target : root;
            if (frame !== null) {
                return;
            }
            frame = window.requestAnimationFrame(update);
        };

        root.addEventListener("scroll", onScroll, {passive: true, capture: true});

        return () => {
            root.removeEventListener("scroll", onScroll, {capture: true});
            if (frame !== null) {
                window.cancelAnimationFrame(frame);
            }
        };
    }, [scrollRef]);

    return hidden;
};
