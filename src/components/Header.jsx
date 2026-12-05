// Header.jsx
// Encabezado reutilizable que va al inicio de cada página (título y subtítulo).
// Lo usan todas las vistas para que se vean iguales sin repetir el mismo código.

// Props:
// - titulo:    texto principal (h1).
// - subtitulo: (opcional) texto debajo del título.
// - destacado: (opcional) si es true, se muestra como banner grande. Lo usa la página de inicio.
export default function Header({ titulo, subtitulo, destacado = false }) {
  // Prop "destacado": agrega la clase del banner a la clase base.
  const clases = destacado ? 'encabezado encabezado--destacado' : 'encabezado'

  return (
    <header className={clases}>
      {/* Prop "titulo" */}
      <h1>{titulo}</h1>
      {/* Prop "subtitulo": es opcional, solo se muestra si la página lo envía */}
      {subtitulo && <p className="encabezado__subtitulo">{subtitulo}</p>}
    </header>
  )
}
