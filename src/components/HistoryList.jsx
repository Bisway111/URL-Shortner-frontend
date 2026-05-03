import { useState } from 'react'
import { Copy, Trash2, ChevronDown, ChevronUp, Clock, History } from 'lucide-react'
import toast from 'react-hot-toast'
import { copyToClipboard } from '../utils/clipboard'
import { relativeTime } from '../utils/formatters'

const HistoryList = ({ history, onRemove, onClear }) => {
  const [expanded, setExpanded] = useState(false)
  if (!history || history.length === 0) return null

  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
  const rows = expanded ? history : history.slice(0, 5)

  const handleCopy = async (shortCode) => {
    const ok = await copyToClipboard(`${baseUrl}/${shortCode}`)
    if (ok) toast.success('Copied!', { id: 'hist-copy' })
  }

  return (
    <div className="card anim-fade-up" style={{ animationDelay: '0.08s', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <History size={16} color="#6366f1" />
          <span style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>
            Recent Links
          </span>
          <span className="badge badge-indigo">{history.length}</span>
        </div>
        <button id="clear-history-btn" onClick={onClear} className="btn-secondary"
          style={{ fontSize: '0.78rem', padding: '0.3rem 0.75rem', gap: '0.3rem' }}>
          <Trash2 size={12} /> Clear all
        </button>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table className="history-table">
          <thead>
            <tr>
              <th className="history-th">Short Link</th>
              <th className="history-th">Original URL</th>
              <th className="history-th">Created</th>
              <th className="history-th" style={{ textAlign: 'right' }}></th>
            </tr>
          </thead>
          <tbody>
            {rows.map(entry => {
              const shortUrl = `${baseUrl}/${entry.shortCode}`
              const original = entry.originalUrl || entry.longUrl || ''
              return (
                <tr key={entry.shortCode} className="history-tr">
                  <td className="history-td">
                    <a href={shortUrl} target="_blank" rel="noopener noreferrer"
                      style={{ color: '#6366f1', fontWeight: 600, fontSize: '0.875rem', textDecoration: 'none' }}>
                      /{entry.shortCode}
                    </a>
                  </td>
                  <td className="history-td">
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', display: 'block', maxWidth: 260, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {original}
                    </span>
                  </td>
                  <td className="history-td">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                      <Clock size={11} />{relativeTime(entry.savedAt)}
                    </span>
                  </td>
                  <td className="history-td" style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.375rem', justifyContent: 'flex-end' }}>
                      <button onClick={() => handleCopy(entry.shortCode)} className="btn-icon"
                        style={{ width: 28, height: 28 }} title="Copy" aria-label="Copy short URL">
                        <Copy size={12} />
                      </button>
                      <button onClick={() => onRemove(entry.shortCode)} className="btn-icon"
                        style={{ width: 28, height: 28 }} title="Remove" aria-label="Remove entry">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Show more */}
      {history.length > 5 && (
        <button id="toggle-history-btn" onClick={() => setExpanded(!expanded)}
          style={{
            width: '100%', padding: '0.75rem', display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '0.375rem',
            background: 'none', border: 'none', borderTop: '1px solid var(--border)',
            cursor: 'pointer', color: '#6366f1', fontWeight: 600, fontSize: '0.8125rem',
          }}>
          {expanded
            ? <><ChevronUp size={14} /> Show less</>
            : <><ChevronDown size={14} /> Show {history.length - 5} more</>}
        </button>
      )}
    </div>
  )
}

export default HistoryList
