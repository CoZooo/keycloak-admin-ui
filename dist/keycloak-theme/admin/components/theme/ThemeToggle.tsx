import { useState, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import {
    Dropdown,
    DropdownItem,
    DropdownList,
    MenuToggle
} from "../../../shared/@patternfly/react-core";
import {
    getIsDarkModeAllowed,
    getIsDarkThemeEnabled,
    getThemePreference,
    setThemePreference,
    subscribeToTheme,
    type ThemePreference
} from "../../colorScheme";
import { getUiCopy } from "./copy";
import { Icon } from "./Icon";

export function ThemeToggle() {
    const { i18n } = useTranslation();
    const copy = getUiCopy(i18n.language);
    const [isOpen, setIsOpen] = useState(false);
    const isDark = useSyncExternalStore(subscribeToTheme, getIsDarkThemeEnabled, getIsDarkThemeEnabled);
    const preference = useSyncExternalStore(subscribeToTheme, getThemePreference, getThemePreference);
    const darkModeAllowed = getIsDarkModeAllowed();

    const effectivePreference: ThemePreference =
        !darkModeAllowed && preference === "dark" ? "light" : preference;

    const options: {
        value: ThemePreference;
        label: string;
        icon: "sun" | "moon" | "monitor";
        disabled?: boolean;
    }[] = [
        { value: "light", label: copy.themeLight, icon: "sun" },
        {
            value: "dark",
            label: copy.themeDark,
            icon: "moon",
            disabled: !darkModeAllowed
        },
        { value: "system", label: copy.themeSystem, icon: "monitor" }
    ];

    return (
        <Dropdown
            isOpen={isOpen}
            onOpenChange={setIsOpen}
            popperProps={{ position: "right" }}
            toggle={ref => (
                <MenuToggle
                    ref={ref}
                    variant="plain"
                    className="kc-icon-button kc-theme-toggle"
                    aria-label={copy.themeLabel}
                    aria-haspopup="menu"
                    aria-expanded={isOpen}
                    isExpanded={isOpen}
                    title={
                        darkModeAllowed ? copy.themeLabel : `${copy.themeLabel} — ${copy.themeDisabled}`
                    }
                    onClick={() => setIsOpen(open => !open)}
                >
                    <Icon name={isDark ? "sun" : "moon"} />
                </MenuToggle>
            )}
        >
            <DropdownList aria-label={copy.themeLabel}>
                {options.map(option => {
                    const selected = effectivePreference === option.value;

                    return (
                        <DropdownItem
                            key={option.value}
                            icon={<Icon name={option.icon} />}
                            isDisabled={option.disabled}
                            description={selected ? "✓" : undefined}
                            onClick={() => {
                                setThemePreference(option.value);
                                setIsOpen(false);
                            }}
                            data-kc-theme-option={option.value}
                        >
                            {option.label}
                        </DropdownItem>
                    );
                })}
                {!darkModeAllowed && (
                    <DropdownItem isDisabled key="theme-policy">
                        {copy.themeDisabled}
                    </DropdownItem>
                )}
            </DropdownList>
        </Dropdown>
    );
}
