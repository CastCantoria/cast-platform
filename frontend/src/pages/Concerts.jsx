// frontend/src/pages/Concerts.jsx
import './Concerts.css';

const Concerts = () => {
  return (
    <div className="concerts-page">
      {/* Hero Section */}
      <section className="concerts-hero">
        <div className="hero-content">
          <h1>Concerts Sacrés</h1>
          <p className="hero-subtitle">𝕮𝖍𝖔𝖊𝖚𝖗 𝕬𝖗𝖙𝖎𝖘𝖎𝖙𝖎𝖖𝖚𝖊 & 𝕾𝖕𝖎𝖗𝖎𝖙𝖚𝖊𝖑 𝖉𝖊 𝕿𝖆𝖓𝖆</p>
          <div className="hero-divider"></div>
          <blockquote>
            "Chaque concert est une offrande, chaque note une prière, chaque silence une attente du sacré"
          </blockquote>
        </div>
      </section>

      {/* Prochain Concert */}
      <section className="next-concert">
        <div className="container">
          <div className="section-header">
            <h2>Prochain Rendez-vous Sacré</h2>
            <p>Notre prochaine offrande musicale</p>
          </div>

          <div className="concert-highlight">
            <div className="concert-badge">Prochainement</div>
            <div className="concert-main">
              <div className="concert-date">
                <div className="date-day">25</div>
                <div className="date-month">Janvier</div>
                <div className="date-year">2025</div>
              </div>
              <div className="concert-details">
                <h3>Concert de la Réconciliation</h3>
                <p className="concert-theme">"La Paix qui surpasse toute intelligence"</p>
                <div className="concert-info">
                  <div className="info-item">
                    <span className="info-icon">⏰</span>
                    <span>18h30 - Ouverture des portes</span>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">🏛️</span>
                    <span>Cathédrale d'Andohalo</span>
                  </div>
                  <div className="info-item">
                    <span className="info-icon">🎼</span>
                    <span>Programme spécial œcuménique</span>
                  </div>
                </div>
                <div className="concert-description">
                  <p>
                    Un voyage musical à travers les traditions chrétiennes de Madagascar, 
                    unissant catholiques, protestants, anglicans et orthodoxes dans une 
                    même louange. Au programme : des œuvres de Händel, des chants malgaches 
                    sacrés et des pièces œcuméniques spécialement arrangées.
                  </p>
                </div>
              </div>
            </div>
            <div className="concert-actions">
              <button className="reserve-button">Réserver sa Place</button>
              <button className="info-button">Plus d'Informations</button>
            </div>
          </div>
        </div>
      </section>

      {/* Lieux Sacrés */}
      <section className="sacred-places">
        <div className="container">
          <div className="section-header">
            <h2>Sanctuaires Acoustiques</h2>
            <p>Les lieux où la pierre chante avec nous</p>
          </div>

          <div className="places-grid">
            <div className="place-card">
              <div className="place-image">
                <div className="image-placeholder">🏛️</div>
              </div>
              <div className="place-content">
                <h3>Cathédrale d'Andohalo</h3>
                <p className="place-type">Cathédrale Catholique</p>
                <div className="place-description">
                  <p>
                    La rosace majestueuse accueille les voix comme une couronne céleste, 
                    tandis que la pierre ancestrale amplifie chaque harmonie. Un écrin 
                    parfait pour la polyphonie sacrée.
                  </p>
                </div>
                <div className="place-specs">
                  <span className="spec">Acoustique Exceptionnelle</span>
                  <span className="spec">Architecture Sacrée</span>
                  <span className="spec">Capacité 800 places</span>
                </div>
              </div>
            </div>

            <div className="place-card">
              <div className="place-image">
                <div className="image-placeholder">⛪</div>
              </div>
              <div className="place-content">
                <h3>Paroisse Internationale Andohalo</h3>
                <p className="place-type">Église Protestante</p>
                <div className="place-description">
                  <p>
                    Une acoustique chaleureuse et intime qui transforme chaque performance 
                    en moment de recueillement. L'espace invite au dialogue entre les voix 
                    et les cœurs.
                  </p>
                </div>
                <div className="place-specs">
                  <span className="spec">Ambiance Intime</span>
                  <span className="spec">Excellent pour la musique de chambre</span>
                  <span className="spec">Capacité 400 places</span>
                </div>
              </div>
            </div>

            <div className="place-card">
              <div className="place-image">
                <div className="image-placeholder">💒</div>
              </div>
              <div className="place-content">
                <h3>Église Catholique de Faravohitra</h3>
                <p className="place-type">Église Historique</p>
                <div className="place-description">
                  <p>
                    Les voûtes séculaires transforment l'espace en tambours spirituels, 
                    portant la voix vers le ciel. Un lieu chargé d'histoire où chaque 
                    concert devient pèlerinage.
                  </p>
                </div>
                <div className="place-specs">
                  <span className="spec">Résonance Unique</span>
                  <span className="spec">Patrimoine Historique</span>
                  <span className="spec">Capacité 600 places</span>
                </div>
              </div>
            </div>

            <div className="place-card">
              <div className="place-image">
                <div className="image-placeholder">🕊️</div>
              </div>
              <div className="place-content">
                <h3>Saint Michel Itaosy</h3>
                <p className="place-type">Sanctuaire Moderne</p>
                <div className="place-description">
                  <p>
                    Un sanctuaire de recueillement où l'architecture contemporaine 
                    rencontre la tradition. L'acoustique soigneusement étudiée offre 
                    une clarté parfaite pour les textes sacrés.
                  </p>
                </div>
                <div className="place-specs">
                  <span className="spec">Acoustique Moderne</span>
                  <span className="spec">Équipement Audio Professionnel</span>
                  <span className="spec">Capacité 500 places</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calendrier des Événements */}
      <section className="events-calendar">
        <div className="container">
          <div className="section-header">
            <h2>Agenda Sacré 2025</h2>
            <p>Nos prochains rendez-vous musicaux et spirituels</p>
          </div>

          <div className="calendar-grid">
            <div className="event-item">
              <div className="event-date">
                <span className="event-month">Février</span>
                <span className="event-day">15</span>
              </div>
              <div className="event-details">
                <h4>Concert Carême</h4>
                <p className="event-location">Paroisse Internationale Andohalo</p>
                <p className="event-theme">"Le Chemin de Croix en Musique"</p>
              </div>
              <div className="event-status">
                <span className="status-badge">Répétitions</span>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="event-month">Mars</span>
                <span className="event-day">28</span>
              </div>
              <div className="event-details">
                <h4>Vendredi Saint</h4>
                <p className="event-location">Cathédrale d'Andohalo</p>
                <p className="event-theme">"Requiem & Méditations"</p>
              </div>
              <div className="event-status">
                <span className="status-badge">En Préparation</span>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="event-month">Avril</span>
                <span className="event-day">20</span>
              </div>
              <div className="event-details">
                <h4>Pâques Solennelle</h4>
                <p className="event-location">Saint Michel Itaosy</p>
                <p className="event-theme">"Alléluia de la Résurrection"</p>
              </div>
              <div className="event-status">
                <span className="status-badge">Programmation</span>
              </div>
            </div>

            <div className="event-item">
              <div className="event-date">
                <span className="event-month">Mai</span>
                <span className="event-day">18</span>
              </div>
              <div className="event-details">
                <h4>Pentecôte Œcuménique</h4>
                <p className="event-location">Église de Faravohitra</p>
                <p className="event-theme">"Le Souffle de l'Esprit"</p>
              </div>
              <div className="event-status">
                <span className="status-badge">En Réflexion</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages d'Auditeurs */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <h2>Échos des Cœurs Touchés</h2>
            <p>Ce que vivent ceux qui nous écoutent</p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "J'ai assisté au concert de Noël à la Cathédrale d'Andohalo. 
                  Ce n'était pas simplement un concert, mais une véritable expérience 
                  spirituelle. Les voix semblaient venir du ciel même."
                </p>
              </div>
              <div className="testimonial-author">
                <span className="author-name">Marie-Claire R.</span>
                <span className="author-role">Fidèle de la Cathédrale</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "La fusion des traditions musicales malgaches et du répertoire 
                  classique européen est d'une beauté déchirante. On sent que chaque 
                  note est prière, chaque silence est méditation."
                </p>
              </div>
              <div className="testimonial-author">
                <span className="author-name">Dr. Jean-Luc M.</span>
                <span className="author-role">Professeur de Musicologie</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "En tant que pasteur, j'ai été profondément touché par le concert 
                  œcuménique. Le C.A.S.T. montre que la beauté musicale peut unir 
                  ce que les divisions théologiques séparent."
                </p>
              </div>
              <div className="testimonial-author">
                <span className="author-name">Pasteur Samuel R.</span>
                <span className="author-role">Église Protestante</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Réservation et Contact */}
      <section className="booking-section">
        <div className="container">
          <div className="booking-content">
            <div className="booking-info">
              <h3>Réserver pour un Concert</h3>
              <p>
                Nos concerts sont souvent complets, nous vous recommandons de réserver 
                vos places à l'avance. L'entrée est libre, mais les places assises 
                sont limitées.
              </p>
              <div className="contact-details">
                <div className="contact-method">
                  <span className="method-icon">📞</span>
                  <div className="method-info">
                    <strong>Réservation téléphone</strong>
                    <span>+261 34 11 361 57</span>
                  </div>
                </div>
                <div className="contact-method">
                  <span className="method-icon">📱</span>
                  <div className="method-info">
                    <strong>WhatsApp réservation</strong>
                    <span>+261 32 91 828 83</span>
                  </div>
                </div>
                <div className="contact-method">
                  <span className="method-icon">📧</span>
                  <div className="method-info">
                    <strong>Email réservation</strong>
                    <span>castcantoria@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="booking-notes">
              <h4>Informations Importantes</h4>
              <ul>
                <li>Ouverture des portes 30 minutes avant le concert</li>
                <li>Tenue correcte exigée dans les lieux de culte</li>
                <li>Pas de réservation par SMS</li>
                <li>Les mineurs doivent être accompagnés</li>
                <li>Enregistrements audio/vidéo interdits</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Citation Finale */}
      <section className="concerts-quote">
        <div className="container">
          <blockquote>
            "La musique sacrée ne se donne pas en spectacle, mais en partage. 
            Elle ne cherche pas les applaudissements, mais la transformation des cœurs."
          </blockquote>
        </div>
      </section>
    </div>
  );
};

export default Concerts;