// Filtros.jsx
// Formulario de filtros de la página Proyectos: un <select> por categoría
// y un campo de texto para buscar por tecnología.
// No guarda estado propio: los valores y las acciones llegan por props desde la página,
// porque es la página la que decide qué proyectos mostrar.

// Props:
// - categorias:          lista de opciones del <select>.
// - categoria:           categoría elegida en el <select>.
// - tecnologia:          texto escrito en el campo de búsqueda.
// - onCambiarCategoria:  se llama cuando el usuario elige otra categoría.
// - onCambiarTecnologia: se llama cada vez que el usuario escribe.
// - onFiltrar:           aplica los filtros (botón "Filtrar" o tecla Enter).
// - onLimpiar:           reinicia los filtros (botón "Limpiar filtros").
export default function Filtros({
  categorias,
  categoria,
  tecnologia,
  onCambiarCategoria,
  onCambiarTecnologia,
  onFiltrar,
  onLimpiar,
}) {
  // Al enviar el formulario: evitamos que el navegador recargue la página y aplicamos los filtros.
  function manejarEnvio(evento) {
    evento.preventDefault()
    onFiltrar()
  }

  return (
    <form className="filtros" onSubmit={manejarEnvio}>
      {/* Filtro 1: categoría. Props "categoria", "categorias" y "onCambiarCategoria" */}
      <div className="filtros__campo">
        <label htmlFor="filtro-categoria">Categoría</label>
        <select
          id="filtro-categoria"
          value={categoria}
          onChange={(evento) => onCambiarCategoria(evento.target.value)}
        >
          {/* Valor vacío = no filtrar por categoría */}
          <option value="">Todas</option>
          {/* map: convierte cada categoría del arreglo en una <option> */}
          {categorias.map((nombreCategoria) => (
            <option key={nombreCategoria} value={nombreCategoria}>
              {nombreCategoria}
            </option>
          ))}
        </select>
      </div>

      {/* Filtro 2: tecnología. Props "tecnologia" y "onCambiarTecnologia" */}
      <div className="filtros__campo">
        <label htmlFor="filtro-tecnologia">Tecnología</label>
        <input
          id="filtro-tecnologia"
          type="text"
          placeholder="Ej: React, Spring Boot, Python"
          value={tecnologia}
          onChange={(evento) => onCambiarTecnologia(evento.target.value)}
        />
      </div>

      <div className="filtros__botones">
        {/* type="submit": este botón envía el formulario, igual que la tecla Enter */}
        <button type="submit" className="boton boton--primario">
          Filtrar
        </button>
        {/* Prop "onLimpiar". type="button" para que no envíe el formulario */}
        <button type="button" className="boton boton--secundario" onClick={onLimpiar}>
          Limpiar filtros
        </button>
      </div>
    </form>
  )
}
