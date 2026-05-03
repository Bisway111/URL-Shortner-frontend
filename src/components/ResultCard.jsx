import { useState } from 'react'
import { Copy, Check, ExternalLink, QrCode, Download, RefreshCw } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import toast from 'react-hot-toast'
import { copyToClipboard } from '../utils/clipboard'

const ResultCard = ({ result, onReset }) => {
  const [copied, setCopied] = useState(false)
  const [showQr, setShowQr] = useState(false)

  if (!result) return null

  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
  // Backend ShortenResponse may return shortUrl or we build it from shortCode
  const shortUrl = result.shortUrl || `${baseUrl}/${result.shortCode}`
  // Backend ShortenResponse uses originalUrl field
  const originalUrl = result.originalUrl || result.longUrl || ''

  const handleCopy = async () => {
    const ok = await copyToClipboard(shortUrl)
    if (ok) {
      setCopied(true)
      toast.success('Copied to clipboard!')
      setTimeout(() => setCopied(false), 2500)
    } else {
      toast.error('Failed to copy')
    }
  }

  const handleDownloadQr = () => {
    const svg = document.getElementById('qr-svg-el')
    if (!svg) return
    const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url
    a.download = `qr-${result.shortCode}.svg`; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="card anim-scale-in" style={{ padding: '1.75rem' }}>
      {/* Success badge */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <span className="badge badge-green">✓ Short link created</span>
        <button id="shorten-another-btn" onClick={onReset} className="btn-secondary"
          style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', gap: '0.3rem' }}>
          <RefreshCw size={13} /> New
        </button>
      </div>

      {/* Short URL row */}
      <div style={{ marginBottom: '1rem' }}>
        <p className="section-label">Your short link</p>
        <div className="result-url-row">
          <a id="short-url-link" href={shortUrl} target="_blank" rel="noopener noreferrer"
            style={{ flex: 1, fontWeight: 700, fontSize: '1.05rem', color: '#6366f1', textDecoration: 'none', wordBreak: 'break-all' }}>
            {shortUrl}
          </a>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer"
            className="btn-icon" data-tip="Open in new tab" id="open-btn">
            <ExternalLink size={15} />
          </a>
          <button id="copy-btn" onClick={handleCopy} className="btn-icon"
            data-tip={copied ? 'Copied!' : 'Copy URL'}>
            {copied ? <Check size={15} color="#10b981" /> : <Copy size={15} />}
          </button>
        </div>
      </div>

      {/* Original URL */}
      {originalUrl && (
        <div style={{ marginBottom: '1.25rem', padding: '0.75rem 1rem', background: 'var(--bg-primary)', borderRadius: '0.75rem', border: '1px solid var(--border)' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Original URL</p>
          <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', wordBreak: 'break-all' }}>{originalUrl}</p>
        </div>
      )}

      {/* Action bar */}
      <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap' }}>
        <button id="show-qr-btn" onClick={() => setShowQr(!showQr)} className="btn-secondary"
          style={{ fontSize: '0.8125rem', padding: '0.5rem 1rem' }}>
          <QrCode size={14} /> {showQr ? 'Hide QR' : 'Show QR Code'}
        </button>
      </div>

      {/* QR code */}
      {showQr && (
        <div className="anim-scale-in" style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.875rem' }}>
          <div className="qr-box">
            <QRCodeSVG id="qr-svg-el" value={shortUrl} size={160}
              bgColor="#ffffff" fgColor="#1e1b4b" level="M" includeMargin={false} />
          </div>
          <button id="download-qr-btn" onClick={handleDownloadQr} className="btn-secondary"
            style={{ fontSize: '0.8rem', padding: '0.45rem 1rem' }}>
            <Download size={13} /> Download SVG
          </button>
        </div>
      )}
    </div>
  )
}

export default ResultCard
