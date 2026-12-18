import {
    useEffect,
    useId,
    useMemo,
    useRef,
    useState,
    type KeyboardEvent as ReactKeyboardEvent
} from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getUiCopy } from "./copy";
import { Icon } from "./Icon";
import { useAdminNavigation, type AdminNavItem } from "./useAdminNavigation";

type ResultSection = {
    id: string;
    label: string;
    items: AdminNavItem[];
};

function normalize(value: string) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase();
}

export function CommandPalette() {
    const { t, i18n } = useTranslation();
    const copy = getUiCopy(i18n.language);
    const navigate = useNavigate();
    const { realm, overview, masterItems, groups } = useAdminNavigation();
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);
    const dialogRef = useRef<HTMLDivElement>(null);
    const openerRef = useRef<HTMLElement | null>(null);
    const titleId = useId();
    const listboxId = useId();

    const encodedRealm = encodeURIComponent(realm);
    const toRealmPath = (path: string) => {
        if (path === "/") {
            return `/${encodedRealm}`;
        }
        return `/${encodedRealm}${path.startsWith("/") ? path : `/${path}`}`;
    };

    const sections = useMemo<ResultSection[]>(() => {
        const next: ResultSection[] = [];

        if (overview) {
            next.push({ id: "overview", label: copy.overview, items: [overview] });
        }
        if (masterItems.length > 0) {
            next.push({
                id: "master",
                label: t("manageRealms"),
                items: masterItems
            });
        }
        groups.forEach(group => {
            if (group.items.length > 0) {
                next.push({
                    id: group.id,
                    label: group.label,
                    items: group.items
                });
            }
        });

        return next;
    }, [copy.overview, groups, masterItems, overview, t]);

    const resultSections = useMemo(() => {
        const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);

        return sections
            .map(section => ({
                ...section,
                items: section.items.filter(item => {
                    if (terms.length === 0) {
                        return true;
                    }

                    const haystack = normalize([item.label, ...item.keywords, item.path].join(" "));

                    return terms.every(term => haystack.includes(term));
                })
            }))
            .filter(section => section.items.length > 0);
    }, [query, sections]);

    const results = useMemo(
        () => resultSections.flatMap(section => section.items.map(item => ({ item, section }))),
        [resultSections]
    );

    const close = () => {
        setIsOpen(false);
        setQuery("");
        const opener = openerRef.current;
        openerRef.current = null;
        window.setTimeout(() => {
            opener?.focus({ preventScroll: true });
        }, 0);
    };

    useEffect(() => {
        const openPalette = () => {
            openerRef.current =
                document.activeElement instanceof HTMLElement ? document.activeElement : null;
            setQuery("");
            setActiveIndex(0);
            setIsOpen(true);
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (
                (event.metaKey || event.ctrlKey) &&
                !event.altKey &&
                event.key.toLocaleLowerCase() === "k"
            ) {
                event.preventDefault();
                if (isOpen) {
                    close();
                } else {
                    window.dispatchEvent(new CustomEvent("kc:command-palette"));
                }
            }
        };

        window.addEventListener("kc:command-palette", openPalette);
        window.addEventListener("keydown", onKeyDown);
        return () => {
            window.removeEventListener("kc:command-palette", openPalette);
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [isOpen]);

    useEffect(() => {
        setActiveIndex(0);
    }, [query]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const frame = window.requestAnimationFrame(() => {
            inputRef.current?.focus();
        });

        return () => {
            window.cancelAnimationFrame(frame);
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen || results.length === 0) {
            return;
        }
        const active = results[Math.min(activeIndex, results.length - 1)];
        if (!active) {
            return;
        }
        document
            .getElementById(`kc-command-option-${active.item.id}`)
            ?.scrollIntoView({ block: "nearest" });
    }, [activeIndex, isOpen, results]);

    if (!isOpen) {
        return null;
    }

    const choose = (item: AdminNavItem) => {
        setIsOpen(false);
        const opener = openerRef.current;
        openerRef.current = null;
        if (opener) {
            window.setTimeout(() => opener.focus({ preventScroll: true }), 0);
        }
        navigate(toRealmPath(item.path));
    };

    const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
        if (event.nativeEvent.isComposing) {
            return;
        }

        if (event.key === "ArrowDown") {
            event.preventDefault();
            if (results.length > 0) {
                setActiveIndex(index => (index + 1) % results.length);
            }
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (results.length > 0) {
                setActiveIndex(index => (index - 1 + results.length) % results.length);
            }
        } else if (event.key === "Enter") {
            event.preventDefault();
            if (results[activeIndex]) {
                choose(results[activeIndex].item);
            }
        } else if (event.key === "Escape") {
            event.preventDefault();
            close();
        }
    };

    const onDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
        if (event.key !== "Tab") {
            return;
        }

        const focusable = Array.from(
            dialogRef.current?.querySelectorAll<HTMLElement>(
                'input, button, [href], [tabindex]:not([tabindex="-1"])'
            ) ?? []
        ).filter(element => !element.hasAttribute("disabled"));

        if (focusable.length === 0) {
            event.preventDefault();
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    let flatIndex = -1;

    return createPortal(
        <div
            className="kc-command-backdrop"
            onMouseDown={event => {
                if (event.target === event.currentTarget) {
                    close();
                }
            }}
        >
            <div
                ref={dialogRef}
                className="kc-command"
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                onKeyDown={onDialogKeyDown}
            >
                <div className="kc-command__header">
                    <h2 id={titleId} className="kc-command__title">
                        <Icon name="search" />
                        {copy.commandTitle}
                    </h2>
                    <button
                        type="button"
                        className="kc-command__close"
                        aria-label={copy.commandClose}
                        onClick={close}
                    >
                        <Icon name="close" />
                        <kbd>Esc</kbd>
                    </button>
                </div>
                <div className="kc-command__search">
                    <Icon name="search" />
                    <input
                        ref={inputRef}
                        type="text"
                        role="combobox"
                        aria-expanded="true"
                        aria-controls={listboxId}
                        aria-autocomplete="list"
                        aria-activedescendant={
                            results[activeIndex]
                                ? `kc-command-option-${results[activeIndex].item.id}`
                                : undefined
                        }
                        aria-label={copy.commandPlaceholder}
                        placeholder={copy.commandPlaceholder}
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        value={query}
                        onChange={event => setQuery(event.target.value)}
                        onKeyDown={onInputKeyDown}
                    />
                    <kbd className="kc-command__kbd">⌘ K</kbd>
                </div>
                <div
                    id={listboxId}
                    className="kc-command__results"
                    role="listbox"
                    aria-label={copy.commandTitle}
                >
                    {resultSections.length === 0 ? (
                        <div className="kc-command__empty">
                            <span className="kc-command__empty-icon">
                                <Icon name="search" />
                            </span>
                            <strong>{copy.commandEmpty}</strong>
                            {query.trim() && (
                                <span className="kc-command__empty-query">“{query.trim()}”</span>
                            )}
                        </div>
                    ) : (
                        resultSections.map(section => (
                            <div
                                key={section.id}
                                className="kc-command__group"
                                role="group"
                                aria-label={section.label}
                            >
                                <div className="kc-command__group-label" aria-hidden="true">
                                    {section.label}
                                </div>
                                {section.items.map(item => {
                                    flatIndex += 1;
                                    const index = flatIndex;
                                    const selected = index === activeIndex;

                                    return (
                                        <div
                                            key={`${section.id}-${item.id}`}
                                            id={`kc-command-option-${item.id}`}
                                            role="option"
                                            aria-selected={selected}
                                            className={`kc-command__option${
                                                selected ? " is-active" : ""
                                            }`}
                                            onMouseMove={() => {
                                                if (activeIndex !== index) {
                                                    setActiveIndex(index);
                                                }
                                            }}
                                            onMouseDown={event => {
                                                event.preventDefault();
                                            }}
                                            onClick={() => choose(item)}
                                        >
                                            <span className="kc-command__option-icon">
                                                <Icon name={item.icon} />
                                            </span>
                                            <span className="kc-command__option-body">
                                                <span className="kc-command__option-label">
                                                    {item.label}
                                                </span>
                                                <span className="kc-command__option-meta">
                                                    {section.label}
                                                </span>
                                            </span>
                                            <span className="kc-command__option-action">
                                                {selected ? copy.commandJump : ""}
                                                <span aria-hidden="true">↵</span>
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        ))
                    )}
                </div>
                <div className="kc-command__footer">
                    <span className="kc-command__footer-hint">
                        <kbd>↑</kbd>
                        <kbd>↓</kbd>
                        {copy.commandHint}
                    </span>
                    <span className="kc-command__footer-keys">
                        <kbd>↵</kbd>
                        {copy.commandJump}
                        <span aria-hidden="true">·</span>
                        <kbd>Esc</kbd>
                        {copy.commandClose}
                    </span>
                </div>
            </div>
        </div>,
        document.body
    );
}
