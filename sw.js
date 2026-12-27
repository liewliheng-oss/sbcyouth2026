// Page: network first, saved copy when offline. Hero image: saved copy first.
var C='camp4';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll([new Request('./',{cache:'reload'}),'hero.jpg'])}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C&&/^camp/.test(x)}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var q=e.request;
if(q.mode=='navigate'&&q.destination=='document')e.respondWith(fetch(q.url,{cache:'no-cache'}).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put('./',k)})}return r}).catch(function(){return caches.match('./')}));
else if(/\/hero\.jpg$/.test(q.url))e.respondWith(caches.match('hero.jpg').then(function(r){return r||fetch(q)}))});
