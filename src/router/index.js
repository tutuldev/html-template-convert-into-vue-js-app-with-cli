import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/pages/Home.vue'
import AboutView from '../views/pages/About.vue'
import ServicesView from '../views/pages/Services.vue'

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
      {
    path: '/services',
    name: 'services',
    component: ServicesView
  },
 
  
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
