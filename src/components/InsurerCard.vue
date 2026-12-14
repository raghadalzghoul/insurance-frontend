<script setup>
defineProps({
  
insurer: { type: Object, required: true },
})
const emit = defineEmits(['select'])
function label(benefit) {
  
return benefit.replaceAll('_', ' ')
}
</script>
<template>
  
<div class="card">
    
<img v-if="insurer.logo" :src="insurer.logo" :alt="insurer.name" class="logo" />
    
<h3>{{ insurer.name }}</h3>
    
<p class="price">{{ insurer.price }} SAR</p>
    
<p class="deductible">
      
Deductible: {{ insurer.deductible_percentage }}% (min {{ insurer.minimum_deductible }} SAR)
    
</p>
    
<ul>
      
<li v-for="benefit in insurer.benefits" :key="benefit">{{ label(benefit) }}</li>
    
</ul>
    
<button @click="emit('select', insurer)">Choose</button>
  
</div>
</template>
<style scoped>
.card { background: #fff; border: 1px solid #ddd; border-radius: 10px; padding: 16px; display: flex; flex-direction: column; }
.logo { height: 48px; object-fit: contain; align-self: flex-start; }
.price { font-size: 1.5rem; font-weight: 700; color: #0a7; margin: 4px 0; }
.deductible { color: #555; font-size: 0.9rem; }
ul { padding-left: 18px; flex: 1; text-transform: capitalize; }
</style>
