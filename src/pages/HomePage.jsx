import { useCallback } from 'react'
import toast from 'react-hot-toast'
import useUrlShortener from '../hooks/useUrlShortener'
import useHistory from '../hooks/useHistory'
import UrlShortenerCard from '../components/UrlShortenerCard'
import ResultCard from '../components/ResultCard'
import HistoryList from '../components/HistoryList'
import ErrorMessage from '../components/ErrorMessage'

const HomePage = () => {
  const { originalUrl, setOriginalUrl, customAlias, setCustomAlias,
    result, loading, errors, apiError, shorten, reset } = useUrlShortener()

  const { history, addEntry, removeEntry, clearHistory } = useHistory()

  const handleShorten = useCallback(async () => {
    try {
      const data = await shorten()
      if (data) {
        addEntry({
          shortCode: data.shortCode,
          originalUrl: data.originalUrl || originalUrl,
          shortUrl: data.shortUrl,
        })
        toast.success('Short link created!', { id: 'shorten-ok' })
      }
    } catch {
      // apiError state inside hook shows the persistent error — toast is optional
      toast.error('Could not shorten URL. Check if the backend is running.', { id: 'shorten-err' })
    }
  }, [shorten, addEntry, originalUrl])

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">
          <span>⚡</span> Fast, Free &amp; No Sign-up Required
        </div>
        <h1 className="hero-title">
          Make Your Links <span className="gradient-text">Shorter &amp; Smarter</span>
        </h1>
        <p className="hero-subtitle">
          Paste a long URL, get a clean short link instantly. Track clicks, add custom aliases, and generate QR codes — all for free.
        </p>
      </div>

      {/* Main content */}
      <div className="main-container" style={{ paddingBottom: '3rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {!result ? (
            <>
              <UrlShortenerCard
                originalUrl={originalUrl}
                setOriginalUrl={setOriginalUrl}
                customAlias={customAlias}
                setCustomAlias={setCustomAlias}
                errors={errors}
                loading={loading}
                onShorten={handleShorten}
              />
              {/* Show API error inline below the form */}
              {apiError && <ErrorMessage message={apiError} />}
            </>
          ) : (
            <ResultCard result={result} onReset={reset} />
          )}

          <HistoryList history={history} onRemove={removeEntry} onClear={clearHistory} />
        </div>
      </div>

      {/* Stats strip */}
      <div style={{
        borderTop: '1px solid var(--border)', padding: '1.75rem 1rem',
        display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap',
      }}>
        {[
          { value: '10M+', label: 'Links Shortened' },
          { value: '99.9%', label: 'Uptime' },
          { value: 'Real-time', label: 'Click Tracking' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center' }}>
            <div className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.375rem' }}>
              {s.value}
            </div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.125rem' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HomePage
