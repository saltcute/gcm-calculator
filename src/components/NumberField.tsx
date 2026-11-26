import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import clsx from "clsx";
import { useId } from "react";

export default function NumberField({
    id: idProp,
    label,
    error,
    helper,
    tooltip,
    size = "medium",
    ...other
}: BaseNumberField.Root.Props & {
    label?: React.ReactNode;
    size?: "small" | "medium";
    helper?: string;
    tooltip?: string;
    error?: boolean;
}) {
    let id = useId();
    if (idProp) {
        id = idProp;
    }
    return (
        <BaseNumberField.Root {...other} className="fieldset text-sm">
            <label htmlFor={id} className="fieldset-legend">
                {label}
            </label>
            <div
                className={clsx(tooltip && "tooltip tooltip-top")}
                data-tip={tooltip}
            >
                <BaseNumberField.Group
                    className={clsx(
                        "input overflow-hidden pr-0",
                        size === "small" && "input-sm",
                        error && "input-error",
                    )}
                >
                    <BaseNumberField.Input
                        id={id}
                        aria-describedby={helper && `${id}-helper-text`}
                    />
                    <div className="flex flex-col self-stretch border-base-300 border-l">
                        <BaseNumberField.Increment
                            aria-label="Increase"
                            className="btn btn-ghost btn-xs h-auto min-h-0 flex-1 rounded-none px-2"
                        >
                            <span className="icon-[tabler--chevron-up] size-4" />
                        </BaseNumberField.Increment>
                        <BaseNumberField.Decrement
                            aria-label="Decrease"
                            className="btn btn-ghost btn-xs h-auto min-h-0 flex-1 rounded-none px-2"
                        >
                            <span className="icon-[tabler--chevron-down] size-4" />
                        </BaseNumberField.Decrement>
                    </div>
                </BaseNumberField.Group>
            </div>
            {!helper || (
                <p
                    id={`${id}-helper-text`}
                    className={clsx("label", error && "text-error")}
                >
                    {helper}
                </p>
            )}
        </BaseNumberField.Root>
    );
}
