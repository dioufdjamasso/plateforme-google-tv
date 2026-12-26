const CACHE_NAME = "google-tv-v1";

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.add("./")
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match("./")
    )
  );
});self.addEventListener("push", event => {
let data = {
title: "Google TV — Prototype",
body: "Une nouvelle annonce de démonstration est disponible."
};

if (event.data) {
try {
data = { ...data, ...event.data.json() };
} catch (e) {}
}

event.waitUntil(
self.registration.showNotification(data.title, {
body: data.body,
icon: "./google-tv-icon-192.png",
badge: "./google-tv-icon-192.png"
})
);
});

self.addEventListener("notificationclick", event => {
event.notification.close();

event.waitUntil(
clients.openWindow("./")
);
});
