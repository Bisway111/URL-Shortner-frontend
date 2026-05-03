import { useState } from 'react'
import { Link2, ChevronDown, ChevronUp } from 'lucide-react'
import Spinner from './Spinner'

const UrlShortenerCard = ({ originalUrl, setOriginalUrl, customAlias, setCustomAlias, errors, loading, onShorten }) => {
  const [showAlias, setShowAlias] = useState(false)
  const baseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080') + '/'

  return (
    <div className="card anim-fade-up" style={{ padding: '2rem' }}>
      {/* Card header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
        <div style={{
          width: 40, height: 40, borderRadius: '0.75rem', flexShrink: 0,
          background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Link2 size={18} color="#6366f1" />
        </div>
        <div>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
            Shorten a Long URL
          </p>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
            Paste your URL below and get a shareable short link
          </p>
        </div>
      </div>

      {/* URL field */}
      <div style={{ marginBottom: '0.25rem' }}>
        <label htmlFor="url-input" style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
          Original URL <span style={{ color: '#ef4444' }}>*</span>
        </label>
        <input id="url-input" type="url"
          className={`input ${errors.originalUrl ? 'is-error' : ''}`}
          placeholder="https://example.com/very/long/url?with=params"
          value={originalUrl}
          onChange={e => setOriginalUrl(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !loading && onShorten()}
          disabled={loading}
          autoComplete="off" spellCheck={false}
        />
        {errors.originalUrl && <p className="field-error">{errors.originalUrl}</p>}
      </div>

      {/* Custom alias toggle */}
      <button type="button" id="alias-toggle" onClick={() => setShowAlias(!showAlias)}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
          marginTop: '0.875rem', marginBottom: showAlias ? '0.875rem' : '1.25rem',
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#6366f1', fontSize: '0.8125rem', fontWeight: 600, padding: 0,
        }}>
        {showAlias ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        {showAlias ? 'Hide' : 'Add'} custom alias (optional)
      </button>

      {/* Custom alias input */}
      {showAlias && (
        <div style={{ marginBottom: '1.25rem' }} className="anim-scale-in">
          <label style={{ display: 'block', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            Custom Alias
          </label>
          <div className={`alias-wrapper ${errors.customAlias ? 'is-error' : ''}`}>
            <span className="alias-prefix">{baseUrl}</span>
            <input id="alias-input" type="text" className="alias-input"
              placeholder="my-link"
              value={customAlias}
              onChange={e => setCustomAlias(e.target.value)}
              disabled={loading}
              autoComplete="off" spellCheck={false}
            />
          </div>
          {errors.customAlias && <p className="field-error">{errors.customAlias}</p>}
          <p style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.375rem' }}>
            3–30 characters · letters, numbers, hyphens and underscores only
          </p>
        </div>
      )}

      {/* Submit */}
      <button id="shorten-btn" onClick={onShorten} disabled={loading} className="btn-primary"
        style={{ width: '100%', fontSize: '1rem', padding: '0.875rem' }}>
        {loading
          ? <><Spinner size={18} color="white" /> Shortening…</>
          : <>✂️ Shorten URL</>}
      </button>
    </div>
  )
}

export default UrlShortenerCard
