import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authApi } from '@/api/auth'

const STORAGE_KEY = 'admin_token'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem(STORAGE_KEY))
  const isAuthenticated = computed(() => token.value !== null)

  async function login(senha: string) {
    const { data } = await authApi.login(senha)
    token.value = data.token
    localStorage.setItem(STORAGE_KEY, data.token)
  }

  function logout() {
    token.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  return { token, isAuthenticated, login, logout }
})
