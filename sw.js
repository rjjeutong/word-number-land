/* Word and Number Land service worker. Bump CACHE_NAME on every deploy. */
'use strict';

var CACHE_NAME = 'wordnumberland-v16';
var ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './art/bg-home.webp',
  './art/bg-read.webp',
  './art/bg-math.webp',
  './art/bg-spell.webp',
  './art/bg-money.webp',
  './art/bg-time.webp',
  './art/helper-read.webp',
  './art/helper-math.webp',
  './art/helper-spell.webp',
  './art/helper-money.webp',
  './art/helper-time.webp',
  './art/icon-read.webp',
  './art/icon-math.webp',
  './art/icon-spell.webp',
  './art/icon-money.webp',
  './art/icon-time.webp',
  './art/icon-write.webp',
  './art/helper-write.webp',
  './art/bg-write.webp',
  './art/balloon.webp',
  './art/basket.webp',
  './art/bg-pop.webp',
  './art/bg-sort.webp',
  './art/frog.webp',
  './art/helper-pop.webp',
  './art/helper-sort.webp',
  './art/icon-book.webp',
  './art/icon-pop.webp',
  './art/icon-sort.webp',
  './art/lilypad.webp',
  './art/st-balloon.webp',
  './art/st-car.webp',
  './art/st-cat.webp',
  './art/st-dino.webp',
  './art/st-dog.webp',
  './art/st-icecream.webp',
  './art/st-penguin.webp',
  './art/st-rainbow.webp',
  './art/st-robot.webp',
  './art/st-rocket.webp',
  './art/st-ship.webp',
  './art/st-sun.webp',
  './art/st-trophy.webp',
  './art/st-turtle.webp',
  './art/st-unicorn.webp'/*VOICE-START*/,
  './voice/clips/1-finger-and-1-more.m4a',
  './voice/clips/1-finger-and-2-more.m4a',
  './voice/clips/1-finger-and-3-more.m4a',
  './voice/clips/1-finger-and-4-more.m4a',
  './voice/clips/2-fingers.m4a',
  './voice/clips/2-fingers-and-1-more.m4a',
  './voice/clips/2-fingers-and-2-more.m4a',
  './voice/clips/2-fingers-and-3-more.m4a',
  './voice/clips/3-fingers.m4a',
  './voice/clips/3-fingers-and-1-more.m4a',
  './voice/clips/3-fingers-and-2-more.m4a',
  './voice/clips/4-fingers.m4a',
  './voice/clips/4-fingers-and-1-more.m4a',
  './voice/clips/5-fingers.m4a',
  './voice/clips/a-blue-stick-is-ten.m4a',
  './voice/clips/a-little-block-is-one.m4a',
  './voice/clips/a-new-sticker.m4a',
  './voice/clips/amazing-reading.m4a',
  './voice/clips/awesome.m4a',
  './voice/clips/beautiful-colors.m4a',
  './voice/clips/beautiful-writing.m4a',
  './voice/clips/big-numbers-are-easy-for-you.m4a',
  './voice/clips/bigger-numbers-now.m4a',
  './voice/clips/can-it-fly.m4a',
  './voice/clips/cha-ching.m4a',
  './voice/clips/color-by-number.m4a',
  './voice/clips/count-all-the-apples.m4a',
  './voice/clips/count-all-the-fingers.m4a',
  './voice/clips/count-by-fives-around-the-clock.m4a',
  './voice/clips/count-the-fingers.m4a',
  './voice/clips/count-the-pennies.m4a',
  './voice/clips/count-the-tens-first.m4a',
  './voice/clips/day-or-night.m4a',
  './voice/clips/doubles.m4a',
  './voice/clips/drag-each-piece-to-its-place.m4a',
  './voice/clips/even-or-odd.m4a',
  './voice/clips/feed-the-monster.m4a',
  './voice/clips/find-the-pairs.m4a',
  './voice/clips/forward-or-back.m4a',
  './voice/clips/good-thinking.m4a',
  './voice/clips/great-job.m4a',
  './voice/clips/great-puzzling.m4a',
  './voice/clips/great-spelling.m4a',
  './voice/clips/great-thinking.m4a',
  './voice/clips/help-the-frog-hop.m4a',
  './voice/clips/here-is-your-ball.m4a',
  './voice/clips/here-is-your-balloon.m4a',
  './voice/clips/here-is-your-dinosaur.m4a',
  './voice/clips/here-is-your-drum.m4a',
  './voice/clips/here-is-your-kite.m4a',
  './voice/clips/here-is-your-lollipop.m4a',
  './voice/clips/here-is-your-robot.m4a',
  './voice/clips/here-is-your-teddy-bear.m4a',
  './voice/clips/here-is-your-toy-car.m4a',
  './voice/clips/here-is-your-yo-yo.m4a',
  './voice/clips/hot-or-cold.m4a',
  './voice/clips/how-do-they-feel.m4a',
  './voice/clips/how-many.m4a',
  './voice/clips/how-many-apples.m4a',
  './voice/clips/how-many-are-left.m4a',
  './voice/clips/how-many-fingers.m4a',
  './voice/clips/is-it-alive.m4a',
  './voice/clips/is-it-silly.m4a',
  './voice/clips/let-me-show-you.m4a',
  './voice/clips/level-up.m4a',
  './voice/clips/listen.m4a',
  './voice/clips/listen-to-the-question.m4a',
  './voice/clips/look-at-the-number.m4a',
  './voice/clips/look-at-the-pattern.m4a',
  './voice/clips/look-at-the-short-red-hand.m4a',
  './voice/clips/look-at-the-sign.m4a',
  './voice/clips/make-the-sentence.m4a',
  './voice/clips/match-the-opposites.m4a',
  './voice/clips/match-the-sum-to-the-answer.m4a',
  './voice/clips/match-the-word-to-the-picture.m4a',
  './voice/clips/more-pieces-now.m4a',
  './voice/clips/nice-one.m4a',
  './voice/clips/nine-pieces.m4a',
  './voice/clips/now-big-letters.m4a',
  './voice/clips/now-sort-the-numbers.m4a',
  './voice/clips/now-the-frog-hops-back.m4a',
  './voice/clips/now-the-ones.m4a',
  './voice/clips/now-there-is-no-picture-to-help.m4a',
  './voice/clips/now-write-a-sentence.m4a',
  './voice/clips/now-write-words.m4a',
  './voice/clips/now-you-read-the-sticks.m4a',
  './voice/clips/now-you-tap-it.m4a',
  './voice/clips/now-you-try.m4a',
  './voice/clips/oops.m4a',
  './voice/clips/or-is-it-right.m4a',
  './voice/clips/pick-a-color-first.m4a',
  './voice/clips/pick-the-color-with-the-same-number.m4a',
  './voice/clips/pop-it.m4a',
  './voice/clips/pop-pop-pop.m4a',
  './voice/clips/pop-the-answer.m4a',
  './voice/clips/pop-the-balloon.m4a',
  './voice/clips/pop-the-missing-number.m4a',
  './voice/clips/pop-the-rhyme.m4a',
  './voice/clips/pop-the-word.m4a',
  './voice/clips/put-down-1.m4a',
  './voice/clips/put-down-2.m4a',
  './voice/clips/put-down-3.m4a',
  './voice/clips/put-down-4.m4a',
  './voice/clips/put-down-5.m4a',
  './voice/clips/put-down-6.m4a',
  './voice/clips/put-down-7.m4a',
  './voice/clips/put-down-8.m4a',
  './voice/clips/put-down-9.m4a',
  './voice/clips/put-each-one-in-the-right-basket.m4a',
  './voice/clips/put-the-puzzle-together.m4a',
  './voice/clips/put-the-story-in-order.m4a',
  './voice/clips/put-the-tens-and-the-ones-together.m4a',
  './voice/clips/put-up-more-fingers-until-we-get-to-10.m4a',
  './voice/clips/put-up-more-fingers-until-we-get-to-3.m4a',
  './voice/clips/put-up-more-fingers-until-we-get-to-4.m4a',
  './voice/clips/put-up-more-fingers-until-we-get-to-5.m4a',
  './voice/clips/put-up-more-fingers-until-we-get-to-6.m4a',
  './voice/clips/put-up-more-fingers-until-we-get-to-7.m4a',
  './voice/clips/put-up-more-fingers-until-we-get-to-8.m4a',
  './voice/clips/put-up-more-fingers-until-we-get-to-9.m4a',
  './voice/clips/read-it.m4a',
  './voice/clips/read-the-clues.m4a',
  './voice/clips/read-the-color.m4a',
  './voice/clips/read-the-question.m4a',
  './voice/clips/read-the-story.m4a',
  './voice/clips/read-the-word.m4a',
  './voice/clips/rhyming-words-sound-the-same-at-the-end.m4a',
  './voice/clips/sixteen-pieces.m4a',
  './voice/clips/spell-the-word.m4a',
  './voice/clips/start-at-the-green-dot.m4a',
  './voice/clips/super.m4a',
  './voice/clips/take-away.m4a',
  './voice/clips/take-away-with-bigger-numbers.m4a',
  './voice/clips/tap-1-finger-to-put-it-down.m4a',
  './voice/clips/tap-2-fingers-to-put-them-down.m4a',
  './voice/clips/tap-3-fingers-to-put-them-down.m4a',
  './voice/clips/tap-4-fingers-to-put-them-down.m4a',
  './voice/clips/tap-5-fingers-to-put-them-down.m4a',
  './voice/clips/tap-6-fingers-to-put-them-down.m4a',
  './voice/clips/tap-7-fingers-to-put-them-down.m4a',
  './voice/clips/tap-8-fingers-to-put-them-down.m4a',
  './voice/clips/tap-9-fingers-to-put-them-down.m4a',
  './voice/clips/tap-the-green-tick-when-you-are-done.m4a',
  './voice/clips/tap-the-one-that-does-not-belong.m4a',
  './voice/clips/tap-the-picture.m4a',
  './voice/clips/tap-the-sticks-to-make-the-number.m4a',
  './voice/clips/tap-the-tens-first.m4a',
  './voice/clips/tap-the-word.m4a',
  './voice/clips/tap-where-the-frog-lands.m4a',
  './voice/clips/ten-ones-make-one-ten.m4a',
  './voice/clips/that-is-silly.m4a',
  './voice/clips/that-one-does-not-belong.m4a',
  './voice/clips/the-ant-wants-the-smaller-number.m4a',
  './voice/clips/the-elephant-wants-the-bigger-number.m4a',
  './voice/clips/the-monster-is-so-happy.m4a',
  './voice/clips/then-answer.m4a',
  './voice/clips/then-color-it-in.m4a',
  './voice/clips/then-count-what-is-left.m4a',
  './voice/clips/then-pick-that-number.m4a',
  './voice/clips/then-read-the-answers.m4a',
  './voice/clips/then-tap-the-ones.m4a',
  './voice/clips/then-tap-the-picture.m4a',
  './voice/clips/then-think.m4a',
  './voice/clips/three-go-together.m4a',
  './voice/clips/three-numbers-to-add.m4a',
  './voice/clips/tick-tock-great-job.m4a',
  './voice/clips/too-much.m4a',
  './voice/clips/trace-with-your-finger.m4a',
  './voice/clips/turn-over-two-cards.m4a',
  './voice/clips/twelve-pieces.m4a',
  './voice/clips/watch-me-first.m4a',
  './voice/clips/way-to-go.m4a',
  './voice/clips/we-start-with-10-fingers.m4a',
  './voice/clips/we-start-with-3-fingers.m4a',
  './voice/clips/we-start-with-4-fingers.m4a',
  './voice/clips/we-start-with-5-fingers.m4a',
  './voice/clips/we-start-with-6-fingers.m4a',
  './voice/clips/we-start-with-7-fingers.m4a',
  './voice/clips/we-start-with-8-fingers.m4a',
  './voice/clips/we-start-with-9-fingers.m4a',
  './voice/clips/welcome-to-the-big-toy-shop.m4a',
  './voice/clips/welcome-to-the-toy-shop.m4a',
  './voice/clips/what-am-i.m4a',
  './voice/clips/what-comes-next.m4a',
  './voice/clips/what-happened-first.m4a',
  './voice/clips/what-happens-next.m4a',
  './voice/clips/what-is-in-the-box.m4a',
  './voice/clips/what-number-comes-next.m4a',
  './voice/clips/where-does-it-live.m4a',
  './voice/clips/which-letter-is-missing.m4a',
  './voice/clips/which-word-fits.m4a',
  './voice/clips/why.m4a',
  './voice/clips/work-out-the-sum.m4a',
  './voice/clips/wow.m4a',
  './voice/clips/write-it-on-your-own.m4a',
  './voice/clips/write-the-sentence-on-your-own.m4a',
  './voice/clips/write-the-word-on-your-own.m4a',
  './voice/clips/yes.m4a',
  './voice/clips/yes-that-is-right.m4a',
  './voice/clips/you-are-a-balloon-popper.m4a',
  './voice/clips/you-are-a-money-master.m4a',
  './voice/clips/you-are-a-number-star.m4a',
  './voice/clips/you-are-a-puzzle-master.m4a',
  './voice/clips/you-are-a-super-artist.m4a',
  './voice/clips/you-are-a-super-reader.m4a',
  './voice/clips/you-are-a-super-sorter.m4a',
  './voice/clips/you-are-a-super-speller.m4a',
  './voice/clips/you-are-a-super-writer.m4a',
  './voice/clips/you-can-tell-the-time.m4a',
  './voice/clips/you-got-it.m4a',
  './voice/clips/you-know-your-tens-and-ones.m4a'/*VOICE-END*/
];
var NETWORK_TIMEOUT_MS = 2500;

