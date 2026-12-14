<script setup>

defineProps({
  
label: { type: String, required: true },
  
error: { type: String, default: '' },
})
</script>
<template>
  
<label class="field" :class="{ 'has-error': error }">
    
<span class="field-label">{{ label }}</span>
    
<slot />
    
<small v-if="error" class="error">{{ error }}</small>
  
</label>
</template>
<style scoped>
.field { display: flex; flex-direction: column; gap: 4px; }
.field-label { font-weight: 600; font-size: 0.9rem; }
.has-error :deep(input), .has-error :deep(select) { border-color: #c00; }
small.error { font-size: 0.85rem; }
</style>
