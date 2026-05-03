import { useState, useCallback } from 'react'
import { shortenUrl } from '../services/urlService'
import { isValidUrl, validateAlias } from '../utils/validators'

const useUrlShortener = () => {
  const [originalUrl, setOriginalUrl] = useState('')
  const [customAlias, setCustomAlias] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({ originalUrl: '', customAlias: '' })
  const [apiError, setApiError] = useState('')

  const validate = useCallback(() => {
    const newErrors = { originalUrl: '', customAlias: '' }
    let valid = true

    if (!originalUrl.trim()) {
      newErrors.originalUrl = 'Please enter a URL'
      valid = false
    } else if (!isValidUrl(originalUrl.trim())) {
      newErrors.originalUrl = 'Please enter a valid URL (must start with http:// or https://)'
      valid = false
    }

    const aliasValidation = validateAlias(customAlias)
    if (!aliasValidation.valid) {
      newErrors.customAlias = aliasValidation.message
      valid = false
    }

    setErrors(newErrors)
    return valid
  }, [originalUrl, customAlias])

  const shorten = useCallback(async () => {
    setApiError('')
    if (!validate()) return null
    setLoading(true)
    setResult(null)
    try {
      const data = await shortenUrl(originalUrl.trim(), customAlias.trim())
      setResult(data)
      return data
    } catch (err) {
      const msg = err?.friendlyMessage || err?.message || 'Failed to shorten URL. Is the backend running?'
      setApiError(msg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [originalUrl, customAlias, validate])

  const reset = useCallback(() => {
    setOriginalUrl('')
    setCustomAlias('')
    setResult(null)
    setApiError('')
    setErrors({ originalUrl: '', customAlias: '' })
  }, [])

  return {
    originalUrl, setOriginalUrl,
    customAlias, setCustomAlias,
    result, loading, errors, apiError,
    shorten, reset,
  }
}

export default useUrlShortener
