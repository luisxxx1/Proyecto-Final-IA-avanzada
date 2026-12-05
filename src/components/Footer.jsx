// Footer.jsx
// Pie de página con el resumen del portafolio: autores, institución, año y enlaces.
// Toma los datos de perfil.js para no escribir nombres ni enlaces a mano aquí.

import perfil from '../data/perfil.js'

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

          {/* Columna 2: enlaces de cada autor y de la universidad.
              target="_blank" abre otra pestaña; rel="noopener noreferrer" es por seguridad. */}
          <section>
            <h2>Enlaces</h2>
            <ul className="footer__enlaces">
              {autores.map((autor) => (
                <li key={autor.nombre}>
                  {autor.nombre}:{' '}
                  <a href={autor.github} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>{' '}
                  ·{' '}
                  <a href={autor.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
              ))}
              <li>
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
