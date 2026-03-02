<script setup>
const props = defineProps({
  modelValue: String
})

const obtenerFarmacias = async (comuna) => {
  cargando.value = true
  farmacias.value = []

  try {
    const res = await fetch(
      `https://midas.minsal.cl/farmacia_v2/WS/getLocalesTurnos.php?comuna=${encodeURIComponent(comuna)}`
    )

    const data = await res.json()

    console.log("DATA:", data)

    farmacias.value = Array.isArray(data) ? data : []

  } catch (error) {
    console.error("ERROR:", error)
    farmacias.value = []
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <div class="buscador">
    <input
      type="text"
      placeholder="Filtrar farmacias por nombre"
      :value="props.modelValue"
      @input="emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<style scoped>
input {
  padding: 10px;
  border: 1px solid var(--verde-suave);
  border-radius: 8px;
  width: 100%;
  max-width: 400px;
  margin: 20px 0;
}
</style>