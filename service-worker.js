var cacheName = 'petstore-v1';

var cacheFiles = [
    'petstore.html',
    'products.js',
    'petstore.webmanifest',
    'images/catFood.jpg',
    'images/product.png'
];


self.addEventListener('install', function(e) {
    console.log('[Service Worker] Install');
    e.waitUntil(
        caches.open(cacheName).then(function(cache) {
            console.log('[Service Worker] Caching all the files');
            return cache.addAll(cacheFiles);
        })
    );
});


self.addEventListener('fetch', function(event) {
    event.respondWith(
        caches.match(event.request).then(function(response) {
            // Download the file if it is not in the cache
            return response || fetch(event.request).then(function(response) {
                // Add the new file to the cache
                return caches.open(cacheName).then(function(cache) {
                    cache.put(event.request, response.clone());
                    return response;
                });
            });
        })
    );
})