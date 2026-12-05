// Home.jsx
// Página de inicio (ruta "/").
// Por ahora solo muestra el encabezado para comprobar que la navegación funciona.

import Header from '../components/Header.jsx'

export default function Home() {
  return (
    <Header
      titulo="Inicio"
      subtitulo="Portafolio académico de Luis Quiñones y Carlos Valencia."
    />
  )
}
