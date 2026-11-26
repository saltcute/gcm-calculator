import { Link, useLocation } from "@tanstack/react-router";
import clsx from "clsx";
import { useTranslation } from "react-i18next";

export default function GameSelector({
    current,
    className,
}: {
    current: (typeof GameSelector.GAME_LIST)[number];
    className?: string;
}) {
    const { t } = useTranslation();
    const location = useLocation();

    return (
        <div className={clsx(className, "flex min-w-0 justify-center")}>
            <div
                role="tablist"
                className="tabs tabs-box max-w-full flex-nowrap overflow-x-auto border border-base-300 bg-base-100/85 backdrop-blur-sm"
            >
                {GameSelector.GAME_LIST.map((v) => (
                    <Link
                        key={v}
                        role="tab"
                        aria-selected={v === current}
                        className={clsx(
                            "tab select-none text-nowrap font-semibold text-base",
                            v === current && "tab-active",
                        )}
                        to={location.pathname.replace(current, `${v}`)}
                        preload="intent"
                        viewTransition
                    >
                        {t(`games.${v}.title`)}
                    </Link>
                ))}
            </div>
        </div>
    );
}

GameSelector.GAME_LIST = ["maimaidx", "chunithm", "ongeki", "maimai"] as const;
GameSelector.isValidGame = (
    payload: string,
): payload is (typeof GameSelector.GAME_LIST)[number] => {
    return (GameSelector.GAME_LIST as unknown as string[]).includes(payload);
};
GameSelector.filterValidGame = (
    payload: string,
    defaultValue: (typeof GameSelector.GAME_LIST)[number] = "maimaidx",
) => {
    if (GameSelector.isValidGame(payload)) {
        return payload;
    } else {
        return defaultValue;
    }
};
