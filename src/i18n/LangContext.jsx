import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LANGS, lxText, pair, translate } from './translate.js'

const KEY = 'py:lang'
const Ctx = createContext({ lang: 'en', setLang: () => {} })

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem(KEY)
    return LANGS.some(([id]) => id === saved) ? saved : 'en'
  })
  const setLang = useCallback((next) => { localStorage.setItem(KEY, next); setLangState(next) }, [])
  useEffect(() => { document.documentElement.lang = lang === 'en' ? 'en' : 'hi' }, [lang])
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLang() {
  const { lang, setLang } = useContext(Ctx)
  return useMemo(() => {
    const t = (key, vars) => translate(lang, key, vars)
    return {
      lang,
      setLang,
      t,
      x: (en, hi) => lxText(lang, en, hi),
      name: (exam) => lxText(lang, exam.name, exam.hi),
      // Subjects, categories and ranks are looked up in the dictionary by their English name.
      word: (en) => lxText(lang, en, pair(en).hi),
      title: (test) => (test.subject ? t('{subject} Sectional Test', { subject: pair(test.subject) }) : t('Full Mock Test 1')),
      kind: (test) => t(test.kind),
    }
  }, [lang, setLang])
}

// Content in both languages. In "both" mode Hindi comes first with English underneath.
export function Lx({ en, hi }) {
  const { lang } = useLang()
  if (lang === 'en' || !hi) return <>{en}</>
  if (lang === 'hi') return <>{hi}</>
  return hi === en ? <>{en}</> : <>{hi}<small className="lx-sub">{en}</small></>
}

export function LangSwitch({ compact = false }) {
  const { lang, setLang, t } = useLang()
  return (
    <div className={compact ? 'lang-switch compact' : 'lang-switch'} role="radiogroup" aria-label={t('Language')}>
      {LANGS.map(([id, label]) => (
        <button key={id} role="radio" aria-checked={lang === id} className={lang === id ? 'on' : ''} onClick={() => setLang(id)}>{label}</button>
      ))}
    </div>
  )
}
