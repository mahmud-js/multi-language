import { init, register } from 'svelte-i18n';

// Register languages
register('en', () => import('./assets/i18n/en.json'));
register('bn', () => import('./assets/i18n/bn.json'));

// Initialize i18n with default language (English)
init({
  fallbackLocale: 'en',  // Default to English
  initialLocale: 'en',   // Set initial locale to English
});