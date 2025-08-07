import "./Accueil.css";

const Accueil = () => {
  return (
    <section className="accueil-section">
      <div className="hero">
        <h2 className="hero-title">Accueil</h2>
        <p className="hero-subtitle">
          Bienvenue sur le site d'Esocay® Hainaut, l'école de Sophrologie
          Caycédienne du Hainaut. Vous y trouverez toutes les informations
          utiles sur la formation de base en Sophrologie Caycédienne® ainsi que
          sur ses applications dans la vie quotidienne.
        </p>
      </div>

      <div className="content-cards">
        <div className="card">
          <div className="card-icon">🧘‍♀️</div>
          <h3>
            Un entraînement du corps et de l'esprit qui procure sérénité et
            mieux-être
          </h3>
          <p>
            Basé sur des techniques de relaxation et d'activation du corps et de
            l'esprit, cet entraînement personnel vise le renforcement au
            quotidien des valeurs et attitudes positives envers soi-même, les
            autres, le monde qui nous entoure. La Sophrologie Caycédienne®
            améliore aussi la résistance au stress d'origine professionnelle,
            sociale ou personnelle.
          </p>
        </div>

        <div className="card">
          <div className="card-icon">🌟</div>
          <h3>Une discipline accessible à tous aux multiples bénéfices</h3>
          <p>
            Toute personne intéressée peut se former à la Sophrologie
            Caycédienne® quels que soient son âge et sa condition physique. La
            pratique régulière de cette méthode holistique, avec un
            professionnel puis de façon autonome, permet d'optimiser ses propres
            capacités dans le respect de sa personnalité.
          </p>
          <div className="benefits-list">
            <span className="benefit">💤 Meilleure qualité de sommeil</span>
            <span className="benefit">⚡ Sensation de vitalité</span>
            <span className="benefit">🌿 Libération des tensions</span>
            <span className="benefit">🛡️ Gestion du stress</span>
            <span className="benefit">
              🎭 Contrôle des fluctuations de l'humeur
            </span>
            <span className="benefit">
              🤝 Amélioration des relations interpersonnelles
            </span>
          </div>
        </div>

        <div className="card">
          <div className="card-icon">🏥</div>
          <h3>Applications professionnelles</h3>
          <p>
            Sur le plan professionnel, la Sophrologie Caycédienne® rassemble une
            série de techniques qui peuvent être utilisées par les
            professionnels de la santé de façon isolée ou en complément d'un
            traitement. Dans les cas de dépression, d'anxiété et d'affections
            psychosomatiques, pour la préparation à un accouchement/une
            intervention ou dans le cadre d'une rééducation.
          </p>
          <p>
            Cette méthode peut également être utilisée au sein des entreprises
            comme dans les milieux artistiques, sociaux, éducatifs et sportifs
            en vue de gérer le stress, d'améliorer les performances, d'adopter
            une attitude plus positive face aux examens/compétitions/difficultés
            en activant la confiance en soi.
          </p>
        </div>

        <div className="card contact-card">
          <h3>Intéressé pour votre pratique professionnelle ?</h3>
          <p className="contact-intro">
            <strong>Contactez notre équipe pédagogique :</strong>
          </p>
          <div className="contact-list">
            <div className="contact-item email-contact">
              <div className="contact-name">Email</div>
              <a
                href="mailto:esocayhainaut@gmail.com"
                className="contact-email"
              >
                esocayhainaut@gmail.com
              </a>
            </div>
            <div className="contact-item">
              <div className="contact-name">Annie Lovrix</div>
              <a href="tel:0475919599" className="contact-phone">
                +32 475 91 95 99
              </a>
            </div>
            <div className="contact-item">
              <div className="contact-name">Anne Descamps</div>
              <div className="contact-phones">
                <a href="tel:0472636607" className="contact-phone">
                  +32 472 63 66 07
                </a>
                <span className="contact-separator">et</span>
                <a href="tel:0657799927" className="contact-phone">
                  +32 65 77 99 27
                </a>
                <span className="contact-note">(après 20h)</span>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-name">Barbara Heymans</div>
              <a href="tel:+33680657217" className="contact-phone">
                +33 680 65 72 17
              </a>
            </div>
            <div className="contact-item">
              <div className="contact-name">Sophie Noiset</div>
              <a href="tel:0475492494" className="contact-phone">
                +32 475 49 24 94
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Accueil;
