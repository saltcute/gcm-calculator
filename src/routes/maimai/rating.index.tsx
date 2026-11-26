import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MaimaiRate } from "rg-stats";
import NumberField from "#/components/NumberField";
import RatingHeadline from "#/components/RatingHeadline";
import StepTable from "#/components/StepTable";
import ToolLayout from "#/components/ToolLayout";
import useLoadStorage from "#/hooks/useLoadStorage";
import useStorage from "#/hooks/useStorage";
import { RANK_THRESHOLDS } from "#/lib/calculator/maimai";
import { truncate } from "#/lib/util";

export const Route = createFileRoute("/maimai/rating/")({
    component: RouteComponent,
});

function RouteComponent() {
    const { t } = useTranslation();

    const stored = useLoadStorage<{
        achievement: number;
        maxAchievement: number;
        constants: number;
    }>("input-values", "/maimai/rating");

    const [achievement, setAchievement] = useState(stored.achievement || 100);
    const [maxAchievement, setMaxAchievement] = useState(
        stored.maxAchievement || 100,
    );
    const [constants, setConstants] = useState(stored.constants || 13.9);

    useStorage(
        "input-values",
        JSON.stringify({
            maxAchievement,
            achievement,
            constants,
        }),
        "/maimai/rating",
    );

    const steps = [
        ...(maxAchievement > 100
            ? [["MAX", maxAchievement] as const]
            : ([] as const)),
        ...RANK_THRESHOLDS.filter(
            ([, threshold]) => threshold <= maxAchievement,
        ),
    ].map(([rank, threshold]) => ({
        rank,
        threshold,
        value: `${truncate(threshold, 2)}%`,
        rating: truncate(
            MaimaiRate.calculate(threshold, maxAchievement, constants),
            2,
        ),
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
                        label={t("games.maimai.tools.rating.input.achievement")}
                        min={0}
                        max={maxAchievement}
                        step={0.1}
                        value={achievement}
                        onValueChange={(v) => !v || setAchievement(v)}
                        format={{
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        }}
                    ></NumberField>
                    <NumberField
                        label={t(
                            "games.maimai.tools.rating.input.maxAchievement",
                        )}
                        min={0}
                        max={104}
                        step={0.1}
                        value={maxAchievement}
                        onValueChange={(v) => {
                            if (v) {
                                if (achievement > v) {
                                    setAchievement(v);
                                }
                                setMaxAchievement(v);
                            }
                        }}
                        format={{
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                        }}
                    ></NumberField>
                </>
            }
        >
            <RatingHeadline
                value={truncate(
                    MaimaiRate.calculate(
                        achievement,
                        maxAchievement,
                        constants,
                    ),
                    2,
                )}
            />
            <StepTable
                steps={steps}
                score={achievement}
                valueHeader={t("games.maimai.tools.rating.input.achievement")}
            />
        </ToolLayout>
    );
}
