// frontend/src/pages/Repertoire.jsx
import './Repertoire.css';

const Repertoire = () => {
  return (
    <div className="repertoire-page">
      {/* Hero Section */}
      <section className="repertoire-hero">
        <div className="hero-content">
          <h1>Répertoire Sacré</h1>
          <p className="hero-subtitle">𝕮𝖍𝖔𝖊𝖚𝖗 𝕬𝖗𝖙𝖎𝖘𝖎𝖙𝖎𝖖𝖚𝖊 & 𝕾𝖕𝖎𝖗𝖎𝖙𝖚𝖊𝖑 𝖉𝖊 𝕿𝖆𝖓𝖆</p>
          <div className="hero-divider"></div>
          <blockquote>
            "De la polyphonie classique aux harmonies malgaches, un voyage musical entre terre et ciel"
          </blockquote>
        </div>
      </section>

      {/* Navigation du Répertoire */}
      <section className="repertoire-nav">
        <div className="container">
          <div className="nav-tabs">
            <button className="nav-tab active">Œuvres Classiques</button>
            <button className="nav-tab">Compositions Malgaches</button>
            <button className="nav-tab">Répertoire Liturgique</button>
          </div>
        </div>
      </section>

      {/* Œuvres Classiques Européennes */}
      <section className="works-section">
        <div className="container">
          <div className="section-header">
            <h2>Œuvres Classiques Européennes</h2>
            <p>Le patrimoine sacré de la musique occidentale</p>
          </div>

          <div className="composers-grid">
            {/* Georg Friedrich Haendel */}
            <div className="composer-card">
              <div className="composer-header">
                <div className="composer-avatar">🎭</div>
                <div className="composer-info">
                  <h3>Georg Friedrich Händel</h3>
                  <p className="composer-era">Baroque Allemand</p>
                </div>
              </div>
              <div className="works-list">
                <h4>Œuvres Maîtresses</h4>
                <ul>
                  <li>
                    <strong>Messiah</strong>
                    <span className="work-movements">Hallelujah • Zadok the Priest</span>
                  </li>
                  <li>
                    <strong>Dixit Dominus</strong>
                    <span className="work-difficulty">🎼🎼🎼</span>
                  </li>
                  <li>
                    <strong>Coronation Anthems</strong>
                    <span className="work-difficulty">🎼🎼</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Wolfgang Amadeus Mozart */}
            <div className="composer-card">
              <div className="composer-header">
                <div className="composer-avatar">🎻</div>
                <div className="composer-info">
                  <h3>Wolfgang Amadeus Mozart</h3>
                  <p className="composer-era">Classique Autrichien</p>
                </div>
              </div>
              <div className="works-list">
                <h4>Chefs-d'œuvre Sacrés</h4>
                <ul>
                  <li>
                    <strong>Requiem en Ré mineur</strong>
                    <span className="work-movements">Lacrimosa • Confutatis</span>
                  </li>
                  <li>
                    <strong>Ave Verum Corpus</strong>
                    <span className="work-difficulty">🎼🎼</span>
                  </li>
                  <li>
                    <strong>Messe en Ut mineur</strong>
                    <span className="work-difficulty">🎼🎼🎼🎼</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Joseph Haydn */}
            <div className="composer-card">
              <div className="composer-header">
                <div className="composer-avatar">🌄</div>
                <div className="composer-info">
                  <h3>Joseph Haydn</h3>
                  <p className="composer-era">Classique Autrichien</p>
                </div>
              </div>
              <div className="works-list">
                <h4>Oratorios Majeurs</h4>
                <ul>
                  <li>
                    <strong>La Création</strong>
                    <span className="work-movements">Die Himmel erzählen</span>
                  </li>
                  <li>
                    <strong>Les Saisons</strong>
                    <span className="work-difficulty">🎼🎼🎼</span>
                  </li>
                  <li>
                    <strong>Missa in tempore belli</strong>
                    <span className="work-difficulty">🎼🎼🎼</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Ludwig van Beethoven */}
            <div className="composer-card">
              <div className="composer-header">
                <div className="composer-avatar">⚡</div>
                <div className="composer-info">
                  <h3>Ludwig van Beethoven</h3>
                  <p className="composer-era">Classique/Romantique Allemand</p>
                </div>
              </div>
              <div className="works-list">
                <h4>Œuvres Symphoniques</h4>
                <ul>
                  <li>
                    <strong>Ode à la Joie</strong>
                    <span className="work-movements">Symphonie n°9</span>
                  </li>
                  <li>
                    <strong>Missa Solemnis</strong>
                    <span className="work-difficulty">🎼🎼🎼🎼🎼</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Autres Pièces */}
          <div className="other-works">
            <h3>Autres Pièces du Répertoire</h3>
            <div className="works-grid">
              <div className="work-item">
                <span className="work-title">Panis Angelicus</span>
                <span className="work-composer">César Franck</span>
              </div>
              <div className="work-item">
                <span className="work-title">Gloria in excelsis Deo</span>
                <span className="work-composer">Antonio Vivaldi</span>
              </div>
              <div className="work-item">
                <span className="work-title">Kyrie Eleison</span>
                <span className="work-composer">Giovanni Palestrina</span>
              </div>
              <div className="work-item">
                <span className="work-title">Ave Maria</span>
                <span className="work-composer">Franz Schubert</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compositions Malgaches */}
      <section className="malagasy-section">
        <div className="container">
          <div className="section-header">
            <h2>Trésors Musicaux Malgaches</h2>
            <p>Quand l'âme malgache chante le sacré</p>
          </div>

          <div className="malagasy-works">
            <div className="malagasy-composer">
              <div className="composer-portrait">🎵</div>
              <div className="composer-details">
                <h3>Rémi Andriantsoavina</h3>
                <p className="composer-style">Compositeur Contemporain</p>
                <div className="signature-work">
                  <strong>"Tompo ô, indrisy"</strong>
                  <p>Une méditation vocale d'une profonde spiritualité</p>
                </div>
              </div>
            </div>

            <div className="malagasy-composer">
              <div className="composer-portrait">🎶</div>
              <div className="composer-details">
                <h3>Joelison Randrianindrina</h3>
                <p className="composer-style">Arrangements Traditionnels</p>
                <div className="signature-work">
                  <strong>"Ny feonay"</strong>
                  <p>L'harmonie des voix comme prière collective</p>
                </div>
              </div>
            </div>

            <div className="malagasy-original">
              <h4>Œuvres Originales du C.A.S.T.</h4>
              <div className="original-works">
                <div className="original-work">
                  <strong>Arrangements d'Éric Rasamimanana</strong>
                  <ul>
                    <li>Chants liturgiques malgaches</li>
                    <li>Polyphonies d'inspiration biblique</li>
                    <li>Hymnes traditionnels réharmonisés</li>
                  </ul>
                </div>
                <div className="original-work">
                  <strong>Répertoire Traditionnel</strong>
                  <ul>
                    <li>Chants sacrés des hauts-plateaux</li>
                    <li>Mélodies côtières adaptées</li>
                    <li>Fusion des traditions régionales</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accès Membres */}
      <section className="members-access">
        <div className="container">
          <div className="access-content">
            <div className="access-info">
              <h3>🎵 Accès Réservé aux Membres</h3>
              <p>
                Les partitions complètes, extraits audio et ressources pédagogiques 
                sont disponibles pour nos choristes et membres actifs.
              </p>
              <div className="access-features">
                <div className="feature">
                  <span className="feature-icon">📄</span>
                  <span>Partitions numériques</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🎧</span>
                  <span>Enregistrements de référence</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🎤</span>
                  <span>Pistes d'accompagnement</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">📚</span>
                  <span>Ressources pédagogiques</span>
                </div>
              </div>
            </div>
            <div className="access-cta">
              <p>
                <strong>Information répertoire :</strong><br />
                📱 +261 32 91 828 83 (WhatsApp)
              </p>
              <a href="/login" className="access-button">
                Accéder aux Partitions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Citation Finale */}
      <section className="repertoire-quote">
        <div className="container">
          <blockquote>
            "La musique sacrée n'est pas un art parmi d'autres, 
            mais la respiration de l'âme qui cherche l'infini"
          </blockquote>
        </div>
      </section>
    </div>
  );
};

export default Repertoire;