importScripts("https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBL3MKJakzucpCq-kFrX42LSEB2gR-MbYA",
  authDomain: "tv-c15e2.firebaseapp.com",
  projectId: "tv-c15e2",
  storageBucket: "tv-c15e2.firebasestorage.app",
  messagingSenderId: "1022423901982",
  appId: "1:1022423901982:web:30ca3fb9a5ed0829338b0f",
  measurementId: "G-PFYEG5TDJT"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  const title = payload.notification?.title ||
                payload.data?.title ||
                "Google TV — Prototype";

  const options = {
    body: payload.notification?.body ||
          payload.data?.body ||
          "Une nouvelle annonce du prototype est disponible.",
    icon: "./google-tv-icon-192.png"
  };

  return self.registration.showNotification(title, options);
});

const CACHE_NAME = "google-tv-v1";

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.add("./"))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match("./"))
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(clients.openWindow("./"));
});
