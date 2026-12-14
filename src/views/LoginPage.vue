<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { login } from '../auth'
import { t } from '../i18n'

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const router = useRouter()
const route = useRoute()

async function submit() {
  error.value = ''
  if (!email.value || !password.value) {
    error.value = t('Please enter your email and password.')
    return
  }
  loading.value = true
  try {
    await login(email.value, password.value)
    router.push(route.query.redirect || '/prices')
  } catch (e) {
    error.value = e.response?.data?.message || t('Something went wrong. Please try again.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login">
    <h1>{{ t('Sign in') }}</h1>
    <form @submit.prevent="submit">
      <label>{{ t('Email') }} <input v-model="email" type="email" /></label>
      <label>{{ t('Password') }} <input v-model="password" type="password" /></label>
      <p v-if="error" class="error">{{ error }}</p>
      <button :disabled="loading">{{ loading ? t('Signing in...') : t('Sign in') }}</button>
    </form>
  </div>
</template>

<style scoped>
.login { max-width: 400px; margin: 72px auto; padding: 32px 28px; background: var(--card); border: 1px solid var(--border);
  border-radius: var(--radius); box-shadow: var(--shadow); }
.login::before { content: 'Yasmina Insurance'; display: block; color: var(--primary); font-weight: 800; margin-bottom: 6px; }
h1 { margin-bottom: 20px; }
label { display: block; margin-bottom: 14px; font-weight: 600; font-size: 0.9rem; }
input { display: block; width: 100%; margin-top: 6px; }
button { width: 100%; padding: 11px; margin-top: 6px; }
@media (max-width: 480px) { .login { margin: 24px auto; padding: 24px 18px; } }
</style>
