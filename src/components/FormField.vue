<script setup>
import { t } from '../i18n'

defineProps({
  
label: { type: String, required: true },
  
error: { type: String, default: '' },
})
</script>
<template>
  
<label class="field" :class="{ 'has-error': error }">
    
<span class="field-label">{{ t(label) }}</span>
    
<slot />
    
<small v-if="error" class="error">{{ error }}</small>
  
</label>
</template>
<style scoped>
.field { display: flex; flex-direction: column; gap: 6px; }
.field-label { font-weight: 600; font-size: 0.85rem; color: var(--text); }
.has-error :deep(input), .has-error :deep(select) { border-color: var(--danger); background: var(--danger-soft); }
small.error { font-size: 0.8rem; }
</style>
