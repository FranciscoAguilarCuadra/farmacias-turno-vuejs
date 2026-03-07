<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')

// 👇 Usuario de prueba
const usuarioDemo = {
  email: 'admin@test.com',
  password: '123456'
}

const login = () => {
  if (
    email.value === usuarioDemo.email &&
    password.value === usuarioDemo.password
  ) {
    localStorage.setItem('auth', 'true')
    router.push('/')
  } else {
    error.value = 'Credenciales incorrectas'
  }
}
</script>

<template>
  <div class="login-container">
    <h1>Iniciar Sesión</h1>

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
<span>¿No tienes cuenta?, ¡Registrate aquí!</span>
      <button type="submit">Ingresar</button>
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