<script setup>
import { t, lang } from '../i18n'
defineProps({
  
insurer: { type: Object, required: true },
})
const emit = defineEmits(['select'])
const benefitsAr = {
  fires: 'الحريق',
  explosion: 'الانفجار',
  storms: 'العواصف',
  floods: 'الفيضانات',
  maintenance: 'الصيانة',
  emergency_repairs: 'الإصلاحات الطارئة',
  theft: 'السرقة',
  earthquakes: 'الزلازل',
  liability: 'المسؤولية تجاه الغير',
  srcc_protection: 'الحماية من الشغب والإضرابات',
  business_interruption: 'توقف الأعمال',
}

function label(benefit) {
  if (lang.value === 'ar' && benefitsAr[benefit]) return benefitsAr[benefit]
  return benefit.replaceAll('_', ' ')
}

function insurerName(insurer) {
  return lang.value === 'ar' && insurer.name_ar ? insurer.name_ar : insurer.name
}
</script>
<template>
  
<div class="card">
    
<img v-if="insurer.logo" :src="insurer.logo" :alt="insurer.name" class="logo" />
    
<h3>{{ insurerName(insurer) }}</h3>
    
<p class="price">{{ insurer.price }} {{ t('SAR') }}</p>
    
<p class="deductible">
      
{{ t('Deductible') }}: {{ insurer.deductible_percentage }}% ({{ t('min') }} {{ insurer.minimum_deductible }} {{ t('SAR') }})
    
</p>
    
<ul>
      
<li v-for="benefit in insurer.benefits" :key="benefit">{{ label(benefit) }}</li>
    
</ul>
    
<button @click="emit('select', insurer)">{{ t('Choose') }}</button>
  
</div>
</template>
<style scoped>
.card { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px;
  display: flex; flex-direction: column; box-shadow: var(--shadow); transition: transform 0.15s, box-shadow 0.15s; }
.card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(16, 24, 40, 0.1); }
.logo { height: 44px; max-width: 140px; object-fit: contain; align-self: flex-start; margin-bottom: 10px; }
h3 { margin: 0 0 4px; font-size: 1.1rem; }
.price { font-size: 1.7rem; font-weight: 800; color: var(--primary); margin: 4px 0 2px; }
.deductible { color: var(--muted); font-size: 0.85rem; margin: 0 0 12px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
ul { list-style: none; padding: 0; margin: 0 0 16px; flex: 1; text-transform: capitalize; font-size: 0.9rem; }
li { padding-block: 3px; padding-inline: 22px 0; position: relative; }
li::before { content: '✓'; position: absolute; inset-inline-start: 0; color: var(--primary); font-weight: 700; }
button { width: 100%; padding: 10px; }
</style>
