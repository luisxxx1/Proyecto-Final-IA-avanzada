// BotonAccion.jsx
// Botón de llamada a la acción ("Ver proyectos", "Contáctanos") que lleva a otra página.
// Usa Link de React Router en lugar de <a> para cambiar de página sin recargar el sitio.

import { Link } from 'react-router-dom'

// Props:
// - texto:    lo que dice el botón.
// - ruta:     página a la que lleva (por ejemplo "/proyectos").
// - variante: estilo del botón: 'primario' (relleno) o 'secundario' (solo borde).
export default function BotonAccion({ texto, ruta, variante = 'primario' }) {
  return (
    // Prop "ruta" va en "to"; prop "variante" arma la clase CSS (boton--primario o boton--secundario).
    <Link to={ruta} className={`boton boton--${variante}`}>
      {/* Prop "texto" */}
      {texto}
    </Link>
  )
}
