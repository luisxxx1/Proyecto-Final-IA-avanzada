// ProjectCard.jsx
// Tarjeta de un proyecto en la lista. Muestra solo los 5 atributos principales;
// el resto (autor, id y repositorio) se ve en el Sidebar al pulsar "Ver detalle".

// Props:
// - nombre, descripcion, tecnologia, categoria, anio: datos que se muestran en la tarjeta.
// - onVerDetalle: función que entrega la página; se ejecuta al pulsar "Ver detalle".
export default function ProjectCard({ nombre, descripcion, tecnologia, categoria, anio, onVerDetalle }) {
  return (
    <article className="project-card">
      <div className="project-card__etiquetas">
        {/* Props "categoria" y "anio" */}
        <span className="etiqueta">{categoria}</span>
        <span className="project-card__anio">{anio}</span>
      </div>

      {/* Props "nombre" y "descripcion" */}
      <h3>{nombre}</h3>
      <p className="project-card__descripcion">{descripcion}</p>

      {/* Prop "tecnologia" */}
      <p className="project-card__tecnologia">
        <strong>Tecnología:</strong> {tecnologia}
      </p>

      {/* Prop "onVerDetalle": la tarjeta no sabe abrir el Sidebar, solo avisa a la página */}
      <button type="button" className="boton boton--secundario" onClick={onVerDetalle}>
        Ver detalle
      </button>
    </article>
  )
}
