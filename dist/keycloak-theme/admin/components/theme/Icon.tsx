export type IconName =
    | "home"
    | "building"
    | "clients"
    | "layers"
    | "shield"
    | "users"
    | "user"
    | "groups"
    | "pulse"
    | "activity"
    | "settings"
    | "key"
    | "lock"
    | "link"
    | "database"
    | "workflow"
    | "file"
    | "search"
    | "sun"
    | "moon"
    | "monitor"
    | "chevron"
    | "close"
    | "book"
    | "globe";

const iconPaths: Record<IconName, JSX.Element> = {
    home: (
        <>
            <path d="m3 10.5 9-7.5 9 7.5" />
            <path d="M5 9.5V20h14V9.5M9.5 20v-6h5v6" />
        </>
    ),
    building: (
        <>
            <path d="M4 21V7l8-4 8 4v14M2 21h20M9 21v-5h6v5" />
            <path d="M8 9h.01M12 9h.01M16 9h.01M8 12.5h.01M12 12.5h.01M16 12.5h.01" />
        </>
    ),
    clients: (
        <>
            <rect x="3" y="4" width="18" height="6" rx="2" />
            <rect x="3" y="14" width="18" height="6" rx="2" />
            <path d="M7 7h.01M7 17h.01" />
        </>
    ),
    layers: (
        <>
            <path d="m12 3 9 5-9 5-9-5 9-5Z" />
            <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </>
    ),
    shield: (
        <>
            <path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.8 7.5 9.5 4.4-1.7 7.5-4.9 7.5-9.5V6L12 3Z" />
            <path d="m9 12 2.1 2.1L15.5 9.5" />
        </>
    ),
    users: (
        <>
            <path d="M16 20v-1.5c0-2.2-1.8-4-4-4H6c-2.2 0-4 1.8-4 4V20" />
            <circle cx="9" cy="7" r="4" />
            <path d="M17 11a4 4 0 0 0 0-8M22 20v-1.5c0-1.7-1.1-3.2-2.7-3.8" />
        </>
    ),
    user: (
        <>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21v-1c0-3.3 3.6-6 8-6s8 2.7 8 6v1" />
        </>
    ),
    groups: (
        <>
            <circle cx="8" cy="8" r="3" />
            <circle cx="17" cy="9" r="2.5" />
            <path d="M2.5 20v-1c0-2.5 2.5-4.5 5.5-4.5s5.5 2 5.5 4.5v1M16 14.5c2.8 0 5 1.8 5 4.3V20" />
        </>
    ),
    pulse: (
        <>
            <path d="M3 12h4l2.5-7 5 14 2.5-7h4" />
        </>
    ),
    activity: (
        <>
            <path d="M4 6h16M4 12h16M4 18h10" />
            <path d="m17 16 2 2 3-4" />
        </>
    ),
    settings: (
        <>
            <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.86 2.86-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.05 1.55V21h-4v-.05A1.7 1.7 0 0 0 8.9 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06L4.1 16.94l.06-.06A1.7 1.7 0 0 0 4.5 15 1.7 1.7 0 0 0 3 14H3v-4h.05A1.7 1.7 0 0 0 4.6 8.9a1.7 1.7 0 0 0-.34-1.88L4.2 6.96 7.06 4.1l.06.06A1.7 1.7 0 0 0 9 4.5 1.7 1.7 0 0 0 10 3h4v.05A1.7 1.7 0 0 0 15.1 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.86 2.86-.06.06A1.7 1.7 0 0 0 19.5 9 1.7 1.7 0 0 0 21 10h.05v4H21a1.7 1.7 0 0 0-1.6 1Z" />
        </>
    ),
    key: (
        <>
            <circle cx="7.5" cy="15.5" r="4" />
            <path d="m10.3 12.7 8.2-8.2M15 8l3 3M18 5l3 3" />
        </>
    ),
    lock: (
        <>
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14.5v2" />
        </>
    ),
    link: (
        <>
            <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" />
            <path d="M14 11a5 5 0 0 0-7.1-.1l-2 2A5 5 0 0 0 12 20l1.1-1.1" />
        </>
    ),
    database: (
        <>
            <ellipse cx="12" cy="5" rx="8" ry="3" />
            <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
        </>
    ),
    workflow: (
        <>
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
            <path d="M10 6.5h3a3 3 0 0 1 3 3V14M17.5 16.5l1.5 1.5-1.5 1.5M6.5 10v4a3 3 0 0 0 3 3H14" />
        </>
    ),
    file: (
        <>
            <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z" />
            <path d="M14 3v6h6M8 13h8M8 17h6" />
        </>
    ),
    search: (
        <>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
        </>
    ),
    sun: (
        <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
    ),
    moon: (
        <>
            <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
        </>
    ),
    monitor: (
        <>
            <rect x="2.5" y="4" width="19" height="13" rx="2" />
            <path d="M8 21h8M12 17v4" />
        </>
    ),
    chevron: (
        <>
            <path d="m6 9 6 6 6-6" />
        </>
    ),
    close: (
        <>
            <path d="M6 6l12 12M18 6 6 18" />
        </>
    ),
    book: (
        <>
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
            <path d="M4 19a2 2 0 0 1 2-2h14M8 7h8M8 11h5" />
        </>
    ),
    globe: (
        <>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </>
    )
};

export function Icon({
    name,
    className,
    strokeWidth = 1.8
}: {
    name: IconName;
    className?: string;
    strokeWidth?: number;
}) {
    return (
        <svg
            className={className}
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
        >
            {iconPaths[name]}
        </svg>
    );
}
