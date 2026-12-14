<script setup>
import { useRouter } from 'vue-router'
import { user, logout } from './auth'
import { t, lang, toggleLang } from './i18n'
const router = useRouter()
async function signOut() {
  
await logout()
  
router.push('/login')
}
</script>
<template>
  
<header v-if="user" class="topbar">
    
   
<nav>
      
<RouterLink to="/prices">{{ t('New quote') }}</RouterLink>
      
<RouterLink to="/policies">{{ t('Policies') }}</RouterLink>
      
<RouterLink v-if="user.role === 'manager'" to="/reports/agents">{{ t('Report') }}</RouterLink>
    
</nav>
    
<div class="me">
      
<span>{{ user.name }} ({{ t(user.role) }})</span>
      
<button class="lang-btn" @click="toggleLang">{{ lang === 'ar' ? 'EN' : 'ع' }}</button>
<button @click="signOut">{{ t('Sign out') }}</button>
    
</div>
  
</header>
  
<button v-if="!user" class="lang-btn lang-float" @click="toggleLang">{{ lang === 'ar' ? 'EN' : 'ع' }}</button>
<main class="page">
    
<RouterView />
  
</main>
</template>
<style>
:root {
  --primary: #0f766e;
  --primary-dark: #115e59;
  --primary-soft: #e6f4f2;
  --bg: #f4f6f9;
  --card: #ffffff;
  --text: #1f2937;
  --muted: #6b7280;
  --border: #e5e7eb;
  --danger: #b91c1c;
  --danger-soft: #fef2f2;
  --radius: 12px;
  --shadow: 0 1px 2px rgba(16, 24, 40, 0.05), 0 4px 12px rgba(16, 24, 40, 0.06);
}
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Segoe UI', system-ui, -apple-system, Arial, sans-serif; background: var(--bg);
  color: var(--text); line-height: 1.5; -webkit-font-smoothing: antialiased; }
h1 { font-size: 1.6rem; margin: 0 0 16px; letter-spacing: -0.01em; }
h2 { font-size: 1.1rem; margin: 24px 0 12px; }
a { color: var(--primary); font-weight: 600; text-decoration: none; }
a:hover { text-decoration: underline; }

/* Top bar */
.topbar { position: sticky; top: 0; z-index: 10; display: flex; justify-content: space-between; align-items: center;
  flex-wrap: wrap; gap: 10px; padding: 12px 24px; background: var(--card); border-bottom: 1px solid var(--border);
  box-shadow: 0 1px 3px rgba(16, 24, 40, 0.04); }
.topbar::before { content: 'Yasmina Insurance'; font-weight: 800; color: var(--primary); font-size: 1.1rem; margin-inline-end: auto; }
.topbar nav { display: flex; gap: 6px; flex-wrap: wrap; }
.topbar nav a { color: var(--muted); padding: 7px 14px; border-radius: 999px; }
.topbar nav a:hover { color: var(--primary); background: var(--primary-soft); text-decoration: none; }
.topbar nav a.router-link-active { color: var(--primary); background: var(--primary-soft); }
.me { display: flex; gap: 12px; align-items: center; color: var(--muted); font-size: 0.9rem; }
.me button { background: transparent; color: var(--text); border: 1px solid var(--border); }
.me button:hover { background: var(--bg); }

.page { max-width: 1100px; margin: 0 auto; padding: 28px 20px 48px; }

/* Buttons and links that look like buttons */
button { padding: 9px 18px; border: 1px solid transparent; border-radius: 8px; background: var(--primary); color: #fff;
  font: inherit; font-weight: 600; cursor: pointer; transition: background 0.15s, box-shadow 0.15s; }
button:hover:not(:disabled) { background: var(--primary-dark); }
button:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.25); }
button:disabled { opacity: 0.55; cursor: not-allowed; }

/* Inputs */
input, select { padding: 9px 12px; border: 1px solid #d1d5db; border-radius: 8px; width: 100%; font: inherit;
  background: #fff; color: var(--text); transition: border-color 0.15s, box-shadow 0.15s; }
input:focus, select:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.15); }
input[type='checkbox'] { width: 18px; height: 18px; accent-color: var(--primary); }

/* Tables */
table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
th { text-align: start; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--muted);
  background: #f9fafb; padding: 12px 14px; border-bottom: 1px solid var(--border); }
td { padding: 12px 14px; border-bottom: 1px solid var(--border); }
tbody tr:last-child td { border-bottom: 0; }
tbody tr:hover { background: #f9fafb; }

/* Messages */
.error { color: var(--danger); }
p.error { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;
  background: var(--danger-soft); border: 1px solid #fecaca; padding: 10px 14px; border-radius: 8px; }
p.error button { background: #fff; color: var(--danger); border-color: #fecaca; padding: 6px 12px; }
p.error button:hover:not(:disabled) { background: #fee2e2; }
.muted { color: var(--muted); }

/* Language button and Arabic font */
.lang-btn { background: var(--card); color: var(--text); border: 1px solid var(--border); padding: 6px 12px; min-width: 44px; }
.lang-btn:hover:not(:disabled) { background: var(--bg); }
.lang-float { position: fixed; top: 14px; inset-inline-end: 14px; z-index: 20; }
html[lang='ar'] body { font-family: Tahoma, 'Segoe UI', Arial, sans-serif; }

@media (max-width: 600px) {
  .topbar { padding: 10px 14px; }
  .topbar::before { width: 100%; }
  .page { padding: 20px 14px 40px; }
  h1 { font-size: 1.35rem; }
}
</style>