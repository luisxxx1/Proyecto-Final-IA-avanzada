// main.jsx
// Punto de entrada: monta la aplicación de React dentro del <div id="root"> de index.html.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { PortfolioProvider } from './context/PortfolioContext.jsx'
import App from './App.jsx'
import './styles/global.css'

// Orden de los envoltorios:
// - StrictMode: ayuda a detectar errores comunes durante el desarrollo.
// - BrowserRouter: permite cambiar de página por URL sin recargar el sitio.
// - PortfolioProvider: comparte el estado global (chat y tema) con toda la app.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PortfolioProvider>
        <App />
      </PortfolioProvider>
    </BrowserRouter>
  </StrictMode>,
)
