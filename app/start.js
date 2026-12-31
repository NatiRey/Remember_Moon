(function () {
  const texts = {
    es: {
      title: 'Instalá Remember Moon',
      why: 'Así tus escritos quedan guardados en este iPhone. Si escribís desde Safari, el navegador puede borrarlos después de unos días sin usarla.',
      steps: ['Tocá el botón Compartir de Safari.', 'Elegí «Agregar a inicio».', 'Abrí la app desde el ícono nuevo.'],
      skip: 'Solo quiero probarla acá',
    },
    en: {
      title: 'Install Remember Moon',
      why: 'This keeps your entries saved on this iPhone. If you write from Safari, the browser may erase them after a few days without use.',
      steps: ['Tap the Share button in Safari.', 'Choose “Add to Home Screen”.', 'Open the app from the new icon.'],
      skip: 'I just want to try it here',
    },
    it: {
      title: 'Installa Remember Moon',
      why: 'Così i tuoi scritti restano salvati su questo iPhone. Se scrivi da Safari, il browser può cancellarli dopo alcuni giorni senza usarla.',
      steps: ['Tocca il pulsante Condividi di Safari.', 'Scegli «Aggiungi alla schermata Home».', "Apri l'app dalla nuova icona."],
      skip: 'Voglio solo provarla qui',
    },
  };

  const language = navigator.language.slice(0, 2).toLowerCase();
  document.documentElement.lang = texts[language] ? language : 'en';

  // A version downloaded last time starts being used now, before the journal
  // opens, so nobody loses what they are writing.
  async function useNewVersion() {
    const waiting = (await navigator.serviceWorker?.getRegistration())?.waiting;
    if (!waiting) return false;
    return new Promise((resolve) => {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        resolve(true);
        location.reload();
      }, { once: true });
      setTimeout(() => resolve(false), 3000);
      waiting.postMessage('activate');
    });
  }

  async function start() {
    if (await useNewVersion().catch(() => false)) return;
    const script = document.createElement('script');
    script.src = 'flutter_bootstrap.js';
    document.body.append(script);
  }

  // Called by flutter_native_splash when the app is ready to be shown.
  window.removeSplashFromWeb = () => document.getElementById('loading')?.remove();
  window.addEventListener('flutter-first-frame', window.removeSplashFromWeb);

  // Keeps a copy of the app, so it also opens without internet.
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service_worker.js').catch((e) => {
      console.warn('The app will need internet to open:', e);
    });
  }

  // iPads say they are Macs, but Macs have no touch screen.
  const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
  const isInstalled = navigator.standalone === true ||
      matchMedia('(display-mode: standalone)').matches;
  if (!isApple || isInstalled) return start();

  const text = texts[document.documentElement.lang];
  const dialog = document.getElementById('install');
  dialog.querySelector('h1').textContent = text.title;
  dialog.querySelector('p').textContent = text.why;
  dialog.querySelector('ol').append(...text.steps.map((step) => {
    const item = document.createElement('li');
    item.textContent = step;
    return item;
  }));
  const skip = dialog.querySelector('button');
  skip.textContent = text.skip;
  skip.onclick = () => { dialog.remove(); start(); };
  dialog.hidden = false;
})();
