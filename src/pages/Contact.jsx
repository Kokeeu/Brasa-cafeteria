import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) { setError("Todos los campos son obligatorios."); return; }
    if (!/^[^s@]+@[^s@]+.[^s@]+$/.test(form.email)) { setError("Correo electronico invalido."); return; }
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };
  return (
    <section className="contact">
      <div className="contact__grid">
        <div className="contact__intro">
          <h1 className="contact__title">Contacto</h1>
          <p className="contact__sub">Para pedidos, colaboraciones o cualquier cosa. Respondemos en dos dias laborables.</p>
          <div className="contact__details">
            <div className="contact__detail"><span className="contact__detail-label">Estudio</span><span className="contact__detail-value">12 Langgatan, Estocolmo</span></div>
            <div className="contact__detail"><span className="contact__detail-label">Correo</span><span className="contact__detail-value">hola@brasacoffee.se</span></div>
            <div className="contact__detail"><span className="contact__detail-label">Horario</span><span className="contact__detail-value">Lun-Vie, 09:00-17:00 CET</span></div>
          </div>
        </div>
        <form className="contact__form" onSubmit={handleSubmit}>
          {sent ? (
            <div className="contact__success">
              <h2>Mensaje recibido.</h2>
              <p>Nos pondremos en contacto pronto.</p>
              <button type="button" className="contact__reset" onClick={() => setSent(false)}>Enviar otro mensaje</button>
            </div>
          ) : (
            <>
              <div className="contact__field">
                <input id="name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="Nombre" className="contact__input" autoComplete="name" />
              </div>
              <div className="contact__field">
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Correo" className="contact__input" autoComplete="email" />
              </div>
              <div className="contact__field">
                <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Mensaje" className="contact__input contact__input--area" />
              </div>
              {error && <p className="contact__error">{error}</p>}
              <button type="submit" className="contact__submit">Enviar mensaje</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
export default Contact;