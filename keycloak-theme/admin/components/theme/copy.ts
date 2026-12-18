export function getUiCopy(language: string | undefined) {
    const isChinese = (language ?? "").toLowerCase().startsWith("zh");

    if (isChinese) {
        return {
            commandTitle: "快速跳转",
            commandPlaceholder: "搜索页面、资源或任务…",
            commandHint: "输入关键词筛选可用页面",
            commandEmpty: "没有找到可访问的页面",
            commandJump: "跳转",
            commandOpen: "打开命令面板",
            commandClose: "关闭命令面板",
            commandShortcut: "快速跳转",
            themeLabel: "切换主题",
            themeLight: "浅色",
            themeDark: "深色",
            themeSystem: "跟随系统",
            themeDisabled: "此 Realm 已禁用深色模式",
            overview: "概览",
            collapseGroup: "折叠分组",
            expandGroup: "展开分组",
            navigation: "主导航",
            currentRealm: "当前 Realm",
            version: "版本",
            documentation: "使用文档"
        };
    }

    return {
        commandTitle: "Command palette",
        commandPlaceholder: "Search pages, resources or tasks…",
        commandHint: "Type to filter the pages you can access",
        commandEmpty: "No accessible pages found",
        commandJump: "Jump to",
        commandOpen: "Open command palette",
        commandClose: "Close command palette",
        commandShortcut: "Quick jump",
        themeLabel: "Change theme",
        themeLight: "Light",
        themeDark: "Dark",
        themeSystem: "System",
        themeDisabled: "Dark mode is disabled for this realm",
        overview: "Overview",
        collapseGroup: "Collapse group",
        expandGroup: "Expand group",
        navigation: "Primary navigation",
        currentRealm: "Current realm",
        version: "Version",
        documentation: "Documentation"
    };
}
