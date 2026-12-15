/* KidiKode — service worker pengganti. Aplikasi sudah pindah ke https://app.kidikode.com.
 * Pekerja lama di kidikode.com menyimpan aplikasi di cache; pekerja ini menghapusnya lalu memuat ulang halaman. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (k) { return Promise.all(k.map(function (n) { return caches.delete(n); })); })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (daftar) { daftar.forEach(function (c) { c.navigate(c.url); }); })
  );
});
