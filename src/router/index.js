import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/pages/Home.vue'
import AboutView from '../views/pages/About.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
    {
    path: '/about',
    name: 'about',
    component: AboutView
  },
 
  
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
