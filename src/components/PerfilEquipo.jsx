// PerfilEquipo.jsx
// Sección de perfil del inicio: imagen del equipo, nombres y descripción.
// Debajo del texto muestra lo que se le pase como hijos (children), en este caso los botones.

// Props:
// - imagen:      ruta de la imagen (está en /public).
// - imagenAlt:   texto alternativo de la imagen, para accesibilidad.
// - nombres:     nombres del equipo, se muestran como título.
// - descripcion: párrafo que presenta al equipo.
// - children:    lo que va entre <PerfilEquipo> y </PerfilEquipo> (los botones de acción).
export default function PerfilEquipo({ imagen, imagenAlt, nombres, descripcion, children }) {
  return (
    <section className="seccion perfil">
      {/* Props "imagen" e "imagenAlt". width/height evitan que la página salte al cargar la imagen */}
      <img className="perfil__imagen" src={imagen} alt={imagenAlt} width="400" height="400" />

      <div>
        {/* Prop "nombres" */}
        <h2>{nombres}</h2>
        {/* Prop "descripcion" */}
        <p className="perfil__descripcion">{descripcion}</p>
        {/* Prop "children": solo se dibuja el contenedor si llegaron hijos */}
        {children && <div className="perfil__acciones">{children}</div>}
      </div>
    </section>
  )
}
