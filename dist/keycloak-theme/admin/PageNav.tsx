/* eslint-disable */

// @ts-nocheck

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { NavLink, useLocation } from "react-router-dom";
import { PageSidebar } from "../shared/@patternfly/react-core";
import { resolveDisplayName } from "./util";
import { getUiCopy } from "./components/theme/copy";
import { Icon } from "./components/theme/Icon";
import { useAdminNavigation, type AdminNavItem } from "./components/theme/useAdminNavigation";

const COLLAPSED_GROUPS_STORAGE_KEY = "kc-admin-nav-collapsed-groups";

function readCollapsedGroups(): string[] {
    try {
        const value = JSON.parse(window.localStorage.getItem(COLLAPSED_GROUPS_STORAGE_KEY) ?? "[]");
        return Array.isArray(value) ? value.filter(groupId => typeof groupId === "string") : [];
    } catch {
        return [];
    }
}

export const PageNav = () => {
    const { t, i18n } = useTranslation();
    const copy = getUiCopy(i18n.language);
    const { realm, realmRepresentation, overview, masterItems, groups } = useAdminNavigation();
    const [collapsedGroups, setCollapsedGroups] = useState<string[]>(readCollapsedGroups);

    const encodedRealm = encodeURIComponent(realm);
    const location = useLocation();
    const currentPath = location.pathname.replace(/\/+$/, "") || "/";
    const realmDisplayName = resolveDisplayName(t, realmRepresentation?.displayName, realm);
    const realmInitial = realmDisplayName.trim().slice(0, 1).toUpperCase() || "R";

    const toggleGroup = (groupId: string) => {
        setCollapsedGroups(current => {
            const next = current.includes(groupId)
                ? current.filter(id => id !== groupId)
                : [...current, groupId];

            try {
                window.localStorage.setItem(COLLAPSED_GROUPS_STORAGE_KEY, JSON.stringify(next));
            } catch {
                // Collapsing still works for this view when storage is disabled.
            }

            return next;
        });
    };

    const renderLink = (item: AdminNavItem) => {
        const to =
            item.path === "/"
                ? currentPath === "/"
                    ? "/"
                    : `/${encodedRealm}`
                : `/${encodedRealm}${item.path.startsWith("/") ? item.path : `/${item.path}`}`;
        const testId = `nav-item${item.path.replace("/", "-")}`;

        return (
            <li key={item.id} className="kc-nav__item">
                <NavLink
                    id={item.id === "dashboard" ? "nav-item-dashboard" : testId}
                    data-testid={item.id === "dashboard" ? "nav-item-dashboard" : testId}
                    to={to}
                    end={item.path === "/"}
                    className={({ isActive }) => `kc-nav__link${isActive ? " is-active" : ""}`}
                >
                    {({ isActive }) => (
                        <>
                            <span className="kc-nav__icon" aria-hidden="true">
                                <Icon name={item.icon} />
                            </span>
                            <span className="kc-nav__label">{item.label}</span>
                            <span
                                className="kc-nav__indicator"
                                aria-hidden="true"
                                style={{ opacity: isActive ? 1 : 0 }}
                            />
                        </>
                    )}
                </NavLink>
            </li>
        );
    };

    return (
        <PageSidebar className="keycloak__page_nav__nav kc-sidebar">
            <div className="kc-nav">
                <div className="kc-nav__realm">
                    <span className="kc-nav__realm-mark" aria-hidden="true">
                        {realmInitial}
                    </span>
                    <span className="kc-nav__realm-copy">
                        <span className="kc-nav__realm-eyebrow">{copy.currentRealm}</span>
                        <span
                            className="kc-nav__realm-name"
                            data-testid="currentRealm"
                            title={realmDisplayName}
                        >
                            {realmDisplayName}
                        </span>
                    </span>
                    <span className="kc-nav__realm-badge" aria-hidden="true">
                        <span className="kc-nav__status-dot" />
                    </span>
                </div>

                <nav className="kc-nav__scroll" aria-label={copy.navigation}>
                    {overview && (
                        <ul className="kc-nav__list kc-nav__list--overview">{renderLink(overview)}</ul>
                    )}

                    {masterItems.length > 0 && (
                        <ul className="kc-nav__list kc-nav__list--master">
                            {masterItems.map(renderLink)}
                        </ul>
                    )}

                    {groups.map(group => {
                        const isCollapsed = collapsedGroups.includes(group.id);
                        const panelId = `kc-nav-group-${group.id}`;

                        return (
                            <section
                                key={group.id}
                                className={`kc-nav__group${isCollapsed ? " is-collapsed" : ""}`}
                                data-kc-nav-group={group.id}
                            >
                                <button
                                    type="button"
                                    className="kc-nav__group-toggle"
                                    aria-expanded={!isCollapsed}
                                    aria-controls={panelId}
                                    aria-label={`${group.label} — ${
                                        isCollapsed ? copy.expandGroup : copy.collapseGroup
                                    }`}
                                    onClick={() => toggleGroup(group.id)}
                                >
                                    <span className="kc-nav__group-label">{group.label}</span>
                                    <Icon name="chevron" className="kc-nav__group-chevron" />
                                </button>
                                {!isCollapsed && (
                                    <ul id={panelId} className="kc-nav__list">
                                        {group.items.map(renderLink)}
                                    </ul>
                                )}
                            </section>
                        );
                    })}
                </nav>
            </div>
        </PageSidebar>
    );
};
