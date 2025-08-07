import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section contact-section">
          <h3>Nous contacter</h3>
          <div className="contact-info">
            <p className="school-name">
              Esocay® Hainaut, l'école de Sophrologie Caycédienne du Hainaut
            </p>
            <div className="address">
              <p>Rue des Boraines, 66 - 7301 Boussu</p>
              <p>Belgique</p>
            </div>
            <div className="contact-details">
              <p>
                <strong>Annie Lovrix:</strong>
                <a href="tel:0475919599" className="phone-link">
                  +32 475 91 95 99
                </a>
              </p>
              <p>
                <strong>Anne Descamps:</strong>
                <a href="tel:0472636607" className="phone-link">
                  +32 472 63 66 07
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-section location-section">
          <h3>Nous localiser</h3>
          <div className="map-container">
            <img
              src="https://www.esocayhainaut.net/wp-content/uploads/2017/09/Carte-Haianaut-sans-texte-corrigee-768x597.jpg"
              alt="Carte du Hainaut - Localisation Esocay® Hainaut"
              className="map-image"
            />
          </div>
        </div>

        <div className="footer-section social-section">
          <h3>Nous rejoindre sur Facebook</h3>
          <div className="facebook-container">
            <a
              href="https://www.facebook.com/search/top/?q=esocay%20-%20ecole%20de%20sophrologie%20cayc%C3%A9dienne%20du%20hainaut"
              target="_blank"
              rel="noopener noreferrer"
              className="facebook-link"
              aria-label="Rejoindre notre page Facebook"
            >
              <div className="facebook-icon">
                <svg
                  viewBox="0 0 24 24"
                  width="48"
                  height="48"
                  fill="currentColor"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
              <span>Suivez-nous</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {currentYear} Esocay® Hainaut - Sophrologie Caycédienne du
          Hainaut. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
