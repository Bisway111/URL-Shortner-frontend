import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { resolveShortCode } from '../services/urlService'

const RedirectPage = () => {
  const { shortCode } = useParams()
  const navigate = useNavigate()
  const [error, setError] = useState(null)
  const [redirectInfo, setRedirectInfo] = useState(null)

  useEffect(() => {
    if (!shortCode) { navigate('/'); return }

    const doRedirect = async () => {
      try {
        // Backend returns JSON: { shortCode, redirectUrl, note } for API/fetch clients
        const data = await resolveShortCode(shortCode)
        const targetUrl = data?.redirectUrl
        if (targetUrl) {
          setRedirectInfo(data)
          // Small UX delay, then redirect
          setTimeout(() => { window.location.href = targetUrl }, 1000)
        } else {
          setError('Could not resolve the short link.')
        }
      } catch (err) {
        const status = err?.response?.status
        if (status === 404) setError('This short link does not exist.')
        else if (status === 410) setError('This short link has expired.')
        else setError(err?.friendlyMessage || 'Failed to resolve the short link.')
      }
    }

    doRedirect()
  }, [shortCode, navigate])

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem'
    }}>
      <div className="card anim-scale-in" style={{ padding: '3rem 2.5rem', textAlign: 'center', maxWidth: '400px', width: '100%' }}>
        {!error ? (
          <>
            {/* Spinner */}
            <div style={{
              width: 64, height: 64, borderRadius: '1rem', margin: '0 auto 1.5rem',
              background: 'var(--gradient-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }} className="anim-glow-pulse">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Redirecting…
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
              Following <span style={{ color: '#6366f1', fontWeight: 600 }}>/{shortCode}</span>
            </p>
            {redirectInfo?.redirectUrl && (
              <div style={{
                background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.25)',
                borderRadius: '0.75rem', padding: '0.75rem 1rem', fontSize: '0.8rem',
                color: 'var(--text-secondary)', wordBreak: 'break-all'
              }}>
                → {redirectInfo.redirectUrl}
              </div>
            )}
          </>
        ) : (
          <>
            <div style={{
              width: 64, height: 64, borderRadius: '1rem', margin: '0 auto 1.5rem',
              background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem'
            }}>
              🔗
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              Link Error
            </h2>
            <p style={{ color: '#ef4444', fontSize: '0.875rem', marginBottom: '1.5rem' }}>{error}</p>
            <button id="go-home-btn" onClick={() => navigate('/')} className="btn-primary"
              style={{ padding: '0.625rem 1.5rem', borderRadius: '0.75rem', fontSize: '0.875rem', cursor: 'pointer' }}>
              ← Go Home
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default RedirectPage
