// Destaque SuperVille — service worker
// Só permite instalar no celular. Não guarda cache: o sistema sempre carrega a versão mais nova.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
