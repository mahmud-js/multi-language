 const defaultLang = 'bn';
    const available = ['bn','en'];

    function getBrowserLang(){
      const nav = navigator.language || navigator.userLanguage || '';
      return nav.split('-')[0];
    }

    function getSavedLang(){
      return localStorage.getItem('site_lang');
    }

    async function loadLang(lang){
      if(!available.includes(lang)) lang = defaultLang;
      try {
        const res = await fetch(`./locales/${lang}.json`);
        const data = await res.json();
        document.getElementById('title').innerText = data.title;
        document.getElementById('desc').innerText = data.desc;
        document.documentElement.lang = lang;
      } catch (e) {
        console.error('lang load failed', e);
      }
    }

    // initialize
    (function(){
      const saved = getSavedLang();
      const browser = getBrowserLang();
      const lang = saved || (available.includes(browser) ? browser : defaultLang);
      loadLang(lang);
    })();

    // switcher
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lang = e.target.dataset.lang;
        localStorage.setItem('site_lang', lang);
        loadLang(lang);
      });
    });