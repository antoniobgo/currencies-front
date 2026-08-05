import { client } from './client'
import type { LoginResponse } from '@/types'

export const authApi = {
  login: (senha: string) => client.post<LoginResponse>('/api/admin/login', { senha }),
}
