<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-100">
    <div class="text-center">
      <h1 class="text-3xl font-bold mb-4">{{ $t('welcome') }}</h1>
      <p class="text-xl">{{ $t('activeLanguage') }}</p>
      <div class="mt-4">
        <button 
          @click="toggleLanguage" 
          class="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600">
          {{ currentLanguage === 'en' ? 'Switch to Bengali' : 'Switch to English' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      currentLanguage: 'en',  // Default language
    };
  },
  methods: {
    toggleLanguage() {
      const newLang = this.currentLanguage === 'en' ? 'bn' : 'en';
      this.$i18n.locale = newLang;  // Update locale
      this.currentLanguage = newLang;  // Update language locally
    }
  }
};
</script>
