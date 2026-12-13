import { createRouter, createWebHistory } from 'vue-router'
import { loadUser } from '../auth'
import LoginPage from '../views/LoginPage.vue'
import PricesPage from '../views/PricesPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/prices' },
    { path: '/login', name: 'login', component: LoginPage, meta: { guest: true } },
    { path: '/prices', name: 'prices', component: PricesPage },
  ],
})

router.beforeEach(async (to) => {
  const user = await loadUser()

  if (!user && !to.meta.guest) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (user && to.meta.guest) {
    return { name: 'prices' }
  }
  if (to.meta.managerOnly && user?.role !== 'manager') {
    return { name: 'prices' }
  }
})

export default router