/* GitHub Pages tells browsers to keep files for ten minutes. Always ask the
 * server again (a cheap 304 when nothing changed) so a new build is never
 * hidden behind a stale HTTP cache. */
function freshFetch(url) {
  return fetch(url, { cache: 'no-cache', credentials: 'same-origin' });
}

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) {
        return Promise.all(ASSETS.map(function (url) {
          return freshFetch(url).then(function (res) {
            if (!res || !res.ok) throw new Error('precache failed: ' + url);
            return cache.put(url, res);
          });
        }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var isPage = req.mode === 'navigate' || url.pathname.slice(-1) === '/' || url.pathname.slice(-11) === '/index.html';
  event.respondWith(isPage ? networkFirst(req) : cacheFirst(req));
});

/* Pages: try the network briefly so a deploy shows up, fall back to cache when offline. */
function networkFirst(req) {
  var net = freshFetch(req.url).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
    }
    return res;
  });
  var timeout = new Promise(function (resolve) { setTimeout(resolve, NETWORK_TIMEOUT_MS, null); });
  return Promise.race([net.catch(function () { return null; }), timeout]).then(function (res) {
    if (res) return res;
    return caches.match(req)
      .then(function (cached) { return cached || caches.match('./index.html'); })
      .then(function (cached) { return cached || net; });
  });
}

/* Everything else: cache first, fill the cache from the network on a miss. */
function cacheFirst(req) {
  return caches.match(req).then(function (cached) {
    if (cached) return cached;
    return fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
      }
      return res;
    });
  });
}
