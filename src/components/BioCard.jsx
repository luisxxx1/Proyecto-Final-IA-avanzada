// BioCard.jsx
// Tarjeta pequeña para un dato de la biografía (por ejemplo "Formación" o "Metas").
// No guarda datos propios: todo lo recibe por props, así sirve para cualquier tarjeta.

// Props:
// - icono:  emoji que acompaña al título.
// - titulo: encabezado de la tarjeta.
// - texto:  descripción corta.
export default function BioCard({ icono, titulo, texto }) {
  return (
    <article className="bio-card">
      {/* Prop "icono": aria-hidden porque es decorativo y el lector de pantalla no debe leerlo */}
      <span className="bio-card__icono" aria-hidden="true">
        {icono}
      </span>
      {/* Prop "titulo" */}
      <h3>{titulo}</h3>
      {/* Prop "texto" */}
      <p>{texto}</p>
    </article>
  )
}
