// Page: network first, saved copy when offline. Hero image: saved copy first.
var C='camp22';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll([new Request('./',{cache:'reload'}),new Request('devotion.html',{cache:'reload'}),new Request('rollcall.html',{cache:'reload'}),new Request('feedback.html',{cache:'reload'}),'hero.jpg'])}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C&&/^camp/.test(x)}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var q=e.request;
var m=/\/(devotion|rollcall|feedback)(\.html)?$/.exec(new URL(q.url).pathname),P=m?m[1]+'.html':'./';
if(q.mode=='navigate'&&q.destination=='document')e.respondWith(fetch(q.url,{cache:'no-cache'}).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put(P,k)})}return r}).catch(function(){return caches.match(P)}));
else if(/\/hero\.jpg$/.test(q.url))e.respondWith(caches.match('hero.jpg').then(function(r){return r||fetch(q)}))});
