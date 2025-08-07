import "./Sophrologie.css";

const Sophrologie = () => {
  return (
    <section className="sophrologie-section">
      <div className="sophrologie-header">
        <h2 className="page-title">La sophrologie authentique</h2>
      </div>

      <div className="citation-header">
        <blockquote className="main-citation">
          « La sophrologie est la science de l'harmonie de la conscience et la
          conquête des valeurs de l'existence »
        </blockquote>
        <cite className="citation-author">
          Alfonso Caycedo, créateur de la sophrologie (1960)
        </cite>
      </div>

      <div className="sofrocay-content">
        <h3 className="sofrocay-title">Sofrocay®, la méthode Caycedo</h3>

        <div className="sofrocay-text">
          <p>
            La sophrologie a été développée dans les années 60 par le
            neuropsychiatre espagnol
            <strong> Alfonso Caycedo</strong> (1932-2017) pour améliorer la
            qualité de vie de ses patients. Le mot « Sophrologie » a des racines
            grecques qui signifient « étude de la conscience en équilibre ».
            C'est une méthode scientifique visant l'équilibre corps - esprit, au
            moyen de procédés vivantiels permettant une conscience claire,
            libre, responsable.
          </p>

          <div className="etymology-box">
            <div className="etymology-item">
              <span className="etymology-term">sos</span>
              <span className="etymology-meaning">= harmonie</span>
            </div>
            <div className="etymology-item">
              <span className="etymology-term">phren</span>
              <span className="etymology-meaning">= esprit</span>
            </div>
            <div className="etymology-item">
              <span className="etymology-term">logos</span>
              <span className="etymology-meaning">= étude</span>
            </div>
          </div>

          <p>
            Afin d'authentifier sa méthode et de la différencier des pratiques
            qui sont apparues de façon « anarchique » sous le nom de «
            sophrologie », en 1992, le Dr Alfonso Caycedo dépose le terme de
            <strong> « Sophrologie Caycédienne® »</strong>, en abrégé{" "}
            <strong>« Sofrocay® »</strong>. Depuis, seuls les sophrologues
            reconnus officiellement par l'Académie Internationale Sofrocay®,
            fondée par le Professeur Caycedo et aujourd'hui dirigée par sa
            fille, le neuropsychiatre
            <strong> Natalia Caycédo</strong>, ont reçu la dénomination de{" "}
            <strong>Sophrologues Caycédiens®</strong>, pratiquant ou enseignant
            la <strong>Sophrologie Caycédienne®</strong>.
          </p>
        </div>
      </div>

      <div className="definition-section">
        <h3 className="definition-title">
          Qu'est-ce que la Sophrologie Caycédienne® ?
        </h3>

        <div className="definition-content">
          <p>
            La sophrologie, créée et développée par le{" "}
            <strong>Professeur Caycedo</strong> est une discipline qui aide
            chacun à développer une conscience sereine au moyen d'un
            entraînement personnel, basé sur des techniques de relaxation et
            d'activation du corps et de l'esprit. La{" "}
            <strong>Sophrologie Caycédienne®</strong> est une méthode structurée
            avec des lois, des principes, des techniques, une sémantique qui lui
            sont propres. Elle peut se vivre en groupe ou en individuel, en
            public (milieu professionnel, sportif, hospitalier, cadre
            socio-prophylactique, éducatif…) ou en privé.
          </p>

          <p>
            La <strong>Sophrologie Caycédienne®</strong> conscientise au
            sentiment positif d'être, d'exister, de ressentir, de vivre tout
            simplement, quels que soient les aléas du quotidien… C'est une{" "}
            <strong>philosophie de vie</strong>, pas une baguette magique: la{" "}
            <strong>Sophrologie Caycédienne®</strong> ne change pas la réalité,
            bien sûr, mais{" "}
            <strong>le regard que l'on pose sur cette réalité</strong>. Son
            entraînement nous conduit vers un mieux-être qui se transforme peu à
            peu en bien-être pour finalement nous amener à être. Contrairement à
            certaines méthodes qui comblent un manque à faire ou à avoir, la
            pratique régulière de la
            <strong>Sophrologie Caycédienne®</strong>, avec un professionnel
            puis de façon autonome, nous apprend à être acteur de notre vie en
            pleine conscience et en toute responsabilité. Par un renforcement
            des valeurs et attitudes positives, on découvre comment vivre
            l'instant présent dans la confiance et le lâcher prise.
          </p>
        </div>
      </div>

      <div className="applications-section">
        <h3 className="applications-title">De nombreuses applications</h3>

        <div className="applications-content">
          <p>
            Par des exercices de{" "}
            <strong>relaxation dynamique spécifiques</strong>, en position
            assise et debout, la <strong>Sophrologie Caycédienne®</strong>{" "}
            permet d'agir sur les tensions corporelles et mentales, causes des
            maladies psychosomatiques. Elle participe à la gestion de la
            douleur, du stress, de l'anxiété, des émotions et aide à vivre en
            harmonie avec soi-même, les autres, l'environnement. C'est un{" "}
            <strong>art de vivre</strong>, activant la confiance et l'image
            positive de soi et contribuant au sentiment de mieux-être.
          </p>

          <p>
            Le champ d'action de la <strong>Sophrologie Caycédienne®</strong>{" "}
            est très vaste. Détente profonde physique et mentale, optimisation
            de la respiration, libération des angoisses, des jugements et a
            priori, amélioration de la concentration, de la mémoire, gestion du
            stress, diminution de la douleur, canalisation de l'énergie… Autant
            de raisons qui expliquent pourquoi la{" "}
            <strong>Sophrologie Caycédienne®</strong> intéresse aussi bien le
            grand public que les professionnels de la santé, du sport, de
            l'éducation et de la prévention des risques psycho-sociaux.
          </p>

          <p>
            La <strong>Sophrologie Caycédienne®</strong> peut en effet se
            révéler très utile dans le traitement des dépressions, des phobies,
            des troubles respiratoires, des tensions interpersonnelles
            (familiales, professionnelles)… Autres exemples d'applications
            concrètes: la préparation aux examens et soins médicaux, aux
            opérations et accouchements, aux examens scolaires, au permis de
            conduire, aux compétitions sportives, au trac avant une performance
            artistique…
          </p>
        </div>
      </div>
    </section>
  );
};

export default Sophrologie;
