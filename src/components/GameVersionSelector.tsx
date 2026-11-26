import { useId } from "react";
import { useTranslation } from "react-i18next";

export default function GameVersionSelector<T extends string>({
    value,
    versions,
    onChange,
    game,
}: {
    value: T;
    versions: T[];
    onChange: (value: T) => void;
    game: string;
}) {
    const id = useId();
    const { t } = useTranslation();

    return (
        <fieldset className="fieldset text-sm">
            <legend className="fieldset-legend">
                {t("games.chunithm.tools.rating.input.version.title")}
            </legend>
            {versions.map((v) => (
                <label
                    key={v}
                    className="flex cursor-pointer items-center gap-2 text-sm"
                >
                    <input
                        type="radio"
                        name={`${id}-version`}
                        className="radio radio-primary radio-sm"
                        value={v}
                        checked={value === v}
                        onChange={() => onChange(v)}
                    />
                    {t(`games.${game}.tools.rating.input.version.list.${v}`)}
                </label>
            ))}
        </fieldset>
    );
}
