import { useLocation } from "@tanstack/react-router";
import GameSelector from "./GameSelector";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Header() {
    const location = useLocation();

    return (
        <header className="relative z-20 flex w-full flex-none grow-0 items-center justify-evenly gap-2 px-2 pt-5 pb-4 sm:gap-4">
            <p className="flex-none md:flex-1" />
            <GameSelector
                current={GameSelector.filterValidGame(
                    location.pathname.split("/")[1],
                )}
                className="flex-4"
            />
            <div className="flex flex-none md:flex-1">
                <div className="flex gap-1 rounded-box border border-base-300 bg-base-100/85 p-1 backdrop-blur-sm">
                    <LanguageSwitcher />
                    <ThemeSwitcher />
                </div>
            </div>
        </header>
    );
}
