import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Navigation is in-app state (see App.tsx), no router needed for a static
// GitHub Pages deploy. Add react-router here later if URL routes are needed.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
