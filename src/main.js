import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

createApp(App).use(router).mount("#app");

// Registra el service worker que permite instalar el sitio y usarlo sin conexión.
// Sólo en producción: en desarrollo estorbaría al recargar.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`, {
        scope: import.meta.env.BASE_URL,
      })
      .catch((error) => {
        console.error("No se pudo registrar el service worker:", error);
      });
  });
}
