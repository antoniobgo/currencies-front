import axios from 'axios'
import router from '@/router'
import { useAuthStore } from '@/stores/auth'

export const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.request.use(config => {
  const authStore = useAuthStore()
  if (authStore.token) {
    config.headers.Authorization = `Bearer ${authStore.token}`
  }
  return config
})

client.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      useAuthStore().logout()
      if (router.currentRoute.value.name !== 'admin-login') {
        router.push({ name: 'admin-login' })
      }
    }
    return Promise.reject(error)
  },
)
