// Propuesta.jsx
// Página de la propuesta de valor (ruta "/propuesta").
// Estructura:
//   1. Header con el título de la página.
//   2. Sección principal: carrusel con lo que aportamos.
//   3. Sección secundaria: 3 tarjetas de servicios (reutiliza BioCard).
//   4. Footer: lo dibuja App.jsx en todas las páginas, por eso no se repite aquí.

import Header from '../components/Header.jsx'
import Carrusel from '../components/Carrusel.jsx'
import BioCard from '../components/BioCard.jsx'
import BotonAccion from '../components/BotonAccion.jsx'
import { diapositivas, servicios } from '../data/propuesta.js'

export default function Propuesta() {
  return (
    <>
      <Header titulo="Propuesta de valor" subtitulo="Lo que aportamos a tu proyecto o negocio." />

      {/* Sección principal: carrusel */}
      <section className="seccion">
        <h2 className="seccion__titulo">¿Qué aportamos?</h2>
        <Carrusel diapositivas={diapositivas} />
      </section>

      {/* Sección secundaria: servicios. BioCard sirve tal cual: icono, título y texto */}
      <section className="seccion">
        <h2 className="seccion__titulo">Nuestros servicios</h2>
        <div className="bio-grid">
          {servicios.map((servicio) => (
            <BioCard key={servicio.id} icono={servicio.icono} titulo={servicio.titulo} texto={servicio.texto} />
          ))}
        </div>
        <div className="propuesta__accion">
          <BotonAccion texto="Cuéntanos tu proyecto" ruta="/chat" />
        </div>
      </section>
    </>
  )
}
