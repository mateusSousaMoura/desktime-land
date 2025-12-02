import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import pt from './locales/pt.json';
import en from './locales/en.json';
import es from './locales/es.json';
import id from './locales/id.json';
import fr from './locales/fr.json';
import hi from './locales/hi.json';
import ur from './locales/ur.json';
import bn from './locales/bn.json';

i18n
    .use(initReactI18next)
    .init({
        resources: {
            pt: { translation: pt },
            en: { translation: en },
            es: { translation: es },
            id: { translation: id },
            fr: { translation: fr },
            hi: { translation: hi },
            ur: { translation: ur },
            bn: { translation: bn }
        },
        lng: localStorage.getItem('language') || 'pt', // idioma padrão
        fallbackLng: 'pt',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;

