<script>
  import { _, locale, isLoading } from 'svelte-i18n';

  // Toggle language between English and Bengali
  let currentLanguage = 'en';

  function toggleLanguage() {
    // Toggle between 'en' and 'bn'
    currentLanguage = currentLanguage === 'en' ? 'bn' : 'en';
    locale.set(currentLanguage);
  }
</script>

{#if !$isLoading}
  <main class="flex flex-col items-center min-h-screen bg-gray-50">
    <!-- Navbar -->
    <nav class="w-full bg-blue-600 p-4 flex justify-between items-center">
      <span class="text-white text-xl font-semibold">{$_('appTitle')}</span>
      <button
        class="bg-white text-blue-600 py-2 px-4 rounded-md hover:bg-blue-200"
        on:click={toggleLanguage}
      >
        <span class="font-semibold cursor-pointer" title="Switch the Language">
          {currentLanguage === 'en' ? 'bn' : 'en'}
        </span>
      </button>
    </nav>

    <!-- Hero Section -->
    <section class="text-center mt-20 px-4">
      <h1 class="text-4xl font-bold mb-4">
        {$_('welcome')}
      </h1>
      <p class="text-xl mb-8">
        {$_('description')}
      </p>
      <button class="bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700">
        {$_('getStarted')}
      </button>
    </section>

    <!-- Features Section -->
    <section class="w-full max-w-4xl mt-16 px-4">
      <h2 class="text-3xl font-semibold text-center mb-8">
        {$_('features')}
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="bg-white p-6 rounded-lg shadow-md">
          <h3 class="text-2xl font-bold mb-2">
            {$_('feature1.title')}
          </h3>
          <p>
            {$_('feature1.description')}
          </p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md">
          <h3 class="text-2xl font-bold mb-2">
            {$_('feature2.title')}
          </h3>
          <p>
            {$_('feature2.description')}
          </p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md">
          <h3 class="text-2xl font-bold mb-2">
            {$_('feature3.title')}
          </h3>
          <p>
            {$_('feature3.description')}
          </p>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="w-full bg-blue-600 p-4 mt-auto text-white text-center">
      <p>
        {$_('footer')}
      </p>
    </footer>
  </main>
{:else}
  <div class="flex items-center justify-center h-screen">
    <p class="text-xl">Loading translations...</p>
  </div>
{/if}

<style>
  main {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
</style>