import { useEnvironment } from "../../../shared/keycloak-ui-shared";
import { useTranslation } from "react-i18next";
import { useAccess } from "../../context/access/Access";
import { useRealm } from "../../context/realm-context/RealmContext";
import { useServerInfo } from "../../context/server-info/ServerInfoProvider";
import type { Environment } from "../../environment-types";
import { normalizeNavRoutePath } from "../../page-nav-utils";
import { toPage } from "../../page/routes";
import { routes } from "../../routes";
import useIsFeatureEnabled, { Feature } from "../../utils/useIsFeatureEnabled";
import type { IconName } from "./Icon";

export type AdminNavItem = {
    id: string;
    path: string;
    label: string;
    icon: IconName;
    keywords: string[];
};

export type AdminNavGroup = {
    id: string;
    label: string;
    icon: IconName;
    items: AdminNavItem[];
};

type NavDefinition = Omit<AdminNavItem, "label"> & {
    labelKey?: string;
    labelText?: string;
    routeId?: string;
    visible?: boolean;
};

export function useAdminNavigation() {
    const { t } = useTranslation();
    const { environment } = useEnvironment<Environment>();
    const { hasAccess, hasSomeAccess } = useAccess();
    const { componentTypes } = useServerInfo();
    const isFeatureEnabled = useIsFeatureEnabled();
    const { realm, realmRepresentation } = useRealm();

    const canOpenRoute = (path: string, routeId?: string) => {
        const route = routes.find(route => normalizeNavRoutePath(route.path) === (routeId || path));

        if (route === undefined) {
            return false;
        }

        return route.handle.access instanceof Array
            ? hasAccess(...route.handle.access)
            : hasAccess(route.handle.access);
    };

    const toNavItem = (definition: NavDefinition): AdminNavItem | undefined => {
        if (definition.visible === false) {
            return undefined;
        }

        if (!canOpenRoute(definition.path, definition.routeId)) {
            return undefined;
        }

        const label = definition.labelText ?? t(definition.labelKey ?? definition.id);

        return {
            id: definition.id,
            path: definition.path,
            label,
            icon: definition.icon,
            keywords: [...definition.keywords, definition.id, definition.labelKey ?? "", label].filter(
                Boolean
            )
        };
    };

    const toItems = (definitions: NavDefinition[]) =>
        definitions.map(toNavItem).filter((item): item is AdminNavItem => item !== undefined);

    const overview = toNavItem({
        id: "dashboard",
        path: "/",
        labelKey: "home",
        icon: "home",
        keywords: ["dashboard", "overview", "home", "welcome"],
        routeId: "/"
    });

    const masterItems = toItems([
        {
            id: "realms",
            path: "/realms",
            labelKey: "manageRealms",
            icon: "building",
            keywords: ["realms", "manage realms", "administration"],
            visible: environment.masterRealm === environment.realm
        }
    ]);

    const showManage = hasSomeAccess(
        "view-realm",
        "query-groups",
        "query-users",
        "query-clients",
        "query-organizations",
        "view-events"
    );
    const showConfigure = hasSomeAccess("view-realm", "query-clients", "view-identity-providers");
    const showWorkflows = hasSomeAccess("realm-admin", "admin") && isFeatureEnabled(Feature.Workflows);
    const pages = componentTypes?.["org.keycloak.services.ui.extend.UiPageProvider"] ?? [];

    const groups: AdminNavGroup[] = [];

    if (showManage) {
        groups.push({
            id: "manage",
            label: t("manage"),
            icon: "layers",
            items: toItems([
                {
                    id: "organizations",
                    path: "/organizations",
                    labelKey: "organizations",
                    icon: "building",
                    keywords: ["organization", "tenant", "directory"],
                    visible:
                        isFeatureEnabled(Feature.Organizations) &&
                        realmRepresentation?.organizationsEnabled === true
                },
                {
                    id: "clients",
                    path: "/clients",
                    labelKey: "clients",
                    icon: "clients",
                    keywords: ["applications", "apps", "oauth", "oidc", "saml"]
                },
                {
                    id: "client-scopes",
                    path: "/client-scopes",
                    labelKey: "clientScopes",
                    icon: "layers",
                    keywords: ["scope", "mapper", "claims"]
                },
                {
                    id: "roles",
                    path: "/roles",
                    labelKey: "realmRoles",
                    icon: "shield",
                    keywords: ["realm roles", "permissions", "rbac"]
                },
                {
                    id: "users",
                    path: "/users",
                    labelKey: "users",
                    icon: "users",
                    keywords: ["user", "accounts", "members"]
                },
                {
                    id: "groups",
                    path: "/groups",
                    labelKey: "groups",
                    icon: "groups",
                    keywords: ["user groups", "teams"]
                },
                {
                    id: "sessions",
                    path: "/sessions",
                    labelKey: "sessions",
                    icon: "pulse",
                    keywords: ["login sessions", "active users"]
                },
                {
                    id: "events",
                    path: "/events",
                    labelKey: "events",
                    icon: "activity",
                    keywords: ["audit", "logs", "activity"]
                }
            ])
        });
    }

    if (showConfigure) {
        groups.push({
            id: "configure",
            label: t("configure"),
            icon: "settings",
            items: toItems([
                {
                    id: "realm-settings",
                    path: "/realm-settings",
                    labelKey: "realmSettings",
                    icon: "settings",
                    keywords: ["realm", "settings", "configuration", "themes"]
                },
                {
                    id: "authentication",
                    path: "/authentication",
                    labelKey: "authentication",
                    icon: "key",
                    keywords: ["login", "flows", "mfa", "password"]
                },
                {
                    id: "permissions",
                    path: "/permissions",
                    labelKey: "permissions",
                    icon: "lock",
                    keywords: ["authorization", "fine grained", "policies"],
                    visible:
                        isFeatureEnabled(Feature.AdminFineGrainedAuthzV2) &&
                        realmRepresentation?.adminPermissionsEnabled === true
                },
                {
                    id: "identity-providers",
                    path: "/identity-providers",
                    labelKey: "identityProviders",
                    icon: "link",
                    keywords: ["idp", "broker", "sso", "social login"]
                },
                {
                    id: "user-federation",
                    path: "/user-federation",
                    labelKey: "userFederation",
                    icon: "database",
                    keywords: ["ldap", "kerberos", "directory", "storage"]
                },
                {
                    id: "workflows",
                    path: "/workflows",
                    labelKey: "workflows",
                    icon: "workflow",
                    keywords: ["automation", "tasks"],
                    visible: showWorkflows
                },
                ...pages.map(page => ({
                    id: `page-${page.id}`,
                    path: toPage({ providerId: page.id }).pathname ?? "/",
                    labelText: page.id,
                    routeId: "/page-section",
                    icon: "file" as IconName,
                    keywords: ["page", "extension", "provider"],
                    visible: isFeatureEnabled(Feature.DeclarativeUI)
                }))
            ])
        });
    }

    return {
        realm,
        overview,
        masterItems,
        groups,
        allItems: [
            ...(overview ? [overview] : []),
            ...masterItems,
            ...groups.flatMap(group => group.items)
        ]
    };
}
