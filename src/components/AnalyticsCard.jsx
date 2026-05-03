import { MousePointerClick, Calendar, Clock, Link2, ExternalLink } from 'lucide-react'
import { formatDate, formatNumber } from '../utils/formatters'

const StatItem = ({ icon, label, value, accent }) => (
  <div className="stat-item">
    <div className="stat-icon">{icon}</div>
    <div>
      <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
        {label}
      </p>
      <p style={{
        fontWeight: 700,
        fontSize: accent ? '1.5rem' : '0.9375rem',
        color: accent ? '#6366f1' : 'var(--text-primary)',
        fontFamily: accent ? 'var(--font-display)' : 'inherit',
        lineHeight: 1.2,
      }}>
        {value}
      </p>
    </div>
  </div>
)

const AnalyticsCard = ({ stats }) => {
  if (!stats) return null

  const isExpired = stats.expiresAt && new Date(stats.expiresAt) < new Date()
  // UrlStatsResponse uses originalUrl field
  const originalUrl = stats.originalUrl || stats.longUrl || ''
  const clickCount  = stats.clickCount ?? stats.clicks ?? 0

  return (
    <div className="card anim-scale-in" style={{ padding: '1.75rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', marginBottom: '0.5rem' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.0625rem', color: 'var(--text-primary)' }}>
            Link Analytics
          </span>
          {isExpired
            ? <span className="badge badge-red">Expired</span>
            : <span className="badge badge-green">Active</span>}
        </div>
        {stats.shortCode && (
          <span className="badge badge-indigo">/{stats.shortCode}</span>
        )}
      </div>

      {/* Stats grid */}
      <div className="stat-grid" style={{ marginBottom: '1.25rem' }}>
        <StatItem icon={<MousePointerClick size={17} color="#6366f1" />}
          label="Total Clicks" value={formatNumber(clickCount)} accent />
        <StatItem icon={<Link2 size={17} color="#8b5cf6" />}
          label="Short Code" value={stats.shortCode ? `/${stats.shortCode}` : '—'} />
        <StatItem icon={<Calendar size={17} color="#06b6d4" />}
          label="Created At" value={formatDate(stats.createdAt)} />
        <StatItem icon={<Clock size={17} color={isExpired ? '#ef4444' : '#10b981'} />}
          label="Expires At" value={stats.expiresAt ? formatDate(stats.expiresAt) : 'Never'} />
      </div>

      {/* Last accessed */}
      {stats.lastAccessedAt && (
        <div style={{ padding: '0.625rem 0.875rem', background: 'var(--bg-primary)', borderRadius: '0.625rem', border: '1px solid var(--border)', marginBottom: '1rem', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
          <span style={{ fontWeight: 600 }}>Last accessed:</span> {formatDate(stats.lastAccessedAt)}
        </div>
      )}

      {/* Original URL */}
      {originalUrl && (
        <div style={{ padding: '0.875rem 1rem', background: 'var(--bg-primary)', borderRadius: '0.75rem', border: '1px solid var(--border)' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem' }}>
            Original URL
          </p>
          <a href={originalUrl} target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'flex-start', gap: '0.375rem', color: '#6366f1', fontSize: '0.8125rem', textDecoration: 'none', wordBreak: 'break-all' }}>
            <ExternalLink size={13} style={{ flexShrink: 0, marginTop: 2 }} />
            {originalUrl}
          </a>
        </div>
      )}
    </div>
  )
}

export default AnalyticsCard
