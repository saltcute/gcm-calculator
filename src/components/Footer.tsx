import { useLocation } from "@tanstack/react-router";
import { getGameByPathname } from "#/lib/util";

export default function Footer() {
    const { pathname } = useLocation();

    return (
        <footer className="p-3">
            <div className="flex w-fit gap-4 rounded-box border border-base-300 bg-base-100/85 px-3 py-1 backdrop-blur-sm">
                <a
                    className="link link-hover flex items-center gap-1"
                    href="https://github.com/saltcute/gcm-calculator"
                >
                    <span className="icon-[tabler--brand-github] size-5" />
                    Github
                </a>
                <a
                    className="link link-hover flex items-center gap-1"
                    href={`https://${getGameByPathname(pathname)}.cab/discord`}
                >
                    <span className="icon-[tabler--brand-discord] size-5" />
                    Discord
                </a>
            </div>
        </footer>
    );
}
