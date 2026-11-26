import clsx from "clsx";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Dropdown from "./Dropdown";

const THEME_STORAGE_KEY = "theme";
const THEMES = ["system", "silk", "dim"] as const;
type Theme = (typeof THEMES)[number];

const THEME_ICONS: Record<Theme, string> = {
    system: "icon-[tabler--device-desktop]",
    silk: "icon-[tabler--sun]",
    dim: "icon-[tabler--moon]",
};

function loadTheme(): Theme {
    try {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored === "silk" || stored === "dim") return stored;
    } catch {}
    return "system";
}

function applyTheme(theme: Theme) {
    if (theme === "system") {
        document.documentElement.removeAttribute("data-theme");
    } else {
        document.documentElement.setAttribute("data-theme", theme);
    }
    try {
        if (theme === "system") {
            localStorage.removeItem(THEME_STORAGE_KEY);
        } else {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        }
    } catch {}
}

export default function ThemeSwitcher({ className }: { className?: string }) {
    const { t } = useTranslation();
    const [current, setCurrent] = useState<Theme>("system");

    useEffect(() => {
        setCurrent(loadTheme());
    }, []);

    return (
        <Dropdown
            className={className}
            label={t("generic.theme.title")}
            icon={<span className={clsx(THEME_ICONS[current], "size-5")} />}
        >
            {(close) =>
                THEMES.map((theme) => (
                    <li key={theme}>
                        <button
                            type="button"
                            className={clsx(
                                "justify-end",
                                theme === current && "menu-active",
                            )}
                            onClick={() => {
                                applyTheme(theme);
                                setCurrent(theme);
                                close();
                            }}
                        >
                            <span
                                className={clsx(THEME_ICONS[theme], "size-4")}
                            />
                            {t(`generic.theme.list.${theme}`)}
                        </button>
                    </li>
                ))
            }
        </Dropdown>
    );
}

/**
 * Inline script for <head> that applies the saved theme before first paint.
 */
ThemeSwitcher.initScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="silk"||t==="dim")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;
