/* BobrMessenger service worker: system notifications + Web Push when the browser is closed */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

self.addEventListener('push',e=>{
  let d={};
  try{d=e.data?e.data.json():{}}catch(x){}
  e.waitUntil((async()=>{
    // if the app is open and visible, it already shows the message itself
    const wins=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    if(wins.some(w=>w.visibilityState==='visible'))return;
    await self.registration.showNotification(d.title||'BobrMessenger',{
      body:d.body||'Новое сообщение',
      tag:d.tag||'bobr-push',renotify:true,
      icon:'icon-192.png',badge:'icon-192.png',
      vibrate:[90,50,90],data:{id:d.ch||undefined}
    });
  })());
});

self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const id=e.notification.data&&e.notification.data.id;
  e.waitUntil((async()=>{
    const wins=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const w=wins.find(x=>'focus' in x);
    if(w){await w.focus();if(id)w.postMessage({open:id});return}
    await self.clients.openWindow('./');
  })());
});
