import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import StudyGuide from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StudyGuide />
  </StrictMode>,
)
