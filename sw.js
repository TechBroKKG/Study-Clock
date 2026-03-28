self.addEventListener('install', e => {
    e.waitUntil(
      caches.open('study-clock').then(cache => {
        return cache.addAll(['./']);
      })
    );
  });