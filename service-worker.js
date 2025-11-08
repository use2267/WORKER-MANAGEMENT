const CACHE_NAME = 'al-jannat-factory-cache-v2'; // Bumped version to trigger update
const urlsToCache = [
    '/',
    '/index.html',
    '/manifest.json',
    '/index.tsx',
    '/metadata.json',
    '/types.ts',
    '/constants.ts',
    '/services/calculationService.ts',
    '/services/reportService.ts',
    '/hooks/useLocalStorage.ts',
    '/hooks/useWorkers.ts',
    '/components/ui/Icons.tsx',
    '/components/ui/Button.tsx',
    '/components/ui/Modal.tsx',
    '/components/ConfirmationModal.tsx',
    '/components/WorkerForm.tsx',
    '/components/WorkerPortal.tsx',
    '/components/AttendanceMarker.tsx',
    '/components/WorkerRow.tsx',
    '/components/Dashboard.tsx',
    '/components/Settings.tsx',
    '/components/MainLayout.tsx',
    '/components/WorkersView.tsx',
    '/App.tsx',
    '/components/ReportsView.tsx',
    '/components/AttendanceEditModal.tsx',
    '/components/PartiesView.tsx',
    '/components/PartyDetailView.tsx',
    '/components/SplashScreen.tsx',
    '/services/securityService.ts',
    '/components/LockScreen.tsx',
    '/components/PinVerificationModal.tsx',
    '/components/FaceEnrollmentModal.tsx',
    '/components/ui/Sheet.tsx',
    '/components/AttendanceSheet.tsx',
    '/assets/icon.svg',
    '/services/notificationService.ts'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Service Worker: Caching app shell');
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Service Worker: Clearing old cache', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  
  // Use a cache-first strategy
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      // Return the cached response if it exists
      if (cachedResponse) {
        return cachedResponse;
      }

      // If not in cache, fetch from the network
      return fetch(event.request).then((networkResponse) => {
        // Clone the response because it's a stream and can only be consumed once
        const responseToCache = networkResponse.clone();
        
        caches.open(CACHE_NAME).then((cache) => {
            // Cache the new response for future use
            cache.put(event.request, responseToCache);
        });

        return networkResponse;
      }).catch(error => {
          console.error('Fetch failed; returning offline page instead.', error);
          // Optionally, return a fallback offline page if the network fails and the item is not in the cache.
      });
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // If a window for the app is already open, focus it.
      for (const client of clientList) {
        if (client.url === self.location.origin + '/index.html' && 'focus' in client) {
          return client.focus();
        }
      }
      // Otherwise, open a new window.
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});