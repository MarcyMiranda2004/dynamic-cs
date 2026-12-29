import type {NavigateFunction} from "react-router-dom";

// Logo flight from the login page to the navbar
export const LOGO_TRANSITION_NAME = 'dcs-logo';
export const LOGO_SLOT_ATTRIBUTE = 'data-logo-slot';

const TRANSITION_ATTRIBUTE = 'data-vt';
const SLOT_WAIT_TIMEOUT_MS = 1500;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Resolves when the element is in the DOM, or on timeout
const waitForElement = (selector: string) => new Promise<void>((resolve) => {
    if (document.querySelector(selector)) return resolve();

    const finish = () => {
        observer.disconnect();
        window.clearTimeout(timer);
        resolve();
    };

    const observer = new MutationObserver(() => {
        if (document.querySelector(selector)) finish();
    });

    const timer = window.setTimeout(finish, SLOT_WAIT_TIMEOUT_MS);
    observer.observe(document.body, {childList: true, subtree: true});
});

export const navigateWithLogoFlight = (navigate: NavigateFunction, to: string) => {
    if (!('startViewTransition' in document)) {
        navigate(to);
        return;
    }

    const root = document.documentElement;

    // Picks the CSS variant in animations.css
    root.setAttribute(TRANSITION_ATTRIBUTE, prefersReducedMotion() ? 'login-home-reduced' : 'login-home');

    const transition = document.startViewTransition(async () => {
        navigate(to);
        await waitForElement(`[${LOGO_SLOT_ATTRIBUTE}]`);
    });

    transition.finished.finally(() => root.removeAttribute(TRANSITION_ATTRIBUTE));
};
