<script setup>
import { ref } from 'vue'
import api from '../api'
import { t } from '../i18n'
const rows = ref([])
const loading = ref(false)
const error = ref('')
async function load() {
  
error.value = ''
  
loading.value = true
  
try {
    
const res = await api.getReport()
    
rows.value = res.data.data
  
} catch (e) {
    
error.value = e.response?.data?.message || t('Could not load the report. Please try again.')
  
} finally {
    
loading.value = false
  
}
}
load()
</script>
<template>
  
<h1>{{ t('Agency report') }}</h1>
  
<p v-if="loading">{{ t('Loading...') }}</p>
  
<p v-else-if="error" class="error">
    
{{ error }} <button @click="load">{{ t('Try again') }}</button>
  
</p>
  
<div v-else class="table-wrap">
    
<table>
      
<thead>
        
<tr>
          
<th>{{ t('Agent') }}</th>
          
<th>{{ t('Policies') }}</th>
          
<th>{{ t('Paid') }}</th>
          
<th>{{ t('Total paid (SAR)') }}</th>
        
</tr>
      
</thead>
      
<tbody>
        
<tr v-for="r in rows" :key="r.agent_id">
          
<td>{{ r.agent_name }}</td>
          
<td>{{ r.policies_count }}</td>
          
<td>{{ r.paid_policies_count }}</td>
          
<td>{{ r.paid_total }}</td>
        
</tr>
      
</tbody>
    
</table>
  
</div>
</template>
<style scoped>
.table-wrap { overflow-x: auto; background: var(--card); border: 1px solid var(--border); border-radius: var(--radius);
  box-shadow: var(--shadow); }
td:not(:first-child), th:not(:first-child) { text-align: end; }
td:first-child { font-weight: 600; }
</style>