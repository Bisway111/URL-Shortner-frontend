/**
 * Format a date string to a human-readable format.
 * @param {string|null} dateStr
 * @returns {string}
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  try {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(dateStr))
  } catch {
    return dateStr
  }
}

/**
 * Format a large number with commas.
 * @param {number} num
 * @returns {string}
 */
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0'
  return new Intl.NumberFormat('en-US').format(num)
}

/**
 * Truncate a URL for display purposes.
 * @param {string} url
 * @param {number} maxLen
 * @returns {string}
 */
export const truncateUrl = (url, maxLen = 60) => {
  if (!url) return ''
  return url.length > maxLen ? url.slice(0, maxLen) + '…' : url
}

/**
 * Get relative time string ("2 hours ago", "just now")
 * @param {string} dateStr
 * @returns {string}
 */
export const relativeTime = (dateStr) => {
  if (!dateStr) return ''
  try {
    const diff = Date.now() - new Date(dateStr).getTime()
    const minutes = Math.floor(diff / 60000)
    if (minutes < 1) return 'just now'
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  } catch {
    return ''
  }
}
