import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Spinner from './components/Spinner'
import useDarkMode from './hooks/useDarkMode'

const HomePage      = lazy(() => import('./pages/HomePage'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'))
const RedirectPage  = lazy(() => import('./pages/RedirectPage'))
const NotFoundPage  = lazy(() => import('./pages/NotFoundPage'))

const PageLoader = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', gap: '0.875rem' }}>
    <Spinner size={32} color="#6366f1" />
    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Loading…</p>
  </div>
)

function App() {
  const { isDark, toggle } = useDarkMode()

  return (
    <BrowserRouter>
      {/* Animated background */}
      <div className="bg-blobs" aria-hidden="true" />

      {/* Toast config */}
      <Toaster position="top-right" toastOptions={{
        duration: 3500,
        style: {
          background: isDark ? '#1e293b' : '#ffffff',
          color: isDark ? '#f1f5f9' : '#0f172a',
          border: isDark ? '1px solid #1e2a42' : '1px solid #e2e8f0',
          borderRadius: '0.875rem',
          fontSize: '0.875rem',
          fontFamily: "'Inter', system-ui, sans-serif",
          boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.5)' : '0 8px 32px rgba(0,0,0,0.1)',
        },
        success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
        error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
      }} />

      <Navbar isDark={isDark} toggleDark={toggle} />

      <main style={{ minHeight: 'calc(100vh - 60px - 56px)', position: 'relative', zIndex: 1 }}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/"          element={<HomePage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/:shortCode" element={<RedirectPage />} />
            <Route path="*"          element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <footer style={{
        position: 'relative', zIndex: 1, textAlign: 'center', padding: '1.25rem',
        borderTop: '1px solid var(--border)', fontSize: '0.8125rem', color: 'var(--text-muted)',
        fontFamily: "'Inter', system-ui, sans-serif",
      }}>
        Built with ⚡ by{' '}
        <span className="gradient-text" style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>
          SnipURL
        </span>
        {' '}· {new Date().getFullYear()}
      </footer>
    </BrowserRouter>
  )
}

export default App
