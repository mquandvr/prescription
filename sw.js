/* =====================================================
   sw.js – Lightweight App-Shell Service Worker
   Eliminates repeat cold-start network latency on iOS PWA / Web.
   Never caches external clinical API calls (NIH RxNorm / openFDA).
   ===================================================== */
'use strict';

const CACHE_NAME = 'toathuoc-shell-v1';
const APP_SHELL = [
    './',
    './index.html',
    './config.js',
    './index.min.css',
    './bundle.min.js',
    './assets/logo.svg',
    './assets/apple-touch-icon.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_SHELL))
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

    // Cache-first for immutable-like fonts and static assets
    if (url.pathname.includes('/assets/')) {
        event.respondWith(
            caches.match(req).then(cached => cached || fetch(req).then(res => {
                if (res && res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
                }
                return res;
            }))
        );
        return;
    }

    // Stale-while-revalidate for app shell & lazy chunks
    event.respondWith(
        caches.match(req).then(cached => {
            const networkFetch = fetch(req).then(res => {
                if (res && res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then(c => c.put(req, copy)).catch(() => {});
                }
                return res;
            }).catch(() => cached);
            return cached || networkFetch;
        })
    );
});
