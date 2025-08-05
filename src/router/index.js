import { createRouter, createWebHistory } from 'vue-router'
import DashboardPage from '@/pages/DashboardPage.vue'
import RolesPage from '@/pages/RolesPage.vue'
import ServicesPage from '@/pages/ServicesPage.vue'
import IdentityPage from '@/pages/IdentityPage.vue'
import ForbiddenPage from '@/pages/ForbiddenPage.vue'

import api from '@/axios'

const routes = [
  { path: '/', component: DashboardPage },
  { path: '/roles', component: RolesPage, meta: { requiresAdmin: true } },
  { path: '/services', component: ServicesPage, meta: { requiresAdmin: true } },
  { path: '/identity', component: IdentityPage, meta: { requiresAdmin: true } },
  { path: '/forbidden', component: ForbiddenPage }
]

const router = createRouter({
  history: createWebHistory('/identity-frontend'),
  routes
})


router.beforeEach(async (to, from, next) => {
  if (to.meta.requiresAdmin) {
    try {
      const response = await api.post('/api/get-user-role-service-by-nip')
      const roles = response.data

      // Cek apakah user punya role "is_admin"
      const hasAdminRole = roles.some(r => r.role_types?.kode === 'is_admin')

      if (hasAdminRole) {
        next()
      } else {
        next('/forbidden')
      }

    } catch (error) {
      console.error('Gagal mengambil role:', error)
      next('/forbidden')
    }
  } else {
    next()
  }
})

export default router