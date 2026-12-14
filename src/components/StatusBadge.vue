<script setup>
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
  
<span class="badge" :class="props.status">{{ labels[props.status] || props.status }}</span>
</template>
<style scoped>
.badge { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 0.85rem; font-weight: 600;
  
background: #eee; color: #444; }
.paid { background: #dff5ea; color: #07603f; }
.awaiting_payment { background: #fff3d6; color: #8a5a00; }
</style>
