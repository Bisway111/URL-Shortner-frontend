import { BarChart2, Search } from 'lucide-react'
import useAnalytics from '../hooks/useAnalytics'
import AnalyticsCard from '../components/AnalyticsCard'
import ErrorMessage from '../components/ErrorMessage'
import Spinner from '../components/Spinner'

const AnalyticsPage = () => {
  const { shortCode, setShortCode, stats, loading, error, fetchStats } = useAnalytics()

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">
          <BarChart2 size={13} /> Link Analytics
        </div>
        <h1 className="hero-title">
          Track Your <span className="gradient-text">Link Performance</span>
        </h1>
        <p className="hero-subtitle">
          Enter a short code or paste a full short URL to view detailed click analytics.
        </p>
      </div>

      <div className="main-container" style={{ paddingBottom: '3rem' }}>
        {/* Search card */}
        <div className="card anim-fade-up" style={{ padding: '1.75rem', marginBottom: '1.25rem' }}>
          <label htmlFor="analytics-input" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            Short code or full short URL
          </label>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'stretch' }}>
            <input
              id="analytics-input" type="text"
              className="input" style={{ flex: 1 }}
              placeholder="abc123   or   http://localhost:8080/abc123"
              value={shortCode}
              onChange={e => setShortCode(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !loading && fetchStats()}
              disabled={loading}
              autoComplete="off" spellCheck={false}
            />
            <button id="analytics-lookup-btn" onClick={fetchStats}
              disabled={loading || !shortCode.trim()} className="btn-primary"
              style={{ padding: '0.8rem 1.5rem', gap: '0.4rem', flexShrink: 0 }}>
              {loading
                ? <Spinner size={17} color="white" />
                : <><Search size={16} /> Look Up</>}
            </button>
          </div>
          <p style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.625rem' }}>
            💡 Paste the full short URL — we'll extract the code automatically
          </p>
        </div>

        {/* Error */}
        {error && <div style={{ marginBottom: '1.25rem' }}><ErrorMessage message={error} /></div>}

        {/* Results */}
        {stats && <AnalyticsCard stats={stats} />}

        {/* Empty state */}
        {!stats && !error && !loading && (
          <div className="anim-fade-in" style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
            <div style={{
              width: 64, height: 64, borderRadius: '1.25rem', margin: '0 auto 1rem',
              background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <BarChart2 size={28} color="#6366f1" style={{ opacity: 0.6 }} />
            </div>
            <p style={{ fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>No data yet</p>
            <p style={{ fontSize: '0.8125rem', marginTop: '0.25rem' }}>Enter a short code above to see analytics</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AnalyticsPage
