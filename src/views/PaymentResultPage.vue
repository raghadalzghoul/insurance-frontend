<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api'
import StatusBadge from '../components/StatusBadge.vue'
const route = useRoute()
// Yasmina sends the customer back to: /payment-result?yasmina_policy_id=123
const yasminaId = route.query.yasmina_policy_id
const policy = ref(null)
const loading = ref(false)
const error = ref('')
async function load() {
  
error.value = ''
  
if (!yasminaId) {
    
error.value = 'No policy id in the link.'
    
return
  
}
  
loading.value = true
  
try {
    
// 1. Find our own policy row using the Yasmina id.
    
const list = await api.listPolicies({ yasmina_policy_id: yasminaId })
    
const found = list.data.data[0]
    
if (!found) {
      
error.value = 'We could not find this policy.'
      
return
    
}
    
// 2. Ask Laravel to read it again from Yasmina, so we see the newest status.
    
const res = await api.refreshPolicy(found.id)
    
policy.value = res.data.data
  
} catch (e) {
    
error.value = e.response?.data?.message || 'Could not load the policy. Please try again.'
  
} finally {
    
loading.value = false
  
}
}
// Run load() once when the page opens (like useEffect(() => { load() }, []) in React).
onMounted(load)
</script>
<template>
  
<div class="box">
    
<h1>Payment result</h1>
    
<p v-if="loading">Checking the payment...</p>
    
<div v-else-if="error">
      
<p class="error">{{ error }}</p>
      
<button v-if="yasminaId" @click="load">Try again</button>
    
</div>
    
<div v-else-if="policy">
      
<p v-if="policy.status === 'paid'" class="big ok">✅ Payment received. The policy is active.</p>
      
<p v-else class="big wait">⏳ The payment is not confirmed yet. Wait a few seconds and check again.</p>
      
<p>Status: <StatusBadge :status="policy.status" /></p>
      
<p>Price: <b>{{ policy.price }} SAR</b></p>
      
<p v-if="policy.policy_document_url || policy.invoice_url" class="links">
        
<a v-if="policy.policy_document_url" :href="policy.policy_document_url" target="_blank">Policy document</a>
        
<a v-if="policy.invoice_url" :href="policy.invoice_url" target="_blank">Invoice</a>
      
</p>
      
<p v-else-if="policy.status === 'paid'" class="muted">
        
The documents usually arrive in about 20 seconds. Press "Check again".
      
</p>
      
<div class="actions">
        
<button :disabled="loading" @click="load">Check again</button>
        
<RouterLink to="/prices">New quote</RouterLink>
      
</div>
    
</div>
  
</div>
</template>
<style scoped>
.box { background: #fff; border: 1px solid #ddd; border-radius: 10px; padding: 20px; max-width: 560px; }
.big { font-size: 1.15rem; font-weight: 600; }
.ok { color: #07603f; }
.wait { color: #8a5a00; }
.muted { color: #555; }
.links { display: flex; gap: 16px; }
.actions { display: flex; gap: 16px; align-items: center; margin-top: 16px; }
</style>
