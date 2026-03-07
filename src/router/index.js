import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/views/Home.vue'
import Login from '../components/views/Login.vue'
import Registro from '../components/views/Registro.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/registro', component: Registro }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router