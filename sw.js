/* Service Worker demo Moelyana Music Editing: aset aplikasi disimpan untuk offline. Panggilan Apps Script & Supabase TIDAK pernah di-cache. */
const VERSI = 'mmedemo-1.3.0-875b2d97';
const ASET = ["./","./LISENSI-PIHAK-KETIGA.txt","./audio/cues-en.json","./audio/cues-id.json","./css/app.css","./css/demo.css","./fonts/barlow-condensed-latin-500-normal.woff2","./fonts/barlow-condensed-latin-600-normal.woff2","./fonts/barlow-condensed-latin-700-normal.woff2","./fonts/barlow-latin-400-normal.woff2","./fonts/barlow-latin-500-normal.woff2","./fonts/barlow-latin-600-normal.woff2","./fonts/barlow-latin-700-normal.woff2","./img/apple-touch-icon.png","./img/favicon.png","./img/icon-192.png","./img/icon-512.png","./img/icon-maskable-512.png","./img/rm-digital-studio.png","./index.html","./js/ai-setup.js","./js/ana-worker.js","./js/ana.js","./js/app.js","./js/chart.js","./js/chord-worker.js","./js/config.js","./js/demo.js","./js/limiter-worklet.js","./js/pisah.js","./js/vendor/signalsmith-stretch.js","./manifest.webmanifest","./pisah.html"];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(ASET.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mmedemo-') && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'lewati') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin || u.pathname.includes('/audio/demo/')) return;          // script.google.com, *.supabase.co: langsung ke jaringan
  const utama = r.mode === 'navigate' && !/\.html$/.test(u.pathname) || /\/index\.html$/.test(u.pathname);   // pisah.html dsb. disimpan dengan namanya sendiri
  const simpan = res => { if (res && res.ok && res.type === 'basic') { const c = res.clone(); caches.open(VERSI).then(x => x.put(utama ? './index.html' : r, c)); } return res; };
  if (r.mode === 'navigate' || /\/js\/config\.js$/.test(u.pathname)) {       // halaman & konfigurasi: jaringan dulu, cadangan offline
    e.respondWith(fetch(r).then(simpan).catch(() => caches.match(utama ? './index.html' : r, { ignoreSearch: true })));
    return;
  }
  // aset lain: tampil dari cache seketika, diperbarui di latar (berlaku di pembukaan berikutnya)
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => { const net = fetch(r).then(simpan).catch(() => hit); return hit || net; }));
});
