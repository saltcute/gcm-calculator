import { Outlet } from "@tanstack/react-router";
import ToolSelector from "./ToolSelector";

export function GameWrapper() {
    return (
        <div className="flex grow flex-col items-center justify-center gap-4 px-2 sm:px-4">
            <ToolSelector />
            <div className="flex w-full max-w-6xl flex-col rounded-box border border-base-300 bg-base-100/85 p-4 backdrop-blur-sm sm:p-6 lg:p-8">
                <Outlet />
            </div>
        </div>
    );
}
