const Spinner = ({ size = 20, color = 'currentColor', className = '' }) => (
  <svg className={`anim-spin ${className}`} width={size} height={size}
    viewBox="0 0 24 24" fill="none" role="status" aria-label="Loading">
    <circle cx="12" cy="12" r="10" stroke={color} strokeOpacity="0.2" strokeWidth="3" />
    <path d="M12 2a10 10 0 0 1 10 10" stroke={color} strokeWidth="3" strokeLinecap="round" />
  </svg>
)

export default Spinner
