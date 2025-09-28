import { Storage } from '@capacitor/storage'

export async function setItem(key: string, value: any) {
  await Storage.set({ key, value: JSON.stringify(value) })
}
export async function getItem(key: string) {
  const r = await Storage.get({ key })
  return r.value ? JSON.parse(r.value) : null
}
export async function removeItem(key: string) {
  await Storage.remove({ key })
}
