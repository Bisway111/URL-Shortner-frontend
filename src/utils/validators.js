/**
 * Validates whether a string is a valid URL.
 * @param {string} url
 * @returns {boolean}
 */
export const isValidUrl = (url) => {
  if (!url || typeof url !== 'string') return false
  try {
    const parsed = new URL(url.trim())
    return ['http:', 'https:'].includes(parsed.protocol)
  } catch {
    return false
  }
}

/**
 * Validates a custom alias (alphanumeric + hyphens, 3-30 chars).
 * @param {string} alias
 * @returns {{ valid: boolean, message: string }}
 */
export const validateAlias = (alias) => {
  if (!alias) return { valid: true, message: '' }
  if (alias.length < 3) return { valid: false, message: 'Alias must be at least 3 characters' }
  if (alias.length > 30) return { valid: false, message: 'Alias must be at most 30 characters' }
  if (!/^[a-zA-Z0-9-_]+$/.test(alias)) {
    return { valid: false, message: 'Only letters, numbers, hyphens and underscores allowed' }
  }
  return { valid: true, message: '' }
}
