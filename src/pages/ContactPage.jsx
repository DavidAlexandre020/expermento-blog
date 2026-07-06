import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main className="simple-page">
      <PageHero
        kicker="Fala connosco"
        title="Contacto"
        lead="Press, parcerias ou sugestões de empresas para futuros episódios."
      />
      <div className="page-inner page-section">
        <div className="contact-grid">
          <div className="page-reveal">
            <h2 className="contact-block__title">Email</h2>
            <p className="contact-block__text">
              <a href="mailto:hello@acquired.example">hello@acquired.example</a>
            </p>
            <h2 className="contact-block__title">Press</h2>
            <p className="contact-block__text">
              <a href="mailto:press@acquired.example">press@acquired.example</a>
            </p>
          </div>
          <form className="contact-form page-reveal" onSubmit={handleSubmit}>
            <label className="contact-form__label" htmlFor="contact-name">
              Nome
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              className="contact-form__input"
              required
              autoComplete="name"
            />
            <label className="contact-form__label" htmlFor="contact-email">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              className="contact-form__input"
              required
              autoComplete="email"
            />
            <label className="contact-form__label" htmlFor="contact-msg">
              Mensagem
            </label>
            <textarea
              id="contact-msg"
              name="message"
              className="contact-form__textarea"
              rows={5}
              required
            />
            <button type="submit" className="btn-pill btn-pill--dark contact-form__submit">
              Enviar
            </button>
            {sent ? (
              <p className="contact-form__thanks" role="status">
                Obrigado pela mensagem. Responderemos em breve.
              </p>
            ) : null}
          </form>
        </div>
        <p className="page-back page-reveal">
          <Link to="/">← Voltar à página inicial</Link>
        </p>
      </div>
    </main>
  );
}
