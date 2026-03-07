<script setup>
import { ref } from 'vue'

const emit = defineEmits(['buscarComuna'])
const texto = ref("")

const buscar = () => {
  if (texto.value.trim() !== "") {
    emit("buscarComuna", texto.value.trim())
  }
}
</script>

<template>
  <div class="buscador">
    <input
      type="text"
      placeholder="Buscar por comuna"
      v-model="texto"
      @keyup.enter="buscar"
    />
    <button @click="buscar">Buscar</button>
  </div>
</template>

<style scoped>
.buscador {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  width: 350px;
}

input {
  padding: 10px;
  border: 1px solid var(--verde-suave);
  border-radius: 8px;
  flex: 1;
}

button {
  background-color: var(--verde-medio);
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background-color: var(--verde-principal);
}
</style>