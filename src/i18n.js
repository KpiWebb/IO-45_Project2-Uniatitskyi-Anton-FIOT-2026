import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import uk from './locales/uk.json';

function getSavedLanguage() {
    try {
        const language = localStorage.getItem(
            'taskflow-language'
        );

        return ['uk', 'en'].includes(language)
            ? language
            : 'uk';
    } catch {
        return 'uk';
    }
}

const language = getSavedLanguage();

i18n.use(initReactI18next).init({
    resources: {
        en: { translation: en },
        uk: { translation: uk },
    },

    lng: language,
    fallbackLng: 'en',
    supportedLngs: ['uk', 'en'],

    interpolation: {
        escapeValue: false,
    },
});

document.documentElement.lang = language;

i18n.on('languageChanged', (language) => {
    document.documentElement.lang = language;

    try {
        localStorage.setItem(
            'taskflow-language',
            language
        );
    } catch (error) {
        console.warn('Failed to save language:', error);
    }
});

export default i18n;