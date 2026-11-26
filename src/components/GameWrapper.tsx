import { Outlet } from "@tanstack/react-router";
import ToolSelector from "./ToolSelector";

export function GameWrapper() {
    return (
        <div className="mx-auto flex w-full max-w-4xl flex-col px-2 sm:px-4">
            <div className="flex flex-col rounded-box border border-base-300 bg-base-100/85 backdrop-blur-sm">
                <ToolSelector className="border-base-300 border-b px-4 pt-2" />
                <div className="flex flex-col justify-center p-4 sm:p-6 md:min-h-152">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}
