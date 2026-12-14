<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../api'
import { t } from '../i18n'
import { user } from '../auth'
import StatusBadge from '../components/StatusBadge.vue'
const route = useRoute()
const router = useRouter()
// 1. The filters start from the URL, so F5 keeps the same page and filters.
const search = ref(route.query.search || '')
const status = ref(route.query.status || '')
const agentId = ref(route.query.agent_id || '')
const page = ref(Number(route.query.page) || 1)
const policies = ref([])
const meta = ref(null)        // Laravel pagination info: current_page, last_page, total
const agents = ref([])        // only for the manager's "agent" filter
const loading = ref(false)
const error = ref('')
const isManager = () => user.value?.role === 'manager'
async function load() {
  
error.value = ''
  
loading.value = true
  
// Only send filters that have a value.
  
const params = { page: page.value }
  
if (search.value) params.search = search.value
  
if (status.value) params.status = status.value
  
if (agentId.value && isManager()) params.agent_id = agentId.value
  
// Put the filters in the URL too (replace = don't add a new history entry).
  
router.replace({ query: params })
  
try {
    
const res = await api.listPolicies(params)
    
policies.value = res.data.data
    
meta.value = res.data.meta
  
} catch (e) {
    
error.value = e.response?.data?.message || t('Could not load policies. Please try again.')
  
} finally {
    
loading.value = false
  
}
}
// The manager gets the agent names from the report endpoint.
async function loadAgents() {
  
if (!isManager()) return
  
try {
    
const res = await api.getReport()
    
agents.value = res.data.data
  
} catch {
    
agents.value = []  // the filter just stays empty; the list still works
  
}
}
// When a filter changes, go back to page 1 and load again.
function applyFilters() {
  
page.value = 1
  
load()
}
// Status and agent are <select>s: reload as soon as they change.
watch([status, agentId], applyFilters)
function goTo(p) {
  
page.value = p
  
load()
}
load()
loadAgents()
</script>
<template>
  
<h1>{{ t('Policies') }}</h1>
  
<form class="filters" @submit.prevent="applyFilters">
    
<input v-model="search" :placeholder="t('Customer name or ID number')" />
    
<select v-model="status">
      
<option value="">{{ t('All statuses') }}</option>
      
<option value="awaiting_payment">{{ t('Awaiting payment') }}</option>
      
<option value="paid">{{ t('Paid') }}</option>
    
</select>
    
<select v-if="isManager()" v-model="agentId">
      
<option value="">{{ t('All agents') }}</option>
      
<option v-for="a in agents" :key="a.agent_id" :value="a.agent_id">{{ a.agent_name }}</option>
    
</select>
    
<button :disabled="loading">{{ t('Search') }}</button>
  
</form>
  
<p v-if="error" class="error">
    
{{ error }} <button @click="load">{{ t('Try again') }}</button>
  
</p>
  
<p v-else-if="loading">{{ t('Loading...') }}</p>
  
<p v-else-if="policies.length === 0">{{ t('No policies found.') }}</p>
  
<div v-else class="table-wrap">
    
<table>
      
<thead>
        
<tr>
          
<th>{{ t('Date') }}</th>
          
<th>{{ t('Customer') }}</th>
          
<th>{{ t('ID number') }}</th>
          
<th>{{ t('Insurer') }}</th>
          
<th>{{ t('Price') }}</th>
          
<th>{{ t('Status') }}</th>
          
<th v-if="isManager()">{{ t('Agent') }}</th>
          
<th></th>
        
</tr>
      
</thead>
      
<tbody>
        
<tr v-for="p in policies" :key="p.id">
          
<td>{{ p.created_at?.slice(0, 10) }}</td>
          
<td>{{ p.customer?.name }}</td>
          
<td>{{ p.customer?.national_id }}</td>
          
<td>{{ p.insurance_provider }}</td>
          
<td>{{ p.price }} {{ t('SAR') }}</td>
          
<td><StatusBadge :status="p.status" /></td>
          
<td v-if="isManager()">{{ p.agent?.name }}</td>
          
<td><RouterLink :to="`/policies/${p.id}`">{{ t('Open') }}</RouterLink></td>
        
</tr>
      
</tbody>
    
</table>
  
</div>
  
<div v-if="meta && meta.last_page > 1" class="pager">
    
<button :disabled="loading || meta.current_page <= 1" @click="goTo(meta.current_page - 1)">{{ t('Previous') }}</button>
    
<span>{{ t('Page') }} {{ meta.current_page }} {{ t('of') }} {{ meta.last_page }} ({{ meta.total }})</span>
    
<button :disabled="loading || meta.current_page >= meta.last_page" @click="goTo(meta.current_page + 1)">{{ t('Next') }}</button>
  
</div>
</template>
<style scoped>
.filters { display: grid; grid-template-columns: 2fr 1fr 1fr auto; gap: 12px; margin-bottom: 18px; background: var(--card);
  padding: 16px; border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
.table-wrap { overflow-x: auto; background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
  box-shadow: var(--shadow); }
td, th { white-space: nowrap; }
.pager { display: flex; gap: 12px; align-items: center; justify-content: center; margin-top: 18px; color: var(--muted);
  font-size: 0.9rem; flex-wrap: wrap; }
.pager button { background: var(--card); color: var(--text); border: 1px solid var(--border); }
.pager button:hover:not(:disabled) { background: var(--bg); }
@media (max-width: 760px) { .filters { grid-template-columns: 1fr; } }
</style>