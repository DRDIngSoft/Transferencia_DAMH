import { Storage } from '@capacitor/storage'
import { login as apiLogin } from './api'

const TOKEN_KEY = 'auth_token'

export async function saveToken(token: string) {
  await Storage.set({ key: TOKEN_KEY, value: token })
}
export async function getToken() {
  const r = await Storage.get({ key: TOKEN_KEY })
  return r.value
}
export async function removeToken() {
  await Storage.remove({ key: TOKEN_KEY })
}

export async function login(email: string, password: string) {
  const data = await apiLogin(email, password)
  if (data?.token) await saveToken(data.token)
  // fallback: save mock token if exists
  if (!data?.token && data?.id) await saveToken('mock-token-' + data.id)
  return data
}
