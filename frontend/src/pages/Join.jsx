// frontend/src/pages/Join.jsx
import './Join.css';

const Join = () => {
  return (
    <div className="join-page">
      {/* Hero Section */}
      <section className="join-hero">
        <div className="hero-content">
          <h1>Rejoindre le C.A.S.T.</h1>
          <p className="hero-subtitle">𝕮𝖍𝖔𝖊𝖚𝖗 𝕬𝖗𝖙𝖎𝖘𝖎𝖙𝖎𝖖𝖚𝖊 & 𝕾𝖕𝖎𝖗𝖎𝖙𝖚𝖊𝖑 𝖉𝖊 𝕿𝖆𝖓𝖆</p>
          <div className="hero-divider"></div>
          <blockquote>
            "Votre voix aussi peut devenir prière. Ensemble, élevons nos cœurs et nos voix vers le sacré"
          </blockquote>
        </div>
      </section>

      {/* Processus d'Adhésion */}
      <section className="adhesion-process">
        <div className="container">
          <div className="section-header">
            <h2>Devenir Membre du C.A.S.T.</h2>
            <p>Un chemin de progression spirituelle et artistique</p>
          </div>

          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Premier Contact</h3>
                <p>Présentez-vous par téléphone, email ou lors d'une de nos répétitions</p>
                <div className="step-contacts">
                  <div className="contact-method">
                    <span className="method-icon">📞</span>
                    <span>+261 34 11 361 57</span>
                  </div>
                  <div className="contact-method">
                    <span className="method-icon">📱</span>
                    <span>+261 32 91 828 83</span>
                  </div>
                  <div className="contact-method">
                    <span className="method-icon">📧</span>
                    <span>castcantoria@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Rencontre & Audition</h3>
                <p>Rencontre amicale avec notre directeur artistique pour évaluer votre niveau et votre motivation</p>
                <ul className="step-details">
                  <li>Test vocal simple</li>
                  <li>Évaluation de l'oreille musicale</li>
                  <li>Discussion sur vos motivations</li>
                  <li>Présentation du fonctionnement du chœur</li>
                </ul>
              </div>
            </div>

            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Période d'Essai</h3>
                <p>Intégration progressive aux répétitions pendant 1 à 2 mois</p>
                <ul className="step-details">
                  <li>Participation aux répétitions hebdomadaires</li>
                  <li>Apprentissage du répertoire de base</li>
                  <li>Intégration à votre pupitre</li>
                  <li>Accompagnement par un membre expérimenté</li>
                </ul>
              </div>
            </div>

            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Adhésion Officielle</h3>
                <p>Devenir membre à part entière du C.A.S.T. Cantoria</p>
                <ul className="step-details">
                  <li>Signature de la charte des membres</li>
                  <li>Engagement pour la saison</li>
                  <li>Accès à tous les privilèges membres</li>
                  <li>Participation aux concerts et événements</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profils Recherchés */}
      <section className="profiles-section">
        <div className="container">
          <div className="section-header">
            <h2>Profils Recherchés</h2>
            <p>Nous accueillons toutes les voix motivées par le chant sacré</p>
          </div>

          <div className="profiles-grid">
            <div className="profile-card">
              <div className="profile-icon">🎵</div>
              <h3>Choristes Tous Pupitres</h3>
              <ul>
                <li><strong>Sopranos</strong> - Les voix cristallines</li>
                <li><strong>Altos</strong> - Les couleurs harmoniques</li>
                <li><strong>Ténors</strong> - Les piliers mélodiques</li>
                <li><strong>Basses</strong> - Les fondations sonores</li>
              </ul>
              <p className="profile-note">
                Niveau musical de base requis. Formation possible pour les débutants motivés.
              </p>
            </div>

            <div className="profile-card">
              <div className="profile-icon">🎼</div>
              <h3>Musiciens Accompanateurs</h3>
              <ul>
                <li>Pianistes accompagnateurs</li>
                <li>Organistes</li>
                <li>Instrumentistes à vent</li>
                <li>Violoncellistes</li>
              </ul>
              <p className="profile-note">
                Pour les répétitions et concerts spécifiques. Lecture à vue appréciée.
              </p>
            </div>

            <div className="profile-card">
              <div className="profile-icon">🌟</div>
              <h3>Bénévoles & Soutien</h3>
              <ul>
                <li>Aide à l'organisation d'événements</li>
                <li>Support technique (son, lumière)</li>
                <li>Communication et relations publiques</li>
                <li>Gestion administrative</li>
              </ul>
              <p className="profile-note">
                Votre temps et vos compétences sont précieux pour notre mission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="commitments-section">
        <div className="container">
          <div className="commitments-content">
            <div className="commitments-text">
              <h2>Nos Engagements Réciproques</h2>
              <div className="commitment-list">
                <div className="commitment-item">
                  <h4>🎯 Exigence Artistique</h4>
                  <p>Nous nous engageons à maintenir un niveau d'excellence et à fournir un encadrement musical de qualité.</p>
                </div>
                <div className="commitment-item">
                  <h4>🤝 Communauté Spirituelle</h4>
                  <p>Le C.A.S.T. est une famille où chaque membre est accueilli, écouté et respecté.</p>
                </div>
                <div className="commitment-item">
                  <h4>📚 Formation Continue</h4>
                  <p>Nous offrons des opportunités de progression technique et spirituelle à nos membres.</p>
                </div>
                <div className="commitment-item">
                  <h4>🎵 Expérience de Scène</h4>
                  <p>Participation régulière à des concerts dans les plus beaux lieux sacrés de Tanà.</p>
                </div>
              </div>
            </div>

            <div className="requirements-card">
              <h3>Vos Engagements</h3>
              <ul className="requirements-list">
                <li>✅ Assiduité aux répétitions (mercredi et samedi)</li>
                <li>✅ Travail personnel entre les répétitions</li>
                <li>✅ Participation active à la vie du chœur</li>
                <li>✅ Respect de la charte éthique et spirituelle</li>
                <li>✅ Cotisation annuelle symbolique</li>
                <li>✅ Engagement pour toute la saison musicale</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="join-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Prêt à Nous Rejoindre ?</h2>
            <p>
              Que vous soyez choriste expérimenté ou débutant passionné, 
              si vous sentez l'appel du chant sacré, nous serons ravis de vous accueillir.
            </p>
            <div className="cta-buttons">
              <a href="tel:+261341136157" className="cta-btn primary">
                📞 Appeler Maintenant
              </a>
              <a href="https://wa.me/261329182883" className="cta-btn secondary">
                📱 WhatsApp
              </a>
              <a href="mailto:castcantoria@gmail.com" className="cta-btn outline">
                📧 Envoyer un Email
              </a>
            </div>
            <div className="cta-info">
              <p>
                <strong>Prochaine session d'accueil :</strong> Février 2025<br />
                <strong>Lieu des répétitions :</strong> Centre C.A.S.T. Antananarivo<br />
                <strong>Contact privilégié :</strong> Éric RASAMIMANANA
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Join;