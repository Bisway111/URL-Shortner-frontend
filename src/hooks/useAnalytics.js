import { useState, useCallback } from 'react'
import { getUrlStats } from '../services/urlService'

/**
 * Hook to handle analytics fetching.
 */
const useAnalytics = () => {
  const [shortCode, setShortCode] = useState('')
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchStats = useCallback(async () => {
    const code = shortCode.trim()
    if (!code) {
      setError('Please enter a short code or URL')
      return
    }

    // Extract shortCode if full URL was pasted
    const extracted = code.includes('/') ? code.split('/').pop() : code
    if (!extracted) {
      setError('Invalid short code')
      return
    }

    setLoading(true)
    setError(null)
    setStats(null)
    try {
      const data = await getUrlStats(extracted)
      setStats(data)
    } catch (err) {
      setError(err.friendlyMessage || 'Failed to fetch analytics')
    } finally {
      setLoading(false)
    }
  }, [shortCode])

  const reset = useCallback(() => {
    setShortCode('')
    setStats(null)
    setError(null)
  }, [])

  return { shortCode, setShortCode, stats, loading, error, fetchStats, reset }
}

export default useAnalytics
