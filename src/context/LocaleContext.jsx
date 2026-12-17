import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { translations } from '../data/i18n'
import { LocaleContext } from './LocaleContextValue'

const STORAGE_KEY = 'lang'

function readStoredLang() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    if (value === 'es' || value === 'en') return value
  } catch {
    // ignore
  }
  return null
}

export function LocaleProvider({ children }) {
  const [lang, setLangState] = useState(() => readStoredLang() ?? 'es')

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'es' ? 'en' : 'es')
  }, [lang, setLang])

  useEffect(() => {
    document.documentElement.lang = lang
    const titleMeta = translations[lang]?.siteMeta
    if (titleMeta?.title) document.title = titleMeta.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc && titleMeta?.description) desc.setAttribute('content', titleMeta.description)
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t: translations[lang] }),
    [lang, setLang, toggleLang],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
