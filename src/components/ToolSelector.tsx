import { Link, useLocation, useRouter } from "@tanstack/react-router";
import clsx from "clsx";

import { useTranslation } from "react-i18next";

export default function ToolSelector({ className }: { className?: string }) {
    const { t } = useTranslation();

    const location = useLocation();

    const { routesByPath } = useRouter();

    const currentGame = location.pathname.split("/").slice(1)[0];
    const currentTool = location.pathname.split("/").slice(1)[1];

    const toolList = [
        ...new Set(
            Object.keys(routesByPath)
                .filter((v) => v.split("/").slice(1).includes(currentGame))
                .map((v) => v.split("/").slice(2)[0])
                .filter((v) => !!v),
        ),
    ];

    return (
        toolList.length <= 1 || (
            <div
                role="tablist"
                className={clsx(
                    className,
                    "tabs tabs-box tabs-sm w-fit grow-0 border border-base-300 bg-base-100/85 backdrop-blur-sm",
                )}
            >
                {toolList.map((v) => (
                    <Link
                        key={v}
                        role="tab"
                        aria-selected={v === currentTool}
                        className={clsx(
                            "tab select-none font-semibold",
                            v === currentTool && "tab-active",
                        )}
                        to={location.pathname.replace(currentTool, `${v}`)}
                        preload="intent"
                        viewTransition
                    >
                        {t(`games.${currentGame}.tools.${v}.title`)}
                    </Link>
                ))}
            </div>
        )
    );
}
