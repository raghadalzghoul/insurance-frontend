import { createRouter, createWebHistory } from 'vue-router'
import { loadUser } from '../auth'
import LoginPage from '../views/LoginPage.vue'
import PricesPage from '../views/PricesPage.vue'
import IssuePolicyPage from '../views/IssuePolicyPage.vue'
import PaymentResultPage from '../views/PaymentResultPage.vue'
import PoliciesPage from '../views/PoliciesPage.vue'            // NEW (step 6)
import PolicyDetailPage from '../views/PolicyDetailPage.vue'    // NEW (step 7)
import ReportPage from '../views/ReportPage.vue'                // NEW (step 8)
const router = createRouter({
  
history: createWebHistory(),         //normal links without the #
  
routes: [
    
{ path: '/', redirect: '/prices' },
    
{ path: '/login', name: 'login', component: LoginPage, meta: { guest: true } },
    
{ path: '/prices', name: 'prices', component: PricesPage },
    
{ path: '/policies', name: 'policies', component: PoliciesPage },                                    // NEW (step 6)
    
{ path: '/policies/new', name: 'policy-new', component: IssuePolicyPage },
    
{ path: '/policies/:id', name: 'policy', component: PolicyDetailPage },                              // NEW (step 7)
    
{ path: '/payment-result', name: 'payment-result', component: PaymentResultPage },
    
{ path: '/reports/agents', name: 'report', component: ReportPage, meta: { managerOnly: true } },     // NEW (step 8)
    
{ path: '/:pathMatch(.*)*', redirect: '/prices' },                                                   // NEW: unknown URL -> prices
  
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
