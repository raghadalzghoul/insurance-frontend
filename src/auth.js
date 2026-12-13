import { ref } from 'vue'
import api from './api'

export const user = ref(null)
let checked = false

export async function loadUser() {
  if (!checked) {
    try {
      user.value = (await api.me()).data.data
    } catch {
      user.value = null
    }
    checked = true
  }
  return user.value
}

export async function login(email, password) {
  await api.csrf()
  const res = await api.login(email, password)
  user.value = res.data.data
  checked = true
}

export async function logout() {
  await api.logout()
  user.value = null
}