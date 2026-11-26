import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LOCALES, type SupportedLocale } from "../i18n";
import Dropdown from "./Dropdown";

export default function LanguageSwitcher({
    className,
}: {
    className?: string;
}) {
    const { t, i18n } = useTranslation();

    const current = (SUPPORTED_LOCALES as readonly string[]).includes(
        i18n.resolvedLanguage ?? "",
    )
        ? (i18n.resolvedLanguage as SupportedLocale)
        : undefined;

    return (
        <Dropdown
            className={className}
            label="Change language"
            icon={<span className="icon-[tabler--language] size-5" />}
        >
            {(close) =>
                SUPPORTED_LOCALES.map((locale) => (
                    <li key={locale}>
                        <button
                            type="button"
                            lang={locale}
                            className={clsx(
                                "justify-end",
                                locale === current && "menu-active",
                            )}
                            onClick={() => {
                                i18n.changeLanguage(locale);
                                close();
                            }}
                        >
                            {locale === current && (
                                <span className="icon-[tabler--check] size-4" />
                            )}
                            {t(`languages.${locale}`)}
                        </button>
                    </li>
                ))
            }
        </Dropdown>
    );
}
