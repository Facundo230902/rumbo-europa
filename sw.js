// Service worker mínimo: permite instalar la app en el celular. Siempre busca la versión nueva.
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => self.clients.claim());
self.addEventListener("fetch", () => {});
