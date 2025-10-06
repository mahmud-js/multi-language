import { createI18n } from 'vue-i18n';

const messages = {
  en: {
    welcome: 'Welcome to the Website',
    activeLanguage: 'Active Language: English'
  },
  bn: {
    welcome: 'ওয়েবসাইটে স্বাগতম',
    activeLanguage: 'সক্রিয় ভাষা: বাংলা'
  }
};

const i18n = createI18n({
  legacy: false,  // Important for Vue 3
  locale: 'en',   // Default language
  messages
});

export default i18n;
