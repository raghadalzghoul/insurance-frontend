<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api'
import StatusBadge from '../components/StatusBadge.vue'
const route = useRoute()
const id = route.params.id     // from the URL /policies/5  ->  "5"
const policy = ref(null)
const loading = ref(false)
const refreshing = ref(false)
const error = ref('')
// Turn "building_type" into "Building type".
function nice(key) {
  
const text = key.replaceAll('_', ' ')
  
return text.charAt(0).toUpperCase() + text.slice(1)
}
function messageFor(e) {
  
if (e.response?.status === 403) return 'You are not allowed to open this policy.'
  
if (e.response?.status === 404) return 'This policy does not exist.'
  
return e.response?.data?.message || 'Could not load the policy. Please try again.'
}
async function load() {
  
error.value = ''
  
loading.value = true
  
try {
    
const res = await api.getPolicy(id)
    
policy.value = res.data.data
  
} catch (e) {
    
error.value = messageFor(e)
  
} finally {
    
loading.value = false
  
}
}
// Ask Laravel to read the policy again from Yasmina and save the new data.
async function refresh() {
  
error.value = ''
  
refreshing.value = true
  
try {
    
const res = await api.refreshPolicy(id)
    
policy.value = res.data.data
  
} catch (e) {
    
error.value = messageFor(e)
  
} finally {
    
refreshing.value = false
  
}
}
load()
</script>
<template>
  
<RouterLink to="/policies">← All policies</RouterLink>
  
<p v-if="loading">Loading...</p>
  
<p v-if="error" class="error">
    
{{ error }}
    
<button v-if="!loading && !refreshing" @click="policy ? refresh() : load()">Try again</button>
  
</p>
  
<div v-if="policy" class="box">
    
<div class="head">
      
<h1>Policy #{{ policy.id }}</h1>
      
<button :disabled="refreshing" @click="refresh">
        
{{ refreshing ? 'Refreshing...' : 'Refresh from Yasmina' }}
      
</button>
    
</div>
    
<p>Status: <StatusBadge :status="policy.status" /></p>
    
<p>Insurer: <b>{{ policy.insurance_provider }}</b></p>
    
<p>Price: <b>{{ policy.price }} SAR</b></p>
    
<p>Yasmina id: {{ policy.yasmina_id }}</p>
    
<p>Created: {{ policy.created_at?.slice(0, 10) }}<span v-if="policy.agent"> by {{ policy.agent.name }}</span></p>
    
<p class="links">
      
<a v-if="policy.status !== 'paid' && policy.payment_url" :href="policy.payment_url">Pay now</a>
      
<a v-if="policy.policy_document_url" :href="policy.policy_document_url" target="_blank">Policy document</a>
      
<a v-if="policy.invoice_url" :href="policy.invoice_url" target="_blank">Invoice</a>
      
<span v-if="!policy.policy_document_url && !policy.invoice_url" class="muted">
        
No documents yet. They appear after payment (press Refresh).
      
</span>
    
</p>
    
<!-- The saved customer, building and address data, shown as label: value. -->
    
<section>
      <h2>Customer</h2>
      <dl>
        <template v-for="(value, key) in policy.customer" :key="key">
          <dt>{{ nice(key) }}</dt>
          <dd>{{ value ?? '-' }}</dd>
        </template>
      </dl>
    </section>

    <section>
      <h2>Property</h2>
      <dl>
        <template v-for="(value, key) in policy.property" :key="key">
          <template v-if="key !== 'address'">
            <dt>{{ nice(key) }}</dt>
            <dd>{{ value ?? '-' }}</dd>
          </template>
        </template>
      </dl>
    </section>

    <section v-if="policy.property?.address">
      <h2>Address</h2>
      <dl>
        <template v-for="(value, key) in policy.property.address" :key="key">
          <dt>{{ nice(key) }}</dt>
          <dd>{{ value ?? '-' }}</dd>
        </template>
      </dl>
    </section>
  
</div>
</template>
<style scoped>
.box { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 28px;
  margin-top: 14px; box-shadow: var(--shadow); }
.head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
  padding-bottom: 14px; margin-bottom: 8px; border-bottom: 1px solid var(--border); }
.head h1 { margin: 0; }
.links { display: flex; gap: 18px; flex-wrap: wrap; padding: 12px 14px; background: var(--bg); border-radius: 8px; }
.muted { color: var(--muted); }
h2 { font-size: 1rem; margin: 26px 0 10px; color: var(--primary); }
dl { display: grid; grid-template-columns: 200px 1fr; gap: 0; margin: 0; border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }
dt, dd { padding: 9px 14px; border-bottom: 1px solid var(--border); margin: 0; }
dt { color: var(--muted); background: #f9fafb; font-size: 0.9rem; }
dl > :nth-last-child(-n + 2) { border-bottom: 0; }
@media (max-width: 600px) { .box { padding: 18px; } dl { grid-template-columns: 1fr; } dt { border-bottom: 0; padding-bottom: 2px; } }
</style>
