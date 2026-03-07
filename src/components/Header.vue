<template>
  <header class="header">
    <nav>
      <div class="logo">FarmaciasTurno</div>
      <div>
        <router-link to="/">Inicio</router-link>
        <router-link to="/login">Login</router-link>
        <router-link to="/registro">Registro</router-link>
      </div>
    </nav>
    
  </header>
</template>

<style scoped>
.header {
  background: var(--verde-principal);
  padding: 15px 30px;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

nav a {
  color: white;
  text-decoration: none;
  font-weight: 600;
  margin-left: 20px;
  transition: 0.3s;
}

nav a:hover {
  opacity: 0.8;
}
.logo{
  font-weight: bold;
}
</style>