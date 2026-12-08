import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeToggle } from './ThemeToggle.jsx'

function mockSystemScheme(dark) {
  window.matchMedia = vi.fn((query) => ({
    matches: query.includes('prefers-color-scheme: dark') ? dark : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

describe('ThemeToggle', () => {
  let meta

  beforeEach(() => {
    localStorage.clear()
    mockSystemScheme(false)
    meta = document.createElement('meta')
    meta.name = 'color-scheme'
    meta.content = 'light dark'
    document.head.append(meta)
  })

  afterEach(() => {
    meta.remove()
    delete window.matchMedia
  })

  it('alterna entre oscuro y sistema, y lo guarda', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(
      screen.getByRole('button', { name: 'Activar tema oscuro' }),
    )

    expect(meta.content).toBe('dark')
    expect(localStorage.getItem('color-scheme')).toBe('dark')
    expect(
      screen.getByRole('button', { name: 'Activar tema claro' }),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Activar tema claro' }),
    )

    expect(meta.content).toBe('light dark')
    expect(localStorage.getItem('color-scheme')).toBeNull()
    expect(
      screen.getByRole('button', { name: 'Activar tema oscuro' }),
    ).toBeInTheDocument()
  })

  it('sigue el tema del sistema cuando no hay preferencia guardada', async () => {
    const user = userEvent.setup()
    mockSystemScheme(true)
    render(<ThemeToggle />)

    expect(
      screen.getByRole('button', { name: 'Activar tema claro' }),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Activar tema claro' }),
    )

    expect(meta.content).toBe('light')
    expect(localStorage.getItem('color-scheme')).toBe('light')

    await user.click(
      screen.getByRole('button', { name: 'Activar tema oscuro' }),
    )

    expect(meta.content).toBe('light dark')
    expect(localStorage.getItem('color-scheme')).toBeNull()
  })
})
