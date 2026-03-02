<script setup>
import Header from './components/Header.vue'
import Home from './components/views/Home.vue'   
</script>

<template>
  <!-- the header currently contains plain anchors (<a href="#">)
       which do not perform routing. If you expect navigation to
       "Inicio", "Login", "Registro" you need to add vue-router
       and replace these with <router-link> and render with
       <router-view> instead of importing <Home> directly. -->
  <Header></Header>
  <main>
    <router-view />
    
    
  </main>
</template>
<style>
:root {
  --verde-principal: #2e7d32;
  --verde-medio: #4caf50;
  --verde-suave: #a5d6a7;
  --fondo-claro: #f1f8f4;
  --texto-oscuro: #1e293b;
}

body {
  margin: 0;
  font-family: 'Segoe UI', sans-serif;
  background-color: var(--fondo-claro);
  color: var(--texto-oscuro);
}

h1 {
  color: var(--verde-principal);
}
</style>