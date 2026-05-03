import { AlertCircle } from 'lucide-react'

const ErrorMessage = ({ message }) => {
  if (!message) return null
  return (
    <div className="error-box anim-fade-in" role="alert">
      <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
      <span>{message}</span>
    </div>
  )
}

export default ErrorMessage
