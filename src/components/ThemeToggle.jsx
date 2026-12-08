import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'color-scheme'
const META_SELECTOR = 'meta[name="color-scheme"]'

function readStoredScheme() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function systemPrefersDark() {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )
}

function resolveScheme() {
  return readStoredScheme() ?? (systemPrefersDark() ? 'dark' : 'light')
}

function applyMeta(scheme) {
  const meta = document.querySelector(META_SELECTOR)
  if (meta) meta.setAttribute('content', scheme ?? 'light dark')
}

export function ThemeToggle() {
  const [scheme, setScheme] = useState(resolveScheme)

  useEffect(() => {
    applyMeta(readStoredScheme())

    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return
      const stored = readStoredScheme()
      applyMeta(stored)
      setScheme(stored ?? (systemPrefersDark() ? 'dark' : 'light'))
    }

    const handleSystemChange = () => {
      if (!readStoredScheme()) {
        setScheme(systemPrefersDark() ? 'dark' : 'light')
      }
    }

    const query =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null

    window.addEventListener('storage', handleStorage)
    query?.addEventListener('change', handleSystemChange)

    return () => {
      window.removeEventListener('storage', handleStorage)
      query?.removeEventListener('change', handleSystemChange)
    }
  }, [])

  const toggle = useCallback(() => {
    const next = resolveScheme() === 'dark' ? 'light' : 'dark'
    const differsFromSystem = next !== (systemPrefersDark() ? 'dark' : 'light')

    try {
      if (differsFromSystem) localStorage.setItem(STORAGE_KEY, next)
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }

    applyMeta(differsFromSystem ? next : null)
    setScheme(next)
  }, [])

  const isDark = scheme === 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
    >
      {isDark ? (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5 8.5 8.5 0 1 0 20.5 14.6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span className="theme-toggle__text" aria-hidden="true">
        {isDark ? 'Tema claro' : 'Tema oscuro'}
      </span>
    </button>
  )
}
