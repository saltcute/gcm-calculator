import clsx from "clsx";
import { useTranslation } from "react-i18next";

export interface Step {
    rank?: string;
    /** Minimum score/achievement of this step, used to find the current row. */
    threshold: number;
    /** Formatted threshold. */
    value: string;
    /** Formatted rating at the threshold. */
    rating: string;
}

/**
 * Shows the steps neighbouring the current score, without scrolling.
 *
 * @param steps Steps in descending order of threshold.
 * @param score The current score/achievement.
 */
export default function StepTable({
    steps,
    score,
    valueHeader,
    size = 9,
}: {
    steps: Step[];
    score: number;
    valueHeader: string;
    size?: number;
}) {
    const { t } = useTranslation();

    const current = steps.findIndex((step) => score >= step.threshold);
    const last = Math.max(0, steps.length - size);
    const start =
        current < 0
            ? last
            : Math.min(Math.max(0, current - Math.floor(size / 2)), last);

    return (
        <table className="table-sm table tabular-nums">
            <thead>
                <tr>
                    <th>{t("generic.rank")}</th>
                    <th className="text-right">{valueHeader}</th>
                    <th className="text-right">RATING</th>
                </tr>
            </thead>
            <tbody>
                {steps.slice(start, start + size).map((step, i) => (
                    <tr
                        key={step.value}
                        className={clsx(
                            start + i === current && "bg-base-100 font-bold",
                        )}
                    >
                        <td>{step.rank}</td>
                        <td className="text-right">{step.value}</td>
                        <td className="text-right">{step.rating}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
