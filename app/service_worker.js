// Keeps a copy of the app so it opens without internet. It never touches the
// journal, which is in the browser's database and not in these caches.
//
// tool/build_web.ps1 fills in both values. A new version is downloaded whole
// in the background and starts being used the next time the app is opened
// (see start.js).
const VERSION = '06fcccbf72faeef1';
const FILES = ['./',
  'assets/AssetManifest.bin',
  'assets/AssetManifest.bin.json',
  'assets/assets/data/astrology_meanings.json',
  'assets/assets/fonts/Inter-Bold.ttf',
  'assets/assets/fonts/Inter-Medium.ttf',
  'assets/assets/fonts/Inter-Regular.ttf',
  'assets/assets/fonts/Inter-SemiBold.ttf',
  'assets/assets/fonts/Moonj-Old.ttf',
  'assets/assets/fonts/Moonj-Regular.ttf',
  'assets/assets/fonts/Outfit-Bold.ttf',
  'assets/assets/fonts/Outfit-Medium.ttf',
  'assets/assets/fonts/Outfit-Regular.ttf',
  'assets/assets/fonts/Outfit-SemiBold.ttf',
  'assets/assets/images/ads/ceramics.jpg',
  'assets/assets/images/ads/ceramics_1.jpg',
  'assets/assets/images/ads/ceramics_2.jpg',
  'assets/assets/images/ads/ceramics_3.jpg',
  'assets/assets/images/ads/ceramics_4.jpg',
  'assets/assets/images/ads/ceramics_banner.jpg',
  'assets/assets/images/ads/ceramics_strip.jpg',
  'assets/assets/images/ads/truco_cards.png',
  'assets/assets/images/ads/truco_logo.png',
  'assets/assets/images/ads/truco_rivals.jpg',
  'assets/assets/images/ads/truco_table.jpg',
  'assets/assets/images/ads/zombies_ball.jpg',
  'assets/assets/images/ads/zombies_banner.jpg',
  'assets/assets/images/ads/zombies_poster.jpg',
  'assets/assets/images/ads/zombies_shot.jpg',
  'assets/assets/images/ads/zombies_wide.jpg',
  'assets/assets/images/app_icon.png',
  'assets/assets/images/app_icon_512.png',
  'assets/assets/images/app_icon_foreground.png',
  'assets/assets/images/feature_graphic.png',
  'assets/assets/images/lunallena.png',
  'assets/assets/images/lunanueva.png',
  'assets/assets/images/polaroid_frame.png',
  'assets/assets/images/stickers/sticker_01.png',
  'assets/assets/images/stickers/sticker_02.png',
  'assets/assets/images/stickers/sticker_03.png',
  'assets/assets/images/stickers/sticker_04.png',
  'assets/assets/images/stickers/sticker_05.png',
  'assets/assets/images/stickers/sticker_06.png',
  'assets/assets/images/stickers/sticker_07.png',
  'assets/assets/images/stickers/sticker_08.png',
  'assets/assets/images/stickers/sticker_09.png',
  'assets/assets/images/stickers/sticker_10.png',
  'assets/assets/images/stickers/sticker_11.png',
  'assets/assets/images/stickers/sticker_12.png',
  'assets/assets/images/stickers/sticker_13.png',
  'assets/assets/images/stickers/sticker_15.png',
  'assets/assets/images/stickers/sticker_16.png',
  'assets/assets/images/stickers/sticker_18.png',
  'assets/assets/images/stickers/sticker_19.png',
  'assets/assets/images/stickers/sticker_20.png',
  'assets/assets/images/stickers/sticker_21.png',
  'assets/assets/images/stickers/sticker_22.png',
  'assets/assets/images/stickers/sticker_23.png',
  'assets/assets/images/stickers/sticker_24.png',
  'assets/assets/images/stickers/sticker_26.png',
  'assets/assets/images/stickers/sticker_28.png',
  'assets/assets/images/stickers/sticker_29.png',
  'assets/assets/images/stickers/sticker_30.png',
  'assets/assets/images/stickers/sticker_31.png',
  'assets/assets/images/stickers/sticker_32.png',
  'assets/assets/images/stickers/sticker_33.png',
  'assets/assets/images/stickers/sticker_34.png',
  'assets/assets/images/stickers/sticker_35.png',
  'assets/assets/images/stickers/sticker_36.png',
  'assets/assets/images/stickers/sticker_37.png',
  'assets/assets/images/stickers/sticker_39.png',
  'assets/assets/images/stickers/sticker_40.png',
  'assets/assets/images/stickers/sticker_41.png',
  'assets/assets/images/stickers/sticker_42.png',
  'assets/assets/images/stickers/sticker_43.png',
  'assets/assets/images/stickers/sticker_44.png',
  'assets/assets/images/stickers/sticker_45.png',
  'assets/assets/images/stickers/sticker_46.png',
  'assets/assets/images/stickers/sticker_47.png',
  'assets/assets/images/stickers/sticker_48.png',
  'assets/assets/images/stickers/sticker_49.png',
  'assets/assets/images/stickers/sticker_50.png',
  'assets/assets/images/stickers/sticker_51.png',
  'assets/assets/images/stickers/sticker_52.png',
  'assets/assets/images/stickers/sticker_54.png',
  'assets/assets/images/stickers/sticker_55.png',
  'assets/assets/images/stickers/sticker_56.png',
  'assets/assets/images/stickers/sticker_57.png',
  'assets/assets/images/stickers/sticker_58.png',
  'assets/assets/images/stickers/sticker_59.png',
  'assets/assets/images/stickers/sticker_60.png',
  'assets/assets/images/stickers/sticker_61.png',
  'assets/assets/images/stickers/sticker_62.png',
  'assets/assets/images/stickers/sticker_63.png',
  'assets/assets/images/stickers/sticker_64.png',
  'assets/assets/images/stickers/sticker_65.png',
  'assets/assets/images/stickers/sticker_66.png',
  'assets/assets/images/stickers/sticker_67.png',
  'assets/assets/images/stickers/sticker_68.png',
  'assets/FontManifest.json',
  'assets/fonts/MaterialIcons-Regular.otf',
  'assets/fonts/roboto-bold.ttf',
  'assets/fonts/roboto-medium.ttf',
  'assets/fonts/roboto-regular.ttf',
  'assets/packages/record_web/assets/js/record.worklet.js',
  'assets/shaders/ink_sparkle.frag',
  'assets/shaders/stretch_effect.frag',
  'canvaskit/canvaskit.js',
  'canvaskit/canvaskit.wasm',
  'canvaskit/chromium/canvaskit.js',
  'canvaskit/chromium/canvaskit.wasm',
  'drift_worker.js',
  'favicon.png',
  'flutter.js',
  'flutter_bootstrap.js',
  'icons/apple-touch-icon.png',
  'icons/Icon-192.png',
  'icons/Icon-512.png',
  'icons/moon.png',
  'index.html',
  'main.dart.js',
  'manifest.json',
  'sqlite3.wasm',
  'start.js'];

const APP = `app-${VERSION}`;
const FONTS = 'fonts';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(APP).then((cache) =>
    cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))));
});

self.addEventListener('message', (event) => {
  if (event.data === 'activate') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((names) => Promise.all(
    names.filter((name) => name.startsWith('app-') && name !== APP)
      .map((name) => caches.delete(name)))));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    const target = request.mode === 'navigate' ? './' : request;
    event.respondWith(caches.open(APP)
      .then((cache) => cache.match(target, { ignoreSearch: true }))
      .then((saved) => saved ?? fetch(request)));
  } else if (url.hostname === 'fonts.gstatic.com') {
    // Symbols and emoji that the app's own fonts do not have.
    event.respondWith(caches.open(FONTS).then(async (cache) => {
      const saved = await cache.match(request);
      if (saved) return saved;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    }));
  }
});
