{

    const BACKGROUND_COLOR_DARK_MODE = "#0b0f19";
    const BACKGROUND_COLOR_LIGHT_MODE = "#f7f8fa";
    const DARK_THEME_CLASS = "pf-v5-theme-dark";
    const THEME_STORAGE_KEY = "kc-admin-theme-preference";

    const isDarkModeEnabled = (() => {

        keycloak_policy: {
            if( typeof kcContext === "undefined" ){
                break keycloak_policy;
            }

            if( kcContext.darkMode !== false ){
                break keycloak_policy;
            }

            return false;
        }

        let preference = "system";

        try {
            const storedPreference = localStorage.getItem(THEME_STORAGE_KEY);

            if (storedPreference === "light" || storedPreference === "dark" || storedPreference === "system") {
                preference = storedPreference;
            }
        } catch (error) {
            // Storage can be unavailable, fall back to the system preference.
        }

        if (preference === "light") {
            return false;
        }

        if (preference === "dark") {
            return true;
        }

        return matchMedia("(prefers-color-scheme: dark)").matches;
    })();

    {
        const element = document.createElement("style");

        element.id = "root-color-scheme-style";

        element.innerHTML = `:root { color-scheme: ${isDarkModeEnabled ? "dark" : "light"}; }`;

        document.head.appendChild(element);
    }

    document.documentElement.style.backgroundColor = isDarkModeEnabled
        ? BACKGROUND_COLOR_DARK_MODE
        : BACKGROUND_COLOR_LIGHT_MODE;

    if (isDarkModeEnabled) {
        document.documentElement.classList.add(DARK_THEME_CLASS);
    }

    document.documentElement.dataset.kcTheme = isDarkModeEnabled ? "dark" : "light";

}
