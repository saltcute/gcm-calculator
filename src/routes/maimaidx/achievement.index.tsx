import { createFileRoute } from "@tanstack/react-router";
import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { GameVersions } from "#/components/maimaidx/rating/MaimaiDXGameVersionSelector";
import MaimaiDXGameVersionSelector from "#/components/maimaidx/rating/MaimaiDXGameVersionSelector";
import NumberField from "#/components/NumberField";
import ToolLayout from "#/components/ToolLayout";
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
        <ToolLayout
            inputs={
                <>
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
                </>
            }
        >
            {possibleAchievementRates.length <= 0 ? (
                <div className="text-center">
                    {t("games.maimaidx.tools.achievement.output.impossible")}
                </div>
            ) : (
                <div className="max-h-96 overflow-auto md:max-h-128">
                    <table className="table-pin-rows table-sm wrap-normal table tabular-nums">
                        <thead>
                            <tr className="bg-base-200">
                                <th className="whitespace-nowrap">
                                    {t(
                                        `games.maimaidx.tools.achievement.output.table.headers.constants`,
                                    )}
                                </th>
                                <th className="whitespace-pre-wrap text-right">
                                    {t(
                                        `games.maimaidx.tools.achievement.output.table.headers.minAchievement`,
                                    )}
                                </th>
                                <th className="whitespace-pre-wrap text-right">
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
                                    <tr key={v.constant}>
                                        <td>{v.constant}</td>
                                        <td className="text-right">
                                            {truncate(v.minAchievement, 4)}%
                                        </td>
                                        <td className="text-right">
                                            {truncate(v.maxAchievement, 4)}%
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            )}
        </ToolLayout>
    );
}
