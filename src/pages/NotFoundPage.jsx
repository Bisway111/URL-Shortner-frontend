import { Link } from 'react-router-dom'
import { Home, BarChart2 } from 'lucide-react'

const NotFoundPage = () => (
  <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
    <div className="card anim-scale-in" style={{ padding: '3rem 2.5rem', textAlign: 'center', maxWidth: 380, width: '100%' }}>
      <div className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '5rem', lineHeight: 1, marginBottom: '1rem' }}>
        404
      </div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
        Page Not Found
      </h1>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/" id="not-found-home" className="btn-primary" style={{ textDecoration: 'none', padding: '0.7rem 1.5rem', borderRadius: '0.75rem', fontSize: '0.9rem' }}>
          <Home size={15} /> Go Home
        </Link>
        <Link to="/analytics" id="not-found-analytics" className="btn-secondary" style={{ textDecoration: 'none', padding: '0.7rem 1.25rem', borderRadius: '0.75rem', fontSize: '0.9rem' }}>
          <BarChart2 size={15} /> Analytics
        </Link>
      </div>
    </div>
  </div>
)

export default NotFoundPage
