import { useTranslation } from "react-i18next";
import { getUiCopy } from "./copy";
import { Icon } from "./Icon";

export function CommandTrigger() {
    const { i18n } = useTranslation();
    const copy = getUiCopy(i18n.language);

    return (
        <button
            type="button"
            className="kc-command-trigger"
            aria-label={copy.commandOpen}
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
            onClick={() => window.dispatchEvent(new CustomEvent("kc:command-palette"))}
        >
            <Icon name="search" />
            <span className="kc-command-trigger__label">{copy.commandShortcut}</span>
            <kbd className="kc-command-trigger__kbd">
                {/mac|iphone|ipad/i.test(navigator.platform) ? "⌘" : "Ctrl"} K
            </kbd>
        </button>
    );
}
