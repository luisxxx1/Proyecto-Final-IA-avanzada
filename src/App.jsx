// App.jsx
// Componente raíz: arma el esqueleto del sitio (Navbar, contenido, Footer) y define las rutas.

import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Proyectos from './pages/Proyectos.jsx'
import Stack from './pages/Stack.jsx'
import Chat from './pages/Chat.jsx'
import Propuesta from './pages/Propuesta.jsx'

export default function App() {
  return (
    <div className="app">
      {/* Navbar y Footer están fuera de <Routes>, por eso se ven en todas las páginas */}
      <Navbar />

      {/* Solo esta parte cambia al navegar: React Router muestra la página según la URL */}
      <main className="contenedor contenido">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/stack" element={<Stack />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/propuesta" element={<Propuesta />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}
