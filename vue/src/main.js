import { createApp } from 'vue';
import App from './App.vue';
import i18n from './i18n';  // Import Vue I18n configuration
import './style.css';

createApp(App)
  .use(i18n)
  .mount('#app');
