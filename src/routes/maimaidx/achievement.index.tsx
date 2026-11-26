import { createFileRoute } from "@tanstack/react-router";
import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { GameVersions } from "#/components/maimaidx/rating/MaimaiDXGameVersionSelector";
import MaimaiDXGameVersionSelector from "#/components/maimaidx/rating/MaimaiDXGameVersionSelector";
import NumberField from "#/components/NumberField";
import useLoadStorage from "#/hooks/useLoadStorage";
import useStorage from "#/hooks/useStorage";
import { calculateAchievementConstantsForRating } from "#/lib/calculator/maimaidx";
import { truncate } from "#/lib/util";

export const Route = createFileRoute("/maimaidx/achievement/")({
    component: RouteComponent,
});

function RouteComponent() {
    const { t } = useTranslation();

    const stored = useLoadStorage<{
        version: GameVersions;
        rating: number;
        isAP: boolean;
    }>("input-values", "/maimaidx/achievement");

    const [version, setVersion] = useState<GameVersions>(
        stored.version || "dx",
    );
    const [rating, setRating] = useState(stored.rating || 312);
    const [isAP, setisAP] = useState(stored.isAP || false);

    const possibleAchievementRates = calculateAchievementConstantsForRating(
        rating,
        isAP,
        version,
    );

    useStorage(
        "input-values",
        JSON.stringify({
            version,
            rating,
            isAP,
        }),
        "/maimaidx/achievement",
    );

    return (
        <div className="flex grow flex-col items-center justify-center gap-8 lg:min-w-1/1 lg:flex-row lg:justify-start">
            <div className="flex flex-none flex-col items-center justify-center gap-4 lg:flex-row">
                <div className="flex flex-col gap-4">
                    <NumberField
                        label={t(
                            "games.maimaidx.tools.achievement.input.rating.title",
                        )}
                        min={0}
                        max={337}
                        step={1}
                        value={rating}
                        onValueChange={(v) => !v || setRating(v)}
                        format={{
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                        }}
                    ></NumberField>
                </div>
                <div className="flex flex-col">
                    <MaimaiDXGameVersionSelector
                        value={version}
                        onChange={(v) => setVersion(v)}
                    />
                    <div
                        className={clsx(version === "circle" && "tooltip")}
                        data-tip={
                            version === "circle"
                                ? t(
                                      "games.maimaidx.tools.achievement.input.isAP.tooltip",
                                  )
                                : undefined
                        }
                    >
                        <label className="flex w-fit cursor-pointer items-center gap-2 py-2 text-sm has-disabled:cursor-not-allowed has-disabled:opacity-50">
                            <input
                                type="checkbox"
                                className="checkbox checkbox-primary checkbox-sm"
                                checked={isAP}
                                disabled={version !== "circle"}
                                onChange={(e) => setisAP(e.target.checked)}
                            />
                            {t(
                                "games.maimaidx.tools.achievement.input.isAP.title",
                            )}
                        </label>
                    </div>
                </div>
            </div>
            <div className="flex min-w-1/1 grow flex-col justify-center lg:relative lg:min-w-0 lg:self-stretch">
                <div className="flex max-h-[60dvh] w-full flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 text-center lg:absolute lg:inset-x-0 lg:top-1/2 lg:max-h-full lg:-translate-y-1/2 lg:text-2xl">
                    {possibleAchievementRates.length <= 0 ? (
                        <div className="m-8">
                            {t(
                                "games.maimaidx.tools.achievement.output.impossible",
                            )}
                        </div>
                    ) : (
                        <div className="min-h-0 overflow-y-auto">
                            <table className="table-pin-rows wrap-normal table">
                                <thead>
                                    <tr>
                                        <th className="whitespace-nowrap">
                                            {t(
                                                `games.maimaidx.tools.achievement.output.table.headers.constants`,
                                            )}
                                        </th>
                                        <th className="whitespace-pre-wrap">
                                            {t(
                                                `games.maimaidx.tools.achievement.output.table.headers.minAchievement`,
                                            )}
                                        </th>
                                        <th className="whitespace-pre-wrap">
                                            {t(
                                                `games.maimaidx.tools.achievement.output.table.headers.maxAchievement`,
                                            )}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {possibleAchievementRates
                                        .sort((a, b) => b.constant - a.constant)
                                        .map((v) => (
                                            <tr
                                                key={v.constant}
                                                className="hover:bg-base-200"
                                            >
                                                <td>{v.constant}</td>
                                                <td>
                                                    {truncate(
                                                        v.minAchievement,
                                                        4,
                                                    )}
                                                </td>
                                                <td>
                                                    {truncate(
                                                        v.maxAchievement,
                                                        4,
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
