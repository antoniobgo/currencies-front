<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const authStore = useAuthStore()
const router = useRouter()

const senha = ref('')
const error = ref('')
const loading = ref(false)

async function login() {
  error.value = ''
  loading.value = true
  try {
    await authStore.login(senha.value)
    router.push({ name: 'admin' })
  } catch {
    error.value = 'Senha incorreta'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="max-w-sm mx-auto px-4 sm:px-6 py-16">
    <h1 class="text-2xl font-bold text-gray-900 mb-1">Administração</h1>
    <p class="text-sm text-gray-500 mb-8">Entre com a senha de administrador</p>

    <section class="bg-white border border-gray-200 rounded-xl p-6">
      <form @submit.prevent="login" class="space-y-4">
        <div>
          <label for="senha" class="block text-xs font-medium text-gray-600 mb-1">Senha</label>
          <input
            id="senha"
            v-model="senha"
            type="password"
            autofocus
            class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>
        <p v-if="error" class="text-xs text-red-500">{{ error }}</p>
        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 font-medium transition-colors cursor-pointer"
        >
          {{ loading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>
    </section>
  </div>
</template>
