import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    title: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // You need to configure these values in your EmailJS dashboard
      await emailjs.sendForm(
        "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
        "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
        form.current!,
        "YOUR_PUBLIC_KEY" // Replace with your EmailJS public key
      );

      setSubmitStatus("success");
      setFormData({ title: "", email: "", message: "" });
    } catch (error) {
      console.error("Email send failed:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-page-section">
      <div className="contact-page-header">
        <h2 className="page-title">Nous contacter</h2>
      </div>

      <div className="school-info-section">
        <div className="school-card">
          <h3 className="contact-school-name">Esocay® Hainaut</h3>
          <p className="school-description">
            L'école de Sophrologie Caycédienne du Hainaut
          </p>

          <div className="address-section">
            <h4 className="address-title">📍 Siège social</h4>
            <div className="address-details">
              <p>Rue des Boraines 66</p>
              <p>7301 Hornu</p>
              <p>Belgique</p>
            </div>
          </div>
        </div>
      </div>

      <div className="team-contacts-section">
        <h3 className="team-contacts-title">Équipe pédagogique</h3>

        <div className="team-image">
          <img
            src="https://www.esocayhainaut.net/wp-content/uploads/2017/09/IMG_7334-768x576.jpg"
            alt="Équipe pédagogique Esocay Hainaut - Formation en Sophrologie Caycédienne"
            className="team-photo"
          />
        </div>

        <div className="team-contacts-grid">
          <div className="team-contact-card">
            <h4 className="team-contact-name">Annie Lovrix</h4>
            <p className="team-contact-title">Kinésithérapeute</p>
            <div className="team-contact-details">
              <a href="tel:0032475919599" className="team-phone-link">
                +32 475 91 95 99
              </a>
            </div>
          </div>

          <div className="team-contact-card">
            <h4 className="team-contact-name">Anne Descamps</h4>
            <p className="team-contact-title">Logopède</p>
            <div className="team-contact-details">
              <a href="tel:0032657799927" className="team-phone-link">
                +32 65 77 99 27
              </a>
              <a href="tel:0032472636607" className="team-phone-link">
                +32 472 63 66 07
              </a>
            </div>
          </div>

          <div className="team-contact-card">
            <h4 className="team-contact-name">Barbara Heymans</h4>
            <p className="team-contact-title">Enseignante</p>
            <div className="team-contact-details">
              <a href="tel:+33680657217" className="team-phone-link">
                +33 680 65 72 17
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="contact-form-section">
        <div className="form-card">
          <h3 className="form-title">📝 Envoyez-nous un message</h3>
          <p className="form-description">
            Vous avez une question spécifique ? Contactez-nous directement via
            ce formulaire.
          </p>

          <form ref={form} onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Votre email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="votre.email@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Objet *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Sujet de votre message"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className="form-textarea"
                placeholder="Votre message..."
                rows={6}
                required
              />
            </div>

            <button
              type="submit"
              className="form-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
            </button>

            {submitStatus === "success" && (
              <div className="form-message success">
                ✅ Message envoyé avec succès ! Nous vous répondrons bientôt.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="form-message error">
                ❌ Erreur lors de l'envoi. Veuillez réessayer ou nous contacter
                directement.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
