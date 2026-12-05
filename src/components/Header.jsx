// Header.jsx
// Encabezado reutilizable que va al inicio de cada página (título y subtítulo).
// Lo usan todas las vistas para que se vean iguales sin repetir el mismo código.

export default function Header({ titulo, subtitulo }) {
  return (
    <header className="encabezado">
      <h1>{titulo}</h1>
      {/* El subtítulo es opcional: solo se muestra si la página lo envía */}
      {subtitulo && <p className="encabezado__subtitulo">{subtitulo}</p>}
    </header>
  )
}
