// Network first, so edits show up; falls back to the saved copy when offline.
self.addEventListener('install',function(e){e.waitUntil(caches.open('camp').then(function(c){return c.add('./')}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){if(e.request.mode!='navigate')return;
e.respondWith(fetch(e.request).then(function(r){if(r.ok){var k=r.clone();caches.open('camp').then(function(c){c.put('./',k)})}return r}).catch(function(){return caches.match('./')}))});
