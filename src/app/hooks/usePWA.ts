// Hook do rejestracji Service Workera dla PWA
// Tworzy SW inline jako blob zeby nie potrzebowac osobnego pliku .js
import { useEffect } from 'react';

export function usePWA() {
  useEffect(() => {
    // Sprawdz czy przeglodarka wspiera SW
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        // Kod service workera jako string - potem robimy z tego blob
        const swCode = `
const CACHE_NAME = 'duorealm-craft-v1';
const urlsToCache = [
  '/',
  '/produkty',
  '/kontakt'
];

// Instalacja SW - cache'ujemy podstawowe URL-e
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('PWA: Cache opened');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting(); // aktywuj od razu
});

// Aktywacja - usuwamy stare cache'e
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('PWA: Removing old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim(); // przejmij kontrole nad klientami
});

// Fetch - strategia network first z fallbackiem do cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => {
              cache.put(event.request, responseToCache);
            });
        }
        return response;
      })
      .catch(() => {
        return caches.match(event.request)
          .then((response) => {
            if (response) {
              return response;
            }
            if (event.request.mode === 'navigate') {
              return caches.match('/');
            }
          });
      })
  );
});
        `;

        // Tworzymy blob z kodu SW
        const blob = new Blob([swCode], { type: 'application/javascript' });
        const swUrl = URL.createObjectURL(blob);

        // Rejestrujemy service worker
        navigator.serviceWorker
          .register(swUrl)
          .then((registration) => {
            console.log('PWA: Service Worker zarejestrowany pomyslnie:', registration.scope);
          })
          .catch((error) => {
            console.log('PWA: Blad rejestracji Service Worker:', error);
          });
      });
    }
  }, []); // pusty array dependency zeby uruchomic tylko raz
}
