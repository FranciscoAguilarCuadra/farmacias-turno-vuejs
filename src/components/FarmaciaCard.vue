<script setup>
const { nombre, direccion, telefono, horarioIni, horarioFin } = defineProps({
  nombre: String,
  direccion: String,
  telefono: String,
  horarioIni: String,
  horarioFin: String,
  nombreComuna: String
})
</script>

<template>
  <div class="card">
    <p><strong>{{ nombre }}</strong></p>
    <p><strong>Horario:</strong> {{ horarioIni }} - {{ horarioFin }}</p>
    <p><strong>Dirección:</strong> {{ direccion }}</p>
    <p><strong>Teléfono:</strong> {{ telefono }}</p>
    <p><strong>Comuna:</strong> {{ nombreComuna }}</p>
  </div>
</template>

<style scoped>
.card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  border-left: 6px solid var(--verde-medio);
  transition: 0.3s;
  width: 350px;
}

.card:hover {
  transform: translateY(-4px);
}

h3 {
  margin-top: 0;
  color: var(--verde-principal);
}
</style>