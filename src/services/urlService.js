import api from './api'

// ─── POST /api/url/shorten ────────────────────────────────────────────────────
/**
 * @param {string} originalUrl - The long URL to shorten (field name from ShortenRequest DTO)
 * @param {string} [customAlias] - Optional custom alias
 * @returns {Promise<ShortenResponse>} { shortCode, shortUrl, originalUrl, createdAt, expiresAt }
 */
export const shortenUrl = async (originalUrl, customAlias = '') => {
  const payload = { originalUrl }
  if (customAlias.trim()) payload.customAlias = customAlias.trim()

  const response = await api.post('/api/url/shorten', payload)
  return response.data
}

// ─── GET /api/url/{shortCode}/stats ──────────────────────────────────────────
/**
 * @param {string} shortCode
 * @returns {Promise<UrlStatsResponse>} { shortCode, originalUrl, clickCount, createdAt, lastAccessedAt, expiresAt }
 */
export const getUrlStats = async (shortCode) => {
  const response = await api.get(`/api/url/${shortCode}/stats`)
  return response.data
}

// ─── GET /{shortCode} — Content-negotiated redirect ───────────────────────────
/**
 * Backend returns JSON for API clients: { shortCode, redirectUrl, note }
 * (Browser navigation gets a 302 redirect, but Axios/fetch gets JSON)
 * @param {string} shortCode
 * @returns {Promise<{ shortCode: string, redirectUrl: string, note: string }>}
 */
export const resolveShortCode = async (shortCode) => {
  const response = await api.get(`/${shortCode}`)
  return response.data // { shortCode, redirectUrl, note }
}
