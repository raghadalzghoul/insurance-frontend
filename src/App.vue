<script setup>
import { useRouter } from 'vue-router'
import { user, logout } from './auth'
const router = useRouter()
async function signOut() {
  
await logout()
  
router.push('/login')
}
</script>
<template>
  
<header v-if="user" class="topbar">
    
   
<nav>
      
<RouterLink to="/prices">New quote</RouterLink>
      
<RouterLink to="/policies">Policies</RouterLink>
      
<RouterLink v-if="user.role === 'manager'" to="/reports/agents">Report</RouterLink>
    
</nav>
    
<div class="me">
      
<span>{{ user.name }} ({{ user.role }})</span>
      
<button @click="signOut">Sign out</button>
    
</div>
  
</header>
  
<main class="page">
    
<RouterView />
  
</main>
</template>
<style>
* 
{ box-sizing: border-box; }
body { margin: 0; font-family: system-ui, Arial, sans-serif; background: #f6f7f9; color: #222; }
.page { max-width: 1000px; margin: 0 auto; padding: 20px 16px; }
.topbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
  
padding: 10px 16px; background: #fff; border-bottom: 1px solid #ddd; }
.topbar nav { display: flex; gap: 16px; }
.topbar a { color: #0a7; text-decoration: none; font-weight: 600; }
.topbar a.router-link-active { text-decoration: underline; }
.me { display: flex; gap: 10px; align-items: center; }
button { padding: 8px 14px; border: 0; border-radius: 6px; background: #0a7; color: #fff; cursor: pointer; }
button:disabled { opacity: 0.6; cursor: not-allowed; }
input, select { padding: 8px; border: 1px solid #ccc; border-radius: 6px; width: 100%; }
.error { color: #c00; }
</style>