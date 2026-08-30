<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: "App",
};
</script>

<style>
body {
  margin: 0;
  padding: 0;
  font-family: "Poppins", sans-serif;
  /* `fixed` se omite a propósito: iOS Safari no lo soporta bien y provoca saltos al desplazar */
  background: #0b1622 url("./assets/fondo.webp") no-repeat center center;
  background-size: cover;
  background-attachment: scroll;
  color: white;
}
</style>
