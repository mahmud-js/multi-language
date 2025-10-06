import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        "greeting": "Welcome, {{name}}!",
        "items": "You have {{count}} item",
        "items_plural": "You have {{count}} items"
      }
    },
    bn: {
      translation: {
        "greeting": "স্বাগতম, {{name}}!",
        "items": "আপনার {{count}}টি আইটেম আছে",
        "items_plural": "আপনার {{count}}টি আইটেম আছে"
      }
    }
  },
  lng: 'bn',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});
export default i18n;
