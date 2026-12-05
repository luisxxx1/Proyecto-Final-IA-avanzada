// Home.jsx
// Página de inicio (ruta "/"): presentación y biografía del equipo.
// No tiene textos escritos a mano: todo sale de src/data/perfil.js y se pasa
// por props a componentes pequeños (Header, PerfilEquipo, BotonAccion, BioCard, SocialLink).
// El Navbar y el Footer no se ponen aquí porque App.jsx ya los muestra en todas las páginas.

import perfil from '../data/perfil.js'
import Header from '../components/Header.jsx'
import PerfilEquipo from '../components/PerfilEquipo.jsx'
import BotonAccion from '../components/BotonAccion.jsx'
import BioCard from '../components/BioCard.jsx'
import SocialLink from '../components/SocialLink.jsx'

export default function Home() {
  // Sacamos de perfil.js solo lo que usa esta página.
  const { tituloBanner, lema, equipo, acciones, biografia, autores } = perfil

  // "Luis Quiñones & Carlos Valencia", armado a partir de la lista de autores.
  const nombres = autores.map((autor) => autor.nombre).join(' & ')

  return (
    <>
      {/* 1. Banner de presentación: el Header con la prop "destacado" se ve como banner */}
      <Header titulo={tituloBanner} subtitulo={lema} destacado />

      {/* 2. Perfil: imagen, nombres y descripción llegan por props.
             Los botones van como children, entre la etiqueta de apertura y la de cierre. */}
      <PerfilEquipo
        imagen={equipo.imagen}
        imagenAlt={equipo.imagenAlt}
        nombres={nombres}
        descripcion={equipo.descripcion}
      >
        {acciones.map((accion) => (
          // Props de cada botón: texto, ruta (a dónde navega) y variante (estilo).
          <BotonAccion
            key={accion.ruta}
            texto={accion.texto}
            ruta={accion.ruta}
            variante={accion.variante}
          />
        ))}
      </PerfilEquipo>

      {/* 3. Biografía: una BioCard por cada elemento del arreglo */}
      <section className="seccion">
        <h2 className="seccion__titulo">Biografía</h2>
        <div className="bio-grid">
          {biografia.map((item) => (
            // Props: icono, titulo y texto de cada tarjeta.
            <BioCard key={item.id} icono={item.icono} titulo={item.titulo} texto={item.texto} />
          ))}
        </div>
      </section>

      {/* 4. Redes sociales: un bloque por autor con sus enlaces */}
      <section className="seccion">
        <h2 className="seccion__titulo">Redes sociales</h2>
        <div className="redes-grid">
          {autores.map((autor) => (
            <div key={autor.nombre} className="redes-autor">
              <h3>{autor.nombre}</h3>
              <ul className="redes-autor__lista">
                {autor.redes.map((enlace) => (
                  <li key={enlace.red}>
                    {/* Props: red (elige el ícono), url y persona (para accesibilidad) */}
                    <SocialLink red={enlace.red} url={enlace.url} persona={autor.nombre} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
