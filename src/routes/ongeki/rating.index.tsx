import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ONGEKIRating } from "rg-stats";
import NumberField from "#/components/NumberField";
import OngekiGameVersionSelector, {
    type GameVersions,
} from "#/components/ongeki/rating/OngekiGameVersionSelector";
import useLoadStorage from "#/hooks/useLoadStorage";
import useStorage from "#/hooks/useStorage";
import {
    COMBO_LAMPS,
    type ComboLamps,
    LAMP_MAP,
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

    return (
        <div className="flex grow flex-col items-center justify-center gap-8 lg:flex-row">
            <div className="flex grow flex-col items-center gap-4 lg:flex-row">
                <div className="flex flex-col justify-center gap-4">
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
                </div>
                <div className="flex flex-7 flex-col gap-2">
                    <OngekiGameVersionSelector
                        value={version}
                        onChange={(v) => setVersion(v)}
                    />
                    {version === "refresh" && (
                        <motion.div
                            layout
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex justify-between gap-2"
                        >
                            <fieldset className="fieldset flex-1">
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
                            <fieldset className="fieldset flex-1">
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
                                <label className="flex w-fit cursor-pointer items-center gap-2 py-2 text-sm">
                                    <input
                                        type="checkbox"
                                        className="checkbox checkbox-primary checkbox-sm"
                                        checked={bell}
                                        onChange={(e) =>
                                            setBell(e.target.checked)
                                        }
                                    />
                                    {t(
                                        "games.ongeki.tools.rating.input.bell.title",
                                    )}
                                </label>
                            </fieldset>
                        </motion.div>
                    )}
                </div>
            </div>
            <div className="flex flex-4 flex-col text-nowrap">
                {version === "origin" ? (
                    <div className="flex flex-col items-center font-bold">
                        <div className="text-4xl sm:text-5xl xl:text-6xl">
                            RATING
                        </div>
                        <div className="text-7xl sm:text-8xl xl:text-9xl">
                            {truncate(
                                ONGEKIRating.calculate(achievement, constants),
                                2,
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center text-center font-bold">
                        <div className="flex flex-col">
                            <div className="text-2xl sm:text-3xl xl:text-4xl">
                                <ruby>
                                    RATING <rp>(</rp>
                                    <rt>Score</rt>
                                    <rp>)</rp>
                                </ruby>
                            </div>
                            <div className="text-5xl sm:text-6xl xl:text-7xl">
                                {truncate(
                                    ONGEKIRating.calculateRefresh(
                                        constants,
                                        achievement,
                                        LAMP_MAP[combo],
                                        bell,
                                    ),
                                    3,
                                )}
                                <span className="text-2xl text-base-content/40 sm:text-3xl xl:text-4xl">
                                    (
                                    {truncate(
                                        ONGEKIRating.calculateRefresh(
                                            constants,
                                            achievement,
                                            LAMP_MAP[combo],
                                            bell,
                                        ) * 1.2,
                                        3,
                                    )}
                                    )
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <div className="text-2xl sm:text-3xl xl:text-4xl">
                                <ruby>
                                    RATING <rp>(</rp>
                                    <rt>Star</rt>
                                    <rp>)</rp>
                                </ruby>
                            </div>
                            <div className="text-5xl sm:text-6xl xl:text-7xl">
                                +
                                {truncate(
                                    ONGEKIRating.calculatePlatinum(
                                        constants,
                                        stars,
                                    ),
                                    3,
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
