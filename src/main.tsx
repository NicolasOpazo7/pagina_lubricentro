import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Archivo con ejes de peso y ancho (62 %–125 %): una sola familia para todo el sitio
import '@fontsource-variable/archivo/wdth.css'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
