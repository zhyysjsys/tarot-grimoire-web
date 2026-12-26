const scope = new URL(self.registration.scope);
const cachePrefix = 'grimoire:' + scope.pathname + ':';
const cacheName = cachePrefix + "bfff2fcd474b1c0a";
const urls = new Set(["art/cards-back.webp","art/cover.webp","art/crest.webp","art/hands.webp","art/hourglass.webp","art/icon-192.png","art/icon-512.png","art/icon-career.webp","art/icon-daily.webp","art/icon-love.webp","art/icon-self.webp","art/icon-social.webp","art/icon-study.webp","art/lavender.webp","art/mountains.webp","art/night.webp","art/page-cups.webp","art/page.webp","art/parchment.webp","art/ribbon.webp","art/rose.webp","art/shuffle.wav","art/tag.webp","art/two-cups.webp","art/two-swords.webp","art/vine-return.webp","art/wax.webp","assets/index-D9VbaKn-.css","assets/index-DmkA_D-x.js","cards/chariot.svg","cards/cups_ace.svg","cards/cups_eight.svg","cards/cups_five.svg","cards/cups_four.svg","cards/cups_king.svg","cards/cups_knight.svg","cards/cups_nine.svg","cards/cups_page.svg","cards/cups_queen.svg","cards/cups_seven.svg","cards/cups_six.svg","cards/cups_ten.svg","cards/cups_three.svg","cards/cups_two.svg","cards/death.svg","cards/devil.svg","cards/emperor.svg","cards/empress.svg","cards/fool.svg","cards/hanged.svg","cards/hermit.svg","cards/hierophant.svg","cards/judgement.svg","cards/justice.svg","cards/lovers.svg","cards/magician.svg","cards/moon.svg","cards/pentacles_ace.svg","cards/pentacles_eight.svg","cards/pentacles_five.svg","cards/pentacles_four.svg","cards/pentacles_king.svg","cards/pentacles_knight.svg","cards/pentacles_nine.svg","cards/pentacles_page.svg","cards/pentacles_queen.svg","cards/pentacles_seven.svg","cards/pentacles_six.svg","cards/pentacles_ten.svg","cards/pentacles_three.svg","cards/pentacles_two.svg","cards/priestess.svg","cards/star.svg","cards/strength.svg","cards/sun.svg","cards/swords_ace.svg","cards/swords_eight.svg","cards/swords_five.svg","cards/swords_four.svg","cards/swords_king.svg","cards/swords_knight.svg","cards/swords_nine.svg","cards/swords_page.svg","cards/swords_queen.svg","cards/swords_seven.svg","cards/swords_six.svg","cards/swords_ten.svg","cards/swords_three.svg","cards/swords_two.svg","cards/temperance.svg","cards/tower.svg","cards/wands_ace.svg","cards/wands_eight.svg","cards/wands_five.svg","cards/wands_four.svg","cards/wands_king.svg","cards/wands_knight.svg","cards/wands_nine.svg","cards/wands_page.svg","cards/wands_queen.svg","cards/wands_seven.svg","cards/wands_six.svg","cards/wands_ten.svg","cards/wands_three.svg","cards/wands_two.svg","cards/wheel.svg","cards/world.svg","index.html","manifest.webmanifest"].map(file => new URL(file, scope).href));
const indexPage = new URL('index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...urls])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(cachePrefix) && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

async function navigate(request) {
  try {
    const response = await fetch(request, { signal: AbortSignal.timeout(3000) });
    if (response.status < 500) return response;
  } catch {
    // Use the installed app shell when the host is unreachable.
  }
  const cache = await caches.open(cacheName);
  return (await cache.match(indexPage)) || Response.error();
}

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  if (request.mode === 'navigate') {
    event.respondWith(navigate(request));
  } else if (urls.has(url.href)) {
    event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(request)) || fetch(request)));
  }
});
