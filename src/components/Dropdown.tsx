import clsx from "clsx";
import { useEffect, useRef, useState } from "react";

export default function Dropdown({
    className,
    label,
    icon,
    children,
}: {
    className?: string;
    label: string;
    icon: React.ReactNode;
    children: (close: () => void) => React.ReactNode;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (e: PointerEvent) => {
            if (!ref.current?.contains(e.target as Node)) setOpen(false);
        };
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    return (
        <div
            ref={ref}
            className={clsx(
                className,
                "dropdown dropdown-end",
                open && "dropdown-open",
            )}
        >
            <button
                type="button"
                aria-label={label}
                aria-expanded={open}
                className="btn btn-circle btn-ghost btn-sm"
                onClick={() => setOpen((v) => !v)}
            >
                {icon}
            </button>
            {open && (
                <ul className="menu dropdown-content z-10 mt-2 w-40 rounded-box border border-base-300 bg-base-100 p-2">
                    {children(() => setOpen(false))}
                </ul>
            )}
        </div>
    );
}
