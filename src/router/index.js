import DashboardLayout from '@/layouts/DashboardLayout.vue'
import Home from '@/views/dashboard/Home.vue'
import Product from '@/views/dashboard/Product.vue'
import Users from '@/views/dashboard/Users.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: { name: 'dashboard' }
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardLayout,
    children: [
      {
        path: 'home',
        name: 'dashboard-home',
        component: Home
      },
      {
        path: 'users',
        name: 'dashboard-users',
        component: Users
      },
      {
        path: 'products',
        name: 'dashboard-products',
        component: Product
      }
    ]
  }
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
