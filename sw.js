/* 极简 service worker：让页面具备可安装条件，不做离线缓存 */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(event){ event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){
  /* 空实现：所有请求走网络，避免缓存导致内容过期 */
});
