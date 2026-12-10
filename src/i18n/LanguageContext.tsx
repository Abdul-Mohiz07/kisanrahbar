import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en, ur, type Dict } from './strings'

export type Lang = 'en' | 'ur'

type Value = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  t: Dict
}

const LanguageContext = createContext<Value | null>(null)

const STORAGE_KEY = 'kisanrahbar-lang'

function readSaved(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ur' ? 'ur' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readSaved)

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang === 'ur' ? 'ur' : 'en'
    root.dir = lang === 'ur' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore storage errors */
    }
  }, [lang])

  const value = useMemo<Value>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === 'ur' ? 'en' : 'ur'),
      t: lang === 'ur' ? ur : en,
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
