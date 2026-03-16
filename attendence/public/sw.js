self.addEventListener('install', (e) => {
  console.log('V-TRACK Service Worker Installed');
});

self.addEventListener('fetch', (e) => {
  // Keeps the app responsive
  e.respondWith(fetch(e.request));
});