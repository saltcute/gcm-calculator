import clsx from "clsx";

export default function RatingHeadline({
    label = "RATING",
    value,
    size = "large",
    children,
}: {
    label?: React.ReactNode;
    value: React.ReactNode;
    size?: "medium" | "large";
    children?: React.ReactNode;
}) {
    return (
        <div className="flex flex-col items-center text-center">
            <div className="font-bold text-base-content/60 text-xl tracking-widest">
                {label}
            </div>
            <div
                className={clsx(
                    "text-nowrap font-bold tabular-nums",
                    size === "large" ? "text-7xl" : "text-4xl sm:text-5xl",
                )}
            >
                {value}
            </div>
            {children && (
                <div className="whitespace-pre-line text-base-content/80 text-sm">
                    {children}
                </div>
            )}
        </div>
    );
}
