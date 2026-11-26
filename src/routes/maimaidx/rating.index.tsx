import { createFileRoute } from "@tanstack/react-router";
import clsx from "clsx";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import MaimaiDXGameVersionSelector, {
    type GameVersions,
} from "#/components/maimaidx/rating/MaimaiDXGameVersionSelector";
import NumberField from "#/components/NumberField";
import RatingHeadline from "#/components/RatingHeadline";
import StepTable from "#/components/StepTable";
import ToolLayout from "#/components/ToolLayout";
import useLoadStorage from "#/hooks/useLoadStorage";
import useStorage from "#/hooks/useStorage";
import {
    calculateNextRatingBoost,
    calculateRating,
    calculateRatingSteps,
    RANK_THRESHOLDS,
} from "#/lib/calculator/maimaidx";
import { getRank, truncate } from "#/lib/util";

export const Route = createFileRoute("/maimaidx/rating/")({
    component: RouteComponent,
});

function RouteComponent() {
    const { t } = useTranslation();

    const stored = useLoadStorage<{
        version: GameVersions;
        achievement: number;
        constants: number;
        isAP: boolean;
    }>("input-values", "/maimaidx/rating");

    const [version, setVersion] = useState<GameVersions>(
        stored.version || "dx",
    );
    const [achievement, setAchievement] = useState(stored.achievement || 100.5);
    const [constants, setConstants] = useState(stored.constants || 13.9);
    const [isAP, setIsAP] = useState(stored.isAP || false);

    useStorage(
        "input-values",
        JSON.stringify({
            version,
            achievement,
            constants,
            isAP,
        }),
        "/maimaidx/rating",
    );

    const { diff, boost } = calculateNextRatingBoost(
        constants,
        achievement,
        isAP,
        version,
    );

    const steps = calculateRatingSteps(constants, isAP, version).map((v) => ({
        rank: getRank(RANK_THRESHOLDS, v.achievement),
        threshold: v.achievement,
        value: `${truncate(v.achievement, 4)}%`,
        rating: `${v.rating}`,
    }));

    return (
        <ToolLayout
            inputs={
                <>
                    <NumberField
                        label={t(
                            "games.maimaidx.tools.rating.input.constants.title",
                        )}
                        tooltip={t(
                            "games.maimaidx.tools.rating.input.constants.tooltip",
                        )}
                        min={0}
                        max={15}
                        step={0.1}
                        value={constants}
                        onValueChange={(v) => !v || setConstants(v)}
                        format={{
                            minimumFractionDigits: 1,
                            maximumFractionDigits: 1,
                        }}
                    ></NumberField>
                    <NumberField
                        label={t(
                            "games.maimaidx.tools.rating.input.achievement",
                        )}
                        min={0}
                        max={101}
                        step={0.05}
                        value={achievement}
                        onValueChange={(v) => !v || setAchievement(v)}
                        format={{
                            minimumFractionDigits: 4,
                            maximumFractionDigits: 4,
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
                                      "games.maimaidx.tools.rating.input.isAP.tooltip",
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
                                onChange={(e) => setIsAP(e.target.checked)}
                            />
                            {t("games.maimaidx.tools.rating.input.isAP.title")}
                        </label>
                    </div>
                </>
            }
        >
            <RatingHeadline
                value={truncate(
                    calculateRating(constants, achievement, isAP, version),
                    0,
                )}
            >
                {!diff
                    ? version === "circle" && !isAP
                        ? t(
                              "games.maimaidx.tools.rating.output.suggestion.AP-required",
                          )
                        : t(
                              "games.maimaidx.tools.rating.output.suggestion.maxed",
                          )
                    : t(
                          "games.maimaidx.tools.rating.output.suggestion.next-boost",
                          {
                              diff: truncate(diff, 4),
                              boost: truncate(boost, 0),
                          },
                      )}
            </RatingHeadline>
            <StepTable
                steps={steps}
                score={achievement}
                valueHeader={t("games.maimaidx.tools.rating.input.achievement")}
            />
        </ToolLayout>
    );
}
