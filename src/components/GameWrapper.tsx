import { Outlet } from "@tanstack/react-router";
import ToolSelector from "./ToolSelector";

export function GameWrapper() {
    return (
        <>
            <ToolSelector className="mx-auto" />
            <div className="mx-auto w-full max-w-7xl grow flex-col place-items-center justify-start rounded-box border border-base-300 bg-base-100/85 p-2 pt-10 pb-10 backdrop-blur-sm sm:p-5 md:p-10 lg:flex lg:justify-center">
                <Outlet />
            </div>
        </>
    );
}
