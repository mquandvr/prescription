/* =====================================================
   sw.js – Cache-First PWA Service Worker
   Prioritizes local cache for instant offline-first startup.
   Never caches external clinical API calls (NIH RxNorm / openFDA)
   or local /api/* endpoints.
   ===================================================== */
'use strict';

const CACHE_NAME = 'toathuoc-cache-v1-ae3eafe2';
const APP_SHELL = [
    './',
    './index.html',
    './manifest.webmanifest',
    './config.js',
    './index.min.css',
    './bundle.min.js',
    './print.css',
    './assets/logo.svg',
    './assets/apple-touch-icon.png',
    './assets/icon-192.png',
    './assets/icon-512.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => Promise.allSettled(APP_SHELL.map(url => cache.add(url))))
            .catch(() => {})
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;
    if (url.pathname.startsWith('/api/')) return;

    const isNavigate = req.mode === 'navigate';
    const matchPromise = isNavigate
        ? caches.match(req, { ignoreSearch: true })
        : caches.match(req);

    // Cache-First for all same-origin static assets, app shell, and lazy chunks
    event.respondWith(
        matchPromise.then(cached => {
            if (cached) return cached;
            return fetch(req).then(res => {
                if (res && res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
                }
                return res;
            }).catch(err => {
                if (isNavigate) {
                    return caches.match('./index.html').then(idx => idx || caches.match('./'));
                }
                throw err;
            });
        })
    );
});
