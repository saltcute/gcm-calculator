import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ONGEKIRating } from "rg-stats";
import NumberField from "#/components/NumberField";
import OngekiGameVersionSelector, {
    type GameVersions,
} from "#/components/ongeki/rating/OngekiGameVersionSelector";
import RatingHeadline from "#/components/RatingHeadline";
import StepTable from "#/components/StepTable";
import ToolLayout from "#/components/ToolLayout";
import useLoadStorage from "#/hooks/useLoadStorage";
import useStorage from "#/hooks/useStorage";
import {
    COMBO_LAMPS,
    type ComboLamps,
    LAMP_MAP,
    RANK_THRESHOLDS,
} from "#/lib/calculator/ongeki";
import { truncate } from "#/lib/util";

export const Route = createFileRoute("/ongeki/rating/")({
    component: RouteComponent,
});

function RouteComponent() {
    const { t } = useTranslation();

    const stored = useLoadStorage<{
        version: GameVersions;
        achievement: number;
        constants: number;
        stars: number;
        bell: boolean;
        combo: ComboLamps;
    }>("input-values", "/ongeki/rating");

    const [version, setVersion] = useState<GameVersions>(
        stored.version || "refresh",
    );
    const [achievement, setAchievement] = useState(
        stored.achievement || 1007500,
    );
    const [constants, setConstants] = useState(stored.constants || 14.2);
    const [stars, setStars] = useState(stored.stars || 0);
    const [bell, setBell] = useState(stored.bell || false);
    const [combo, setCombo] = useState<ComboLamps>(stored.combo || "none");

    useStorage(
        "input-values",
        JSON.stringify({
            version,
            achievement,
            constants,
        }),
        "/ongeki/rating",
    );

    const calculate = (score: number) =>
        version === "origin"
            ? ONGEKIRating.calculate(score, constants)
            : ONGEKIRating.calculateRefresh(
                  constants,
                  score,
                  LAMP_MAP[combo],
                  bell,
              );
    const precision = version === "origin" ? 2 : 3;
    const rating = calculate(achievement);

    const steps = RANK_THRESHOLDS.map(([rank, threshold]) => ({
        rank,
        threshold,
        value: threshold.toLocaleString("en-US"),
        rating: truncate(calculate(threshold), precision),
    }));

    return (
        <ToolLayout
            inputs={
                <>
                    <NumberField
                        label={t(
                            "games.ongeki.tools.rating.input.constants.title",
                        )}
                        tooltip={t(
                            "games.ongeki.tools.rating.input.constants.tooltip",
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
                        label={t("games.ongeki.tools.rating.input.achievement")}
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
                    <OngekiGameVersionSelector
                        value={version}
                        onChange={(v) => setVersion(v)}
                    />
                    {version === "refresh" && (
                        <motion.div
                            layout
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="grid grid-cols-2 gap-2"
                        >
                            <fieldset className="fieldset text-sm">
                                <legend className="fieldset-legend">
                                    {t(
                                        "games.ongeki.tools.rating.input.stars.title",
                                    )}
                                </legend>
                                <select
                                    className="select"
                                    value={stars}
                                    onChange={(e) =>
                                        setStars(Number(e.target.value))
                                    }
                                >
                                    {Array.from(new Array(7).keys()).map(
                                        (v) => (
                                            <option key={v} value={v}>
                                                {t(
                                                    `games.ongeki.tools.rating.input.stars.values.${v}`,
                                                )}
                                            </option>
                                        ),
                                    )}
                                </select>
                            </fieldset>
                            <fieldset className="fieldset text-sm">
                                <legend className="fieldset-legend">
                                    {t(
                                        "games.ongeki.tools.rating.input.lamps.title",
                                    )}
                                </legend>
                                <select
                                    className="select"
                                    value={combo}
                                    onChange={(e) =>
                                        setCombo(e.target.value as ComboLamps)
                                    }
                                >
                                    {COMBO_LAMPS.map((v) => (
                                        <option key={v} value={v}>
                                            {t(
                                                `games.ongeki.tools.rating.input.lamps.values.${v}`,
                                            )}
                                        </option>
                                    ))}
                                </select>
                            </fieldset>
                            <label className="col-span-2 flex w-fit cursor-pointer items-center gap-2 py-2 text-sm">
                                <input
                                    type="checkbox"
                                    className="checkbox checkbox-primary checkbox-sm"
                                    checked={bell}
                                    onChange={(e) => setBell(e.target.checked)}
                                />
                                {t(
                                    "games.ongeki.tools.rating.input.bell.title",
                                )}
                            </label>
                        </motion.div>
                    )}
                </>
            }
        >
            {version === "origin" ? (
                <RatingHeadline value={truncate(rating, 2)} />
            ) : (
                <div className="grid grid-cols-2 gap-4">
                    <RatingHeadline
                        size="medium"
                        label={
                            <ruby>
                                RATING <rp>(</rp>
                                <rt>Score</rt>
                                <rp>)</rp>
                            </ruby>
                        }
                        value={truncate(rating, 3)}
                    >
                        ×1.2 = {truncate(rating * 1.2, 3)}
                    </RatingHeadline>
                    <RatingHeadline
                        size="medium"
                        label={
                            <ruby>
                                RATING <rp>(</rp>
                                <rt>Star</rt>
                                <rp>)</rp>
                            </ruby>
                        }
                        value={`+${truncate(
                            ONGEKIRating.calculatePlatinum(constants, stars),
                            3,
                        )}`}
                    />
                </div>
            )}
            <StepTable
                steps={steps}
                score={achievement}
                valueHeader={t("games.ongeki.tools.rating.input.achievement")}
            />
        </ToolLayout>
    );
}
