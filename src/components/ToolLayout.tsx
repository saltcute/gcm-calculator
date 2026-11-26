/**
 * Two-pane layout shared by every tool: inputs on the left, result on the right.
 */
export default function ToolLayout({
    inputs,
    children,
}: {
    inputs: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <div className="grid gap-6 md:grid-cols-[minmax(0,20rem)_1fr]">
            <div className="flex flex-col gap-2">{inputs}</div>
            <div className="flex min-w-0 flex-col justify-center gap-4 rounded-box bg-base-200 p-4 sm:p-6 md:min-h-140">
                {children}
            </div>
        </div>
    );
}
