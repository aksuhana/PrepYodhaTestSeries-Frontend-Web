import { useMemo, useSyncExternalStore } from 'react'

// Name and photo live in this browser only (localStorage). The photo is stored as a small data URL.
const KEY = 'py:profile'
const EVENT = 'py:profile'

const subscribe = (cb) => {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener('storage', cb) }
}
const snapshot = () => localStorage.getItem(KEY) ?? ''

export function parseProfile(raw) {
  let p = {}
  try { p = JSON.parse(raw) ?? {} } catch { /* empty or corrupt profile */ }
  const name = typeof p.name === 'string' ? p.name.trim().slice(0, 30) : ''
  return { name, photo: typeof p.photo === 'string' ? p.photo : '', first: name.split(/\s+/)[0] ?? '' }
}

export function useProfile() {
  const raw = useSyncExternalStore(subscribe, snapshot)
  return useMemo(() => parseProfile(raw), [raw])
}

export function saveProfile({ name, photo }) {
  localStorage.setItem(KEY, JSON.stringify({ name, photo }))
  window.dispatchEvent(new Event(EVENT))
}

export const openProfile = () => window.dispatchEvent(new Event('py:edit-profile'))

// Crops to a centred square and shrinks to 256px so it stays small in storage.
export async function fileToAvatar(file) {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.')
  if (file.size > 10 * 1024 * 1024) throw new Error('That image is over 10 MB. Please pick a smaller one.')
  const bitmap = await createImageBitmap(file)
  const side = Math.min(bitmap.width, bitmap.height)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  canvas.getContext('2d').drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, 256, 256)
  return canvas.toDataURL('image/jpeg', 0.85)
}
