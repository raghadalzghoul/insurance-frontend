<script setup>
import { t } from '../i18n'
// A small coloured label for a policy status. We will use it again in the policies list.
const props = defineProps({
  
status: { type: String, default: '' },
})
const labels = {
  
paid: 'Paid',
  
awaiting_payment: 'Awaiting payment',
}
</script>
<template>
  
<span class="badge" :class="props.status">{{ t(labels[props.status] || props.status) }}</span>
</template>
<style scoped>
.badge { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px; font-size: 0.8rem;
  font-weight: 600; background: #f3f4f6; color: #374151; white-space: nowrap; }
.badge::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.paid { background: #dcfce7; color: #166534; }
.awaiting_payment { background: #fef3c7; color: #92400e; }
</style>
