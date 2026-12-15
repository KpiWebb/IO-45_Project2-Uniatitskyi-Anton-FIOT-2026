import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import uk from './locales/uk.json';

const savedLanguage = localStorage.getItem('taskflow-language');

const language = ['uk', 'en'].includes(savedLanguage)
    ? savedLanguage
    : 'uk';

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
    localStorage.setItem('taskflow-language', language);
    document.documentElement.lang = language;
});

export default i18n;