/* IMPORTANT NOTE:
 * If you modify how the light/dark mode is implemented
 * you must also update public/admin/early-color-scheme.js
 * This script is ran before this to avoid white flashes.
 */

import { getKcContext } from "./KcContext";

export type ThemePreference = "light" | "dark" | "system";

const DARK_THEME_CLASS = "pf-v5-theme-dark";
export const THEME_STORAGE_KEY = "kc-admin-theme-preference";

let isDarkModeAllowed = true;
let preference: ThemePreference = "system";
let isDarkModeEnabled = false;
let hasStarted = false;
let mediaQuery: MediaQueryList | undefined;

const listeners = new Set<() => void>();

function readPreference(): ThemePreference {
    try {
        const value = window.localStorage.getItem(THEME_STORAGE_KEY);

        if (value === "light" || value === "dark" || value === "system") {
            return value;
        }
    } catch {
        // Storage can be unavailable in hardened or private browser contexts.
    }

    return "system";
}

function writePreference(value: ThemePreference) {
    try {
        window.localStorage.setItem(THEME_STORAGE_KEY, value);
    } catch {
        // The preference still applies for this page view.
    }
}

function systemPrefersDark() {
    return mediaQuery?.matches ?? window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function getIsDarkModeAllowed() {
    return isDarkModeAllowed;
}

export function getThemePreference() {
    return preference;
}

export function getIsDarkThemeEnabled() {
    return isDarkModeEnabled;
}

export function subscribeToTheme(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

function applyTheme() {
    const nextIsDark =
        isDarkModeAllowed && (preference === "dark" || (preference === "system" && systemPrefersDark()));
    const changed = nextIsDark !== isDarkModeEnabled;

    isDarkModeEnabled = nextIsDark;

    // Remove the style tag that early-color-scheme.js may have added.
    document.getElementById("root-color-scheme-style")?.remove();

    const style = document.createElement("style");
    style.id = "root-color-scheme-style";
    style.textContent = `:root { color-scheme: ${nextIsDark ? "dark" : "light"}; }`;
    document.head.appendChild(style);

    // The stylesheet is loaded by now; drop the inline paint guard.
    document.documentElement.style.removeProperty("background-color");
    document.documentElement.classList.toggle(DARK_THEME_CLASS, nextIsDark);
    document.documentElement.dataset.kcTheme = nextIsDark ? "dark" : "light";

    if (changed) {
        listeners.forEach(listener => listener());
    }
}

export function setThemePreference(nextPreference: ThemePreference) {
    if (nextPreference !== "light" && nextPreference !== "dark" && nextPreference !== "system") {
        return;
    }

    if (nextPreference === "dark" && !isDarkModeAllowed) {
        return;
    }

    preference = nextPreference;
    writePreference(nextPreference);
    applyTheme();
}

export function startColorSchemeManagement() {
    if (hasStarted) {
        return;
    }
    hasStarted = true;

    const { kcContext } = getKcContext();

    // Realm Setting -> Themes -> Dark Mode can forbid dark mode entirely.
    isDarkModeAllowed = kcContext.darkMode !== false;
    preference = readPreference();
    mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    applyTheme();

    mediaQuery.addEventListener("change", () => {
        if (preference === "system") {
            applyTheme();
        }
    });

    window.addEventListener("storage", event => {
        if (event.key !== THEME_STORAGE_KEY) {
            return;
        }
        preference = readPreference();
        applyTheme();
        listeners.forEach(listener => listener());
    });
}
