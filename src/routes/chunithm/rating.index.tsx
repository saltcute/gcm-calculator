import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CHUNITHMRating } from "rg-stats";
import type { GameVersions } from "#/components/chunithm/rating/ChunithmGameVersionSelector";
import ChunithmGameVersionSelector from "#/components/chunithm/rating/ChunithmGameVersionSelector";
import NumberField from "#/components/NumberField";
import RatingHeadline from "#/components/RatingHeadline";
import StepTable from "#/components/StepTable";
import ToolLayout from "#/components/ToolLayout";
import useLoadStorage from "#/hooks/useLoadStorage";
import useStorage from "#/hooks/useStorage";
import {
    calculateParadiseLostRating,
    RANK_THRESHOLDS,
} from "#/lib/calculator/chunithm";
import { truncate } from "#/lib/util";

export const Route = createFileRoute("/chunithm/rating/")({
    component: RouteComponent,
});

function RouteComponent() {
    const { t } = useTranslation();

    const stored = useLoadStorage<{
        version: GameVersions;
        achievement: number;
        constants: number;
    }>("input-values", "/chunithm/rating");

    const [version, setVersion] = useState<GameVersions>(
        stored.version || "new",
    );
    const [achievement, setAchievement] = useState(
        stored.achievement || 1007500,
    );
    const [constants, setConstants] = useState(stored.constants || 14.3);

    useStorage(
        "input-values",
        JSON.stringify({
            version,
            achievement,
            constants,
        }),
        "/chunithm/rating",
    );

    const calculate =
        version === "origin"
            ? calculateParadiseLostRating
            : CHUNITHMRating.calculate;

    const steps = RANK_THRESHOLDS.filter(
        ([rank]) => version !== "origin" || rank !== "SSS+",
    ).map(([rank, threshold]) => ({
        rank,
        threshold,
        value: threshold.toLocaleString("en-US"),
        rating: truncate(calculate(threshold, constants), 2),
    }));

    return (
        <ToolLayout
            inputs={
                <>
                    <NumberField
                        label={t(
                            "games.chunithm.tools.rating.input.constants.title",
                        )}
                        tooltip={t(
                            "games.chunithm.tools.rating.input.constants.tooltip",
                        )}
                        min={0}
                        max={16}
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
                            "games.chunithm.tools.rating.input.achievement",
                        )}
                        min={0}
                        max={1010000}
                        step={500}
                        value={achievement}
                        onValueChange={(v) => !v || setAchievement(v)}
                        format={{
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                        }}
                    ></NumberField>
                    <ChunithmGameVersionSelector
                        value={version}
                        onChange={(v) => setVersion(v)}
                    />
                </>
            }
        >
            <RatingHeadline
                value={truncate(calculate(achievement, constants), 2)}
            />
            <StepTable
                steps={steps}
                score={achievement}
                valueHeader={t("games.chunithm.tools.rating.input.achievement")}
            />
        </ToolLayout>
    );
}
