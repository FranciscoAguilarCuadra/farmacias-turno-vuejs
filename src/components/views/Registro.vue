<script setup>
import { ref } from 'vue'

const email = ref("")
const password = ref("")

const login = () => {
  console.log("Email:", email.value)
  console.log("Password:", password.value)

  
}
</script>

<template>
  <div class="login-container">
    <h1>Crea tu cuenta</h1>

    <form @submit.prevent="login">
      <input
        type="email"
        placeholder="Correo electrónico"
        v-model="email"
        required
      />

      <input
        type="password"
        placeholder="Contraseña"
        v-model="password"
        required
      />

      <input
        type="password"
        placeholder="Confirmar"
        v-model="password"
        required
      />
        <span>¿Ya tienes cuenta?, Inicia sesión</span>
      <button type="submit">Registrar</button>
    </form>
  </div>
</template>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 60px auto;
  padding: 30px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.1);
}

form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

input {
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #a5d6a7;
}

button {
  background: #4caf50;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
}
</style>