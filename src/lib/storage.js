// Browser storage. Replace these functions with API calls once the backend exists.
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value))

export const getAttempts = () => read('py:attempts', [])
export const getAttempt = (id) => getAttempts().find((a) => a.id === id)
export const saveAttempt = (attempt) => write('py:attempts', [attempt, ...getAttempts()])

export const getProgress = (testId) => read(`py:progress:${testId}`, null)
export const saveProgress = (testId, progress) => write(`py:progress:${testId}`, progress)
export const clearProgress = (testId) => localStorage.removeItem(`py:progress:${testId}`)
