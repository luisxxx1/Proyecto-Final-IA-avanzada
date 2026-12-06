// Chat.jsx
// Página del chat con IA (ruta "/chat").
// Tiene dos partes:
//   A. ChatBox: conversación con el asistente (API de Google Gemini).
//   B. ContactForm: formulario para que un cliente nos cuente su proyecto.

import Header from '../components/Header.jsx'
import ChatBox from '../components/ChatBox.jsx'
import ContactForm from '../components/ContactForm.jsx'

export default function Chat() {
  return (
    <>
      <Header titulo="Chat" subtitulo="Conversa con nuestro asistente de inteligencia artificial." />

      <section className="seccion">
        <h2 className="seccion__titulo">Pregúntale a la IA</h2>
        <ChatBox />
      </section>

      <section className="seccion">
        <h2 className="seccion__titulo">Contáctanos</h2>
        <p>¿Tienes un proyecto en mente? Déjanos tus datos y te escribimos.</p>
        <ContactForm />
      </section>
    </>
  )
}
