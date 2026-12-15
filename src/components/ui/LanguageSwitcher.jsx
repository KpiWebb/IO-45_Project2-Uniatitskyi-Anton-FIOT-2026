import { Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const languages = [
    { id: 'uk', label: 'UA' },
    { id: 'en', label: 'EN' },
];

export default function LanguageSwitcher() {
    const { t, i18n } = useTranslation();

    return (
        <div
            role="group"
            aria-label={t('common.language')}
            className="flex items-center gap-2"
        >
            <Languages
                size={17}
                strokeWidth={1.8}
                className="text-muted"
            />

            <div className="flex rounded-md border border-line p-0.5">
                {languages.map((language) => {
                    const isActive =
                        i18n.resolvedLanguage === language.id;

                    return (
                        <button
                            key={language.id}
                            type="button"
                            onClick={() =>
                                i18n.changeLanguage(language.id)
                            }
                            aria-pressed={isActive}
                            className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                                isActive
                                    ? 'bg-primary-50 text-primary-600'
                                    : 'text-muted hover:text-ink'
                            }`}
                        >
                            {language.label}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}