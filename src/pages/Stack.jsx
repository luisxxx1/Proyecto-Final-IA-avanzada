// Stack.jsx
// Página del stack tecnológico y estudios (ruta "/stack").
// Todos los datos salen de src/data/stack.js y se pasan por props a TechCard y Timeline.

import Header from '../components/Header.jsx'
import TechCard from '../components/TechCard.jsx'
import Timeline from '../components/Timeline.jsx'
import { tecnologias, herramientasIA, estudios, experiencias } from '../data/stack.js'

export default function Stack() {
  return (
    <>
      <Header
        titulo="Stack tecnológico y estudios"
        subtitulo="Las tecnologías que usamos, nuestra formación y experiencia laboral."
      />

      {/* 1. Stack implementado: una TechCard por tecnología */}
      <section className="seccion">
        <h2 className="seccion__titulo">Stack implementado</h2>
        <div className="tech-grid">
          {/* map: convierte cada tecnología en una tarjeta; sus datos viajan como props */}
          {tecnologias.map((tecnologia) => (
            <TechCard
              key={tecnologia.id}
              logo={tecnologia.logo}
              nombre={tecnologia.nombre}
              descripcion={tecnologia.descripcion}
            />
          ))}
        </div>
      </section>

      {/* 2. Herramientas de IA: reutilizamos TechCard, ahora con la prop opcional "etiqueta" */}
      <section className="seccion">
        <h2 className="seccion__titulo">Herramientas de IA utilizadas</h2>
        <div className="tech-grid tech-grid--ancho">
          {herramientasIA.map((herramienta) => (
            <TechCard
              key={herramienta.id}
              logo={herramienta.logo}
              nombre={herramienta.nombre}
              descripcion={herramienta.descripcion}
              etiqueta={herramienta.etiqueta}
            />
          ))}
        </div>
      </section>

      {/* 3. Estudios: <dl> es una lista de pares "dato: valor" */}
      <section className="seccion">
        <h2 className="seccion__titulo">Estudios</h2>
        <dl className="estudios">
          <div>
            <dt>Institución</dt>
            <dd>{estudios.institucion}</dd>
          </div>
          <div>
            <dt>Carrera</dt>
            <dd>{estudios.carrera}</dd>
          </div>
          <div>
            <dt>Semestre</dt>
            <dd>{estudios.semestre}</dd>
          </div>
        </dl>
      </section>

      {/* 4. Experiencia laboral: el componente Timeline recibe el arreglo completo por props */}
      <section className="seccion">
        <h2 className="seccion__titulo">Experiencia laboral</h2>
        <Timeline experiencias={experiencias} />
      </section>
    </>
  )
}
