/* Maintenance : vide les caches hors ligne et se désinstalle, pour que chacun voie la page de maintenance.
   Les projets enregistrés (stockage local du navigateur) ne sont pas touchés. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'}))try{c.navigate(c.url)}catch(err){}
})()));
