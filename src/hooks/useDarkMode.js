import { useEffect, useState } from 'react'

/**
 * Custom hook to manage dark mode with localStorage persistence.
 * Adds/removes the 'dark' class on <html> element.
 */
const useDarkMode = () => {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('snipurl-theme')
    if (stored) return stored === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      localStorage.setItem('snipurl-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('snipurl-theme', 'light')
    }
  }, [isDark])

  const toggle = () => setIsDark((prev) => !prev)

  return { isDark, toggle }
}

export default useDarkMode
