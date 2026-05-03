import { useState, useCallback } from 'react'

const STORAGE_KEY = 'snipurl-history'
const MAX_HISTORY = 15

const useHistory = () => {
  const [history, setHistory] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch { return [] }
  })

  const addEntry = useCallback((entry) => {
    setHistory(prev => {
      const filtered = prev.filter(e => e.shortCode !== entry.shortCode)
      const updated = [
        { ...entry, savedAt: new Date().toISOString() },
        ...filtered,
      ].slice(0, MAX_HISTORY)
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updated)) } catch {}
      return updated
    })
  }, [])

  const removeEntry = useCallback((shortCode) => {
    setHistory(prev => {
      const updated = prev.filter(e => e.shortCode !== shortCode)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
      return updated
    })
  }, [])

  const clearHistory = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setHistory([])
  }, [])

  return { history, addEntry, removeEntry, clearHistory }
}

export default useHistory
