import {
    ChevronRight,
    CalendarDays,
    Menu,
} from 'lucide-react';

import { useTranslation } from 'react-i18next';

import LanguageSwitcher from '../ui/LanguageSwitcher';

export default function Header({
    title,
    onOpenMenu,
    isMenuOpen,
}) {
    const { t, i18n } = useTranslation();

    const locale =
        i18n.resolvedLanguage === 'uk' ? 'uk-UA' : 'en-GB';

    const currentDate = new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date());

    return (
        <header className="flex min-h-16 items-center justify-between gap-3 border-b border-line bg-surface px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2">
                <button
                    type="button"
                    onClick={onOpenMenu}
                    aria-label={t('common.openMenu')}
                    aria-expanded={isMenuOpen}
                    aria-haspopup="dialog"
                    className="shrink-0 rounded-md p-2 text-muted hover:bg-canvas hover:text-ink lg:hidden"
                >
                    <Menu size={21} strokeWidth={1.8} />
                </button>

                <span className="text-base font-semibold lg:hidden">
                    TaskFlow
                </span>

                <div className="hidden min-w-0 items-center gap-2 text-sm lg:flex">
                    <span className="text-muted">
                        {t('navigation.workspace')}
                    </span>

                    <ChevronRight
                        size={15}
                        className="shrink-0 text-muted"
                    />

                    <span className="truncate font-medium">
                        {title}
                    </span>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-4">
                <div className="hidden items-center gap-2 text-xs text-muted xl:flex">
                    <CalendarDays size={16} />
                    {currentDate}
                </div>

                <LanguageSwitcher />
            </div>
        </header>
    );
}