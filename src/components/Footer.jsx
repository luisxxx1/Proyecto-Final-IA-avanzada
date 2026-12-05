// Footer.jsx
// Pie de página con el resumen del portafolio: autores, institución, año y enlaces.
// Toma los datos de perfil.js para no escribir nombres ni enlaces a mano aquí.

import perfil from '../data/perfil.js'
import SocialLink from './SocialLink.jsx'

export default function Footer() {
  const { autores, institucion, anio } = perfil

  // Une los nombres: "Luis Quiñones y Carlos Valencia".
  const nombres = autores.map((autor) => autor.nombre).join(' y ')

  return (
    <footer className="footer">
      <div className="contenedor">
        <div className="footer__grid">
          {/* Columna 1: de qué trata el sitio */}
          <section>
            <h2>{perfil.titulo}</h2>
            <p>
              Proyecto de {nombres}, estudiantes de la {institucion.nombre} ({institucion.sigla}).
            </p>
          </section>

          {/* Columna 2: redes de cada autor y sitio de la universidad */}
          <section>
            <h2>Enlaces</h2>
            <ul className="footer__enlaces">
              {autores.map((autor) => (
                <li key={autor.nombre} className="footer__autor">
                  <span>{autor.nombre}:</span>
                  {/* Reutilizamos SocialLink; la prop "compacto" lo hace más pequeño para el pie */}
                  {autor.redes.map((enlace) => (
                    <SocialLink
                      key={enlace.red}
                      red={enlace.red}
                      url={enlace.url}
                      persona={autor.nombre}
                      compacto
                    />
                  ))}
                </li>
              ))}
              <li>
                {/* target="_blank" abre otra pestaña; rel="noopener noreferrer" es por seguridad */}
                <a href={institucion.sitioWeb} target="_blank" rel="noopener noreferrer">
                  Sitio web {institucion.sigla}
                </a>
              </li>
            </ul>
          </section>
        </div>

        {/* Línea final con año y créditos */}
        <p className="footer__creditos">
          © {anio} {nombres} · {institucion.sigla}
        </p>
      </div>
    </footer>
  )
}
