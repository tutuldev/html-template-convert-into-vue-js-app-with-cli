import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/pages/Home.vue'
import AboutView from '../views/pages/About.vue'
import ServicesView from '../views/pages/Services.vue'
import BlogView from '../views/pages/Blog.vue'
import PortfolioView from '../views/pages/Portfolio.vue'
import ContactView from '../views/pages/Contact.vue'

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
      {
    path: '/blog',
    name: 'blog',
    component: BlogView
  },
      {
    path: '/portfolio',
    name: 'portfolio',
    component: PortfolioView
  },
      {
    path: '/contact',
    name: 'contact',
    component: ContactView
  },
 
  
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
