// Pure translation helpers (no React) so the logic can be unit tested.
// UI text uses the English sentence itself as the key; src/i18n/hi.js maps it to Hindi.
import { HI } from './hi.js'

export const LANGS = [['en', 'ENG'], ['hi', 'हिन्दी'], ['both', 'हिन्दी/ENG']]

// {en, hi} pair for a name that has a Hindi form, used as a template value.
export const pair = (en, hi) => ({ en, hi: hi ?? HI[en] ?? en })
export const examPair = (exam) => pair(exam.name, exam.hi)

const fill = (template, vars, part) =>
  template.replace(/\{(\w+)\}/g, (_, k) => {
    const v = vars?.[k]
    return v && typeof v === 'object' ? (v[part] ?? '') : (v ?? '')
  })

const join = (lang, en, hi) => (lang === 'en' ? en : lang === 'hi' ? hi : hi === en ? en : `${hi} / ${en}`)

// Keys that were asked for in Hindi but have no translation. Handy for tests and for spotting gaps in the browser (window.__missingHindi).
export const MISSING = new Set()
if (typeof window !== 'undefined') window.__missingHindi = MISSING

export function translate(lang, key, vars) {
  if (lang !== 'en' && !(key in HI)) MISSING.add(key)
  return join(lang, fill(key, vars, 'en'), fill(HI[key] ?? key, vars, 'hi'))
}

// For content that carries both languages in data (questions, notes, quotes).
export const lxText = (lang, en, hi) => join(lang, en, hi ?? en)
