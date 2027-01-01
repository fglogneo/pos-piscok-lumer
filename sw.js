// Berkas ini memungkinkan aplikasi tetap dapat digunakan tanpa koneksi internet,
// sekaligus memastikan versi terbaru selalu diambil lebih dahulu saat terhubung.
const NAMA_CACHE = 'sistem-kasir-adibah-v5';
const DAFTAR_BERKAS = [
  './',
  './index.html',
  './manifest.json',
  './bg.jpg',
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
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', peristiwa => {
  peristiwa.respondWith(
    fetch(peristiwa.request)
      .then(tanggapan => {
        const salinan = tanggapan.clone();
        caches.open(NAMA_CACHE).then(cache => cache.put(peristiwa.request, salinan));
        return tanggapan;
      })
      .catch(() => caches.match(peristiwa.request))
  );
});
