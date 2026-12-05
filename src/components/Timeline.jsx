// Timeline.jsx
// Línea de tiempo vertical con experiencias laborales.
// Recibe la lista completa por props y dibuja un elemento por experiencia con .map().

// Props:
// - experiencias: arreglo de objetos con { id, persona, cargo, empresa, periodo, descripcion }.
export default function Timeline({ experiencias }) {
  return (
    // <ol> (lista ordenada) porque en una línea de tiempo el orden importa.
    // La línea vertical y los puntos se dibujan con CSS (ver .timeline en global.css).
    <ol className="timeline">
      {/* map: convierte cada experiencia del arreglo (prop "experiencias") en un <li>.
          "key" usa el id para que React identifique cada elemento. */}
      {experiencias.map((experiencia) => (
        <li key={experiencia.id} className="timeline__item">
          <p className="timeline__periodo">{experiencia.periodo}</p>
          <h3>
            {experiencia.cargo} · {experiencia.empresa}
          </h3>
          <p className="timeline__persona">{experiencia.persona}</p>
          <p className="timeline__descripcion">{experiencia.descripcion}</p>
        </li>
      ))}
    </ol>
  )
}
