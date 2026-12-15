import { ChevronRight, CalendarDays } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import LanguageSwitcher from '../ui/LanguageSwitcher';

export default function Header({ title }) {
    const { t, i18n } = useTranslation();

    const locale =
        i18n.resolvedLanguage === 'uk' ? 'uk-UA' : 'en-GB';

    const currentDate = new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date());

    return (
        <header className="flex min-h-16 items-center justify-between gap-4 border-b border-line bg-surface px-6">
            <div className="flex items-center gap-2 text-sm">
                <span className="text-muted">
                    {t('navigation.workspace')}
                </span>

                <ChevronRight
                    size={15}
                    className="text-muted"
                />

                <span className="font-medium">
                    {title}
                </span>
            </div>

            <div className="flex items-center gap-5">
                <div className="hidden items-center gap-2 text-xs text-muted md:flex">
                    <CalendarDays size={16} />
                    {currentDate}
                </div>

                <LanguageSwitcher />
            </div>
        </header>
    );
}