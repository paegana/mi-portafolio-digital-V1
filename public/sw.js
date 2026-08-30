// Service worker del portafolio.
// Estrategia: responder desde caché al instante y refrescar en segundo plano.
// El sitio es estático y sus archivos llevan hash en el nombre, así que una
// versión nueva genera URLs nuevas y nunca se sirve contenido rancio.
const CACHE = "portafolio-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((claves) =>
        Promise.all(claves.filter((c) => c !== CACHE).map((c) => caches.delete(c)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Sólo se cachean lecturas del propio sitio.
  if (request.method !== "GET") return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((enCache) => {
      const desdeRed = fetch(request)
        .then((respuesta) => {
          if (respuesta && respuesta.ok) {
            const copia = respuesta.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copia));
          }
          return respuesta;
        })
        .catch(() => {
          // Sin conexión: si no hay nada en caché, al menos sirve el inicio.
          if (request.mode === "navigate") {
            return caches.match(self.registration.scope);
          }
          return undefined;
        });

      return enCache || desdeRed;
    })
  );
});
