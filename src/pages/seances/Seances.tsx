import "./Seances.css";

const Seances = () => {
  return (
    <section className="seances-section">
      <div className="seances-header">
        <h2 className="page-title">Suivre une séance individuelle</h2>
      </div>

      <div className="intro-section">
        <div className="intro-content">
          <p>
            Envie de pratiquer la <strong>sophrologie caycédienne®</strong> pour
            vous même ou avant d'entamer la formation au{" "}
            <strong>Master Spécialiste en Sophrologie Caycédienne®</strong> ?
          </p>
        </div>
      </div>

      <div className="team-contact-section">
        <h3 className="contact-title">
          Prenez contact avec l'équipe pédagogique
        </h3>

        <div className="team-grid">
          <div className="team-member">
            <h4 className="member-name">Anne Descamps</h4>
            <p className="member-title">Logopède</p>
            <div className="member-contact">
              <a href="tel:0472636607" className="contact-phone">
                +32 472 63 66 07
              </a>
              <a href="tel:0657799927" className="contact-phone">
                +32 65 77 99 27
              </a>
              <span className="contact-note">(après 20h)</span>
            </div>
          </div>

          <div className="team-member">
            <h4 className="member-name">Barbara Heymans</h4>
            <p className="member-title">Enseignante</p>
            <div className="member-contact">
              <a href="tel:+33680657217" className="contact-phone">
                +33 680 65 72 17
              </a>
            </div>
          </div>

          <div className="team-member">
            <h4 className="member-name">Annie Lovrix</h4>
            <p className="member-title">Kinésithérapeute</p>
            <div className="member-contact">
              <a href="tel:0475919599" className="contact-phone">
                +32 475 91 95 99
              </a>
            </div>
          </div>
        </div>

        <div className="general-contact">
          <p>Ou contactez directement l'école :</p>
          <a href="mailto:esocayhainaut@gmail.com" className="email-contact">
            esocayhainaut@gmail.com
          </a>
        </div>
      </div>

      <div className="session-info-section">
        <h3 className="session-title">Déroulement d'une séance</h3>

        <div className="session-image">
          <img
            src="https://www.esocayhainaut.net/wp-content/uploads/2017/08/happiness-1866081_1920-copie-2-768x512.jpg"
            alt="Sophrologie et bien-être - Personne méditant dans la nature"
            className="wellness-image"
          />
        </div>

        <div className="session-content">
          <div className="session-duration">
            <h4>⏰ Durée</h4>
            <p>
              Une séance individuelle dure environ <strong>une heure</strong>.
            </p>
          </div>

          <div className="session-approach">
            <p>
              Le temps pour le <strong>sophrologue caycédien</strong> de cerner
              l'intention de la personne qui consulte - travailler sa
              concentration, retrouver de l'énergie, gérer émotionnellement des
              difficultés interpersonnelles, par exemple - et de lui proposer
              ensuite un <strong>protocole spécialement adapté</strong> à son
              cas particulier.
            </p>

            <p>
              Le but d'une séance de sophrologie n'est pas d'analyser le vécu de
              la personne, mais de la
              <strong>
                {" "}
                reconnecter avec ses capacités physiques et mentales
              </strong>{" "}
              afin de lui faire prendre conscience du potentiel qu'elle peut
              développer pour aborder le quotidien de manière plus efficace et
              sereine.
            </p>

            <div className="practical-info">
              <h4>🏃‍♀️ Informations pratiques</h4>
              <p>
                Il n'est pas nécessaire, pour le sophronisant, de prévoir du
                matériel ou une tenue particulière. Les{" "}
                <strong>exercices dynamiques et statiques</strong> qui vont lui
                être proposés se pratiquent en
                <strong>
                  {" "}
                  position debout et assise en tenue de ville
                </strong>{" "}
                et, bien sûr, en toute
                <strong> confidentialité</strong>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Seances;
