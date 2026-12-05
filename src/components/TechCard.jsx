// TechCard.jsx
// Tarjeta reutilizable para una tecnología o herramienta: logo, nombre y descripción.
// La usa la página Stack dos veces: para el stack implementado y para las herramientas de IA.

// Props:
// - logo:        URL de la imagen del logo.
// - nombre:      nombre de la tecnología.
// - descripcion: para qué la usamos.
// - etiqueta:    (opcional) texto corto encima del nombre, por ejemplo "IA del chat".
export default function TechCard({ logo, nombre, descripcion, etiqueta }) {
  return (
    <article className="tech-card">
      {/* Prop "logo". alt="" porque el nombre ya aparece escrito al lado: así el lector
          de pantalla no repite "Java, Java". loading="lazy" carga la imagen solo cuando se ve. */}
      <img className="tech-card__logo" src={logo} alt="" width="56" height="56" loading="lazy" />

      <div>
        {/* Prop "etiqueta": es opcional, solo se muestra si llega */}
        {etiqueta && <span className="etiqueta">{etiqueta}</span>}
        {/* Prop "nombre" */}
        <h3>{nombre}</h3>
        {/* Prop "descripcion" */}
        <p>{descripcion}</p>
      </div>
    </article>
  )
}
