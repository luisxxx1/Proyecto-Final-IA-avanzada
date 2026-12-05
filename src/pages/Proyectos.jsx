// Proyectos.jsx
// Página de proyectos (ruta "/proyectos").
// 1. Carga los proyectos desde una API simulada (Promesa + useEffect).
// 2. Los filtra por categoría y tecnología.
// 3. Muestra 10 por página como tarjetas (ProjectCard), con paginación.
// 4. Abre un panel lateral (Sidebar) con el detalle del proyecto elegido.

import { useEffect, useState } from 'react'
import Header from '../components/Header.jsx'
import Filtros from '../components/Filtros.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Paginacion from '../components/Paginacion.jsx'
import Sidebar from '../components/Sidebar.jsx'
import { obtenerProyectos } from '../services/proyectosService.js'

// Cuántas tarjetas se muestran en cada página.
const PROYECTOS_POR_PAGINA = 10

// Filtros vacíos: se usan al entrar a la página y al pulsar "Limpiar filtros".
const FILTROS_VACIOS = { categoria: '', tecnologia: '' }

export default function Proyectos() {
  // ---------- Estado ----------
  // Datos que llegan de la API simulada.
  const [proyectos, setProyectos] = useState([])
  // true mientras esperamos la respuesta; sirve para mostrar "Cargando...".
  const [cargando, setCargando] = useState(true)
  // Mensaje de error si la carga falla.
  const [error, setError] = useState('')

  // Lo que el usuario elige o escribe en el formulario, todavía SIN aplicar.
  const [formulario, setFormulario] = useState(FILTROS_VACIOS)
  // Filtros que SÍ se aplican a la lista. Solo cambian al pulsar "Filtrar".
  // Están separados para que la lista no cambie mientras el usuario escribe.
  const [filtros, setFiltros] = useState(FILTROS_VACIOS)

  const [paginaActual, setPaginaActual] = useState(1)
  // Proyecto abierto en el Sidebar (null = panel cerrado).
  const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null)

  // ---------- Carga de datos ----------
  // useEffect con [] se ejecuta una sola vez, cuando la página aparece.
  useEffect(() => {
    // "activo" evita guardar datos si el usuario sale de la página antes de que lleguen.
    let activo = true

    obtenerProyectos()
      .then((datos) => {
        if (activo) setProyectos(datos)
      })
      .catch(() => {
        if (activo) setError('No se pudieron cargar los proyectos. Intenta de nuevo más tarde.')
      })
      .finally(() => {
        if (activo) setCargando(false)
      })

    // Función de limpieza: React la ejecuta cuando la página desaparece.
    return () => {
      activo = false
    }
  }, [])

  // ---------- Cálculos (se repiten en cada render, a partir del estado) ----------

  // Opciones del <select>, sacadas de los mismos datos:
  // - map: crea un arreglo solo con la categoría de cada proyecto.
  // - new Set: elimina las categorías repetidas.
  // - sort: las ordena alfabéticamente.
  const categorias = [...new Set(proyectos.map((proyecto) => proyecto.categoria))].sort()

  // Texto de búsqueda en minúsculas y sin espacios sobrantes, para comparar sin importar mayúsculas.
  const textoBuscado = filtros.tecnologia.trim().toLowerCase()

  // filter: crea un arreglo nuevo solo con los proyectos que cumplen AMBOS filtros.
  // No modifica el arreglo original, así "Limpiar filtros" puede volver a mostrar todos.
  const proyectosFiltrados = proyectos.filter((proyecto) => {
    // Categoría vacía = "Todas".
    const cumpleCategoria = filtros.categoria === '' || proyecto.categoria === filtros.categoria
    // includes('') siempre es true, así que un campo vacío no filtra nada.
    const cumpleTecnologia = proyecto.tecnologia.toLowerCase().includes(textoBuscado)
    return cumpleCategoria && cumpleTecnologia
  })

  // Paginación: con 22 proyectos y 10 por página → Math.ceil(2.2) = 3 páginas.
  const totalPaginas = Math.ceil(proyectosFiltrados.length / PROYECTOS_POR_PAGINA)
  // Posición del primer proyecto de la página actual (página 1 → 0, página 2 → 10...).
  const inicio = (paginaActual - 1) * PROYECTOS_POR_PAGINA
  // slice(inicio, fin): copia solo los 10 proyectos de esta página (el "fin" no se incluye).
  const proyectosPagina = proyectosFiltrados.slice(inicio, inicio + PROYECTOS_POR_PAGINA)

  // ---------- Acciones ----------

  // Botón "Filtrar": pasa lo del formulario a los filtros aplicados y vuelve a la página 1.
  function aplicarFiltros() {
    setFiltros(formulario)
    setPaginaActual(1)
  }

  // Botón "Limpiar filtros": deja todo como al entrar.
  function limpiarFiltros() {
    setFormulario(FILTROS_VACIOS)
    setFiltros(FILTROS_VACIOS)
    setPaginaActual(1)
  }

  // Cambiar de página y subir al inicio, para que el usuario vea las tarjetas nuevas.
  function cambiarPagina(numero) {
    setPaginaActual(numero)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ---------- Vista ----------
  return (
    <>
      <Header titulo="Proyectos" subtitulo="Trabajos que hemos desarrollado." />

      {/* Mientras llegan los datos: mensaje de carga. role="status" lo anuncia en lectores de pantalla */}
      {cargando && (
        <p className="estado" role="status">
          Cargando...
        </p>
      )}

      {error && (
        <p className="estado estado--error" role="alert">
          {error}
        </p>
      )}

      {/* Cuando ya cargó sin errores: filtros, lista y paginación */}
      {!cargando && !error && (
        <>
          <Filtros
            categorias={categorias}
            categoria={formulario.categoria}
            tecnologia={formulario.tecnologia}
            // "...anterior" copia los valores que ya había y solo cambia el campo indicado.
            onCambiarCategoria={(valor) => setFormulario((anterior) => ({ ...anterior, categoria: valor }))}
            onCambiarTecnologia={(valor) => setFormulario((anterior) => ({ ...anterior, tecnologia: valor }))}
            onFiltrar={aplicarFiltros}
            onLimpiar={limpiarFiltros}
          />

          {proyectosFiltrados.length === 0 ? (
            <p className="estado">No hay proyectos que coincidan con los filtros.</p>
          ) : (
            <>
              {/* Resumen, por ejemplo: "Mostrando 11–20 de 22 proyectos" */}
              <p className="proyectos__resumen">
                Mostrando {inicio + 1}–{inicio + proyectosPagina.length} de {proyectosFiltrados.length}{' '}
                proyectos
              </p>

              <div className="proyectos-grid">
                {/* map: convierte cada proyecto de la página en una tarjeta.
                    "key" ayuda a React a identificar cada tarjeta al volver a dibujar. */}
                {proyectosPagina.map((proyecto) => (
                  <ProjectCard
                    key={proyecto.id}
                    nombre={proyecto.nombre}
                    descripcion={proyecto.descripcion}
                    tecnologia={proyecto.tecnologia}
                    categoria={proyecto.categoria}
                    anio={proyecto.anio}
                    onVerDetalle={() => setProyectoSeleccionado(proyecto)}
                  />
                ))}
              </div>

              <Paginacion
                paginaActual={paginaActual}
                totalPaginas={totalPaginas}
                onCambiarPagina={cambiarPagina}
              />
            </>
          )}
        </>
      )}

      {/* El Sidebar solo existe cuando hay un proyecto elegido; al cerrarlo vuelve a null */}
      {proyectoSeleccionado && (
        <Sidebar proyecto={proyectoSeleccionado} onCerrar={() => setProyectoSeleccionado(null)} />
      )}
    </>
  )
}
