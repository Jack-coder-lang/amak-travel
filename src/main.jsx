import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Suppress benign AbortError from media play() being interrupted by pause()
// See: https://goo.gl/LdLk22
window.addEventListener('unhandledrejection', (event) => {
  try {
    const reason = event.reason
    if (reason && reason.name === 'AbortError' && /play/i.test(reason.message || '')) {
      // prevent the browser from logging this as an uncaught rejection
      event.preventDefault()
      return
    }
  } catch (e) {
    // fallthrough to default handling
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
