import './Liens.css'

const Liens = () => {
  return (
    <section className="liens-section">
      <div className="liens-header">
        <h2 className="page-title">Liens</h2>
      </div>

      <div className="liens-content">
        <div className="sofrocay-link-section">
          <h3 className="section-title">En savoir plus sur la Sophrologie Caycédienne</h3>
          
          <div className="link-card">
            <div className="link-description">
              <p>
                Rendez-vous sur le site de l'<strong>Académie Internationale Sofrocay®</strong>
              </p>
            </div>
            
            <div className="website-link">
              <a 
                href="https://www.sofrocay.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="sofrocay-link"
              >
                <span className="link-icon">🌐</span>
                <span className="link-text">www.sofrocay.com</span>
                <span className="external-icon">↗</span>
              </a>
            </div>
            
            <div className="link-info">
              <p>
                Découvrez l'histoire, la méthodologie et les ressources officielles 
                de la <strong>Sophrologie Caycédienne®</strong> directement sur le site 
                de l'Académie fondée par le Professeur Alfonso Caycedo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Liens