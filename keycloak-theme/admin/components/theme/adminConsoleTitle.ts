const ADMIN_CONSOLE_TITLES: Record<string, string> = {
    ca: "Consola d'administració de Keycloak",
    cs: "Administrační konzole Keycloak",
    de: "Keycloak-Verwaltungskonsole",
    el: "Κονσόλα διαχείρισης Keycloak",
    en: "Keycloak Administration Console",
    es: "Consola de administración de Keycloak",
    eu: "Keycloak kudeaketa-kontsola",
    fa: "کنسول مدیریت Keycloak",
    fr: "Console d'administration Keycloak",
    hy: "Keycloak-ի կառավարման կոնսոլ",
    id: "Konsol Admin Keycloak",
    it: "Console di amministrazione Keycloak",
    ja: "Keycloak 管理コンソール",
    ka: "Keycloak-ის ადმინისტრირების კონსოლი",
    kk: "Keycloak әкімшілік консолі",
    ky: "Keycloak администрациялоо консолу",
    lt: "Keycloak administravimo konsolė",
    nl: "Keycloak-beheerconsole",
    no: "Keycloak-administrasjonskonsoll",
    pl: "Konsola administracyjna Keycloak",
    pt: "Console de administração do Keycloak",
    ro: "Consola de administrare Keycloak",
    ru: "Консоль администрирования Keycloak",
    sl: "Skrbniška konzola Keycloak",
    sv: "Keycloak-administratörskonsol",
    tr: "Keycloak Yönetim Konsolu",
    uk: "Консоль адміністрування Keycloak",
    vi: "Bảng điều khiển quản trị Keycloak"
};

export function getAdminConsoleTitle(language?: string | null): string {
    const normalized = (language ?? "").trim().toLowerCase().replace(/_/g, "-");

    if (normalized === "zh" || normalized.startsWith("zh-")) {
        return /(?:hant|tw|hk|mo)(?:-|$)/.test(normalized)
            ? "Keycloak 管理主控台"
            : "Keycloak 管理控制台";
    }

    return ADMIN_CONSOLE_TITLES[normalized.split("-")[0]] ?? ADMIN_CONSOLE_TITLES.en;
}
