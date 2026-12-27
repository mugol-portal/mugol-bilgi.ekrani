// İnternet varken yeni sürümü alır, yokken kayıtlı olanı açar
var AD='mugol-2';
self.addEventListener('install',function(e){e.waitUntil(caches.open(AD).then(function(c){return c.addAll(['./index.html','./manifest.json','./logo.png','./icon-192.png','./apple-touch-icon.png'])}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith(fetch(e.request).then(function(c){
    if(c.ok){var k=c.clone();caches.open(AD).then(function(o){o.put(e.request,k)})}
    return c;
  }).catch(function(){
    return caches.match(e.request).then(function(c){return c||(e.request.mode==='navigate'?caches.match('./index.html'):Response.error())});
  }));
});
