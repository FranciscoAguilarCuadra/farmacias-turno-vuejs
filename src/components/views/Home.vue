
<script setup>
import { ref, computed, onMounted } from 'vue'
import BuscadorComuna from '../BuscadorComuna.vue'
import BuscadorFarmacias from '../BuscadorFarmacia.vue'
import FarmaciaCard from '../FarmaciaCard.vue'

const todasFarmacias = ref([])
const comunaBuscada = ref("")
const filtroFarmacias = ref("")
const cargando = ref(false)

// 🔹 Normalizar texto (ignora mayúsculas y acentos)
const normalizar = (texto) =>
  texto
    ?.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

// 🔹 Traer todas las farmacias al cargar la app
const obtenerFarmacias = async () => {
  cargando.value = true

  try {
    const res = await fetch(
      "https://midas.minsal.cl/farmacia_v2/WS/getLocalesTurnos.php"
    )

    const data = await res.json()
    console.log("DATA API:", data)

    todasFarmacias.value = Array.isArray(data) ? data : []

  } catch (error) {
    console.error("ERROR:", error)
    todasFarmacias.value = []
  } finally {
    cargando.value = false
  }
}

// 🔹 Filtrar por comuna
const farmaciasPorComuna = computed(() => {
  if (!comunaBuscada.value) return []

  return todasFarmacias.value.filter(f =>
    normalizar(f.comuna_nombre).includes(
      normalizar(comunaBuscada.value)
    )
  )
})

// 🔹 Filtro interno por nombre farmacia
const farmaciasFiltradas = computed(() => {
  return farmaciasPorComuna.value.filter(f =>
    normalizar(f.local_nombre).includes(
      normalizar(filtroFarmacias.value)
    )
  )
})

// 🔹 Cuando el usuario busca comuna
const buscarComuna = (comuna) => {
  comunaBuscada.value = comuna
}

onMounted(() => {
  obtenerFarmacias()
})
</script>

<template>
  <div class="contenedor-padre">
    <h1 class="titulo">Farmacias de turno</h1>

    <BuscadorComuna @buscarComuna="buscarComuna" />

    <div v-if="cargando">
      <p>Cargando farmacias...</p>
    </div>

    <div v-if="comunaBuscada && farmaciasPorComuna.length === 0 && !cargando">
      <p>No hay farmacias de turno disponibles en esta comuna</p>
    </div>

    <div v-if="farmaciasPorComuna.length > 0">
      <BuscadorFarmacias v-model="filtroFarmacias" />

      <div v-if="farmaciasFiltradas.length === 0">
        <p>No se encontraron farmacias con ese nombre</p>
      </div>

      <div class="farmacias-container">
        <FarmaciaCard
          v-for="f in farmaciasFiltradas"
          :key="f.local_id"
          :nombre="f.local_nombre"
          :direccion="f.local_direccion"
          :telefono="f.local_telefono"
          :horarioIni="f.funcionamiento_hora_apertura"
          :horarioFin="f.funcionamiento_hora_cierre"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.farmacias-container {
  display: grid;
  gap: 25px;
  margin-top: 20px;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}

.contenedor-padre{
  margin: 0px 200px
}
</style>