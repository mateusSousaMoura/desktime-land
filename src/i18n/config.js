import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import pt from './locales/pt.json';
import en from './locales/en.json';
import es from './locales/es.json';
import id from './locales/id.json';

i18n
    .use(initReactI18next)
    .init({
        resources: {
            pt: { translation: pt },
            en: { translation: en },
            es: { translation: es },
            id: { translation: id }
        },
        lng: localStorage.getItem('language') || 'pt', // idioma padrão
        fallbackLng: 'pt',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;

