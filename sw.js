// Berkas ini memungkinkan aplikasi tetap dapat digunakan tanpa koneksi internet.
const NAMA_CACHE = 'sistem-kasir-adibah-v3';
const DAFTAR_BERKAS = [
  './',
  './index.html',
  './manifest.json',
  './logo.jpeg',
  './original.jpg',
  './cokelat-lumer.jpeg',
  './tiramisu.jpeg',
  './matcha.jpeg',
  './taro.jpeg',
  './mix.jpeg'
];

self.addEventListener('install', peristiwa => {
  peristiwa.waitUntil(
    caches.open(NAMA_CACHE).then(cache => cache.addAll(DAFTAR_BERKAS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', peristiwa => {
  peristiwa.waitUntil(
    caches.keys().then(daftarNama =>
      Promise.all(
        daftarNama
          .filter(nama => nama !== NAMA_CACHE)
          .map(nama => caches.delete(nama))
      )
    )
  );
});

self.addEventListener('fetch', peristiwa => {
  peristiwa.respondWith(
    caches.match(peristiwa.request).then(hasil => hasil || fetch(peristiwa.request))
  );
});
