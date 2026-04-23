import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Portal from '../views/Portal.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/portal', component: Portal }
]

export default createRouter({
  history: createWebHistory(),
  routes
})