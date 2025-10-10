// frontend/src/pages/AboutCast.jsx
import './AboutCast.css';

const AboutCast = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>À propos du 𝕮.𝕬.𝕾.𝕿.</h1>
          <p className="hero-subtitle">𝕮𝖍𝖔𝖊𝖚𝖗 𝕬𝖗𝖙𝖎𝖘𝖎𝖙𝖎𝖖𝖚𝖊 & 𝕾𝖕𝖎𝖗𝖎𝖙𝖚𝖊𝖑 𝖉𝖊 𝕿𝖆𝖓𝖆</p>
          <div className="hero-divider"></div>
          <blockquote>
            "Depuis 2003, élever la voix malgache vers le sacré"
          </blockquote>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="history-section">
        <div className="container">
          <div className="section-header">
            <h2>Notre Histoire Sacrée</h2>
            <p>Un chemin de foi, de beauté et de service</p>
          </div>
          
          <div className="history-content">
            <div className="history-text">
              <p>
                Depuis sa création en 2003, le <strong>C.A.S.T. - Chœur Artistique & Spirituel de Tanà</strong> 
                incarne une mission de service et de spiritualité, œuvrant à faire entendre la voix de l'âme 
                malgache dans un dialogue entre tradition et modernité.
              </p>
              
              <p>
                Chaque étape de son cheminement est marquée par la <strong>foi</strong>, la <strong>rigueur</strong>, 
                et la <strong>quête de beauté</strong>. Notre chorale est née de la conviction profonde que la musique 
                sacrée peut transcender les divisions et toucher le cœur de l'être.
              </p>
              
              <p>
                À travers les années, nous avons tissé des liens sacrés avec les communautés chrétiennes de 
                Madagascar, devenant un pont musical entre les traditions et une voix unie dans la louange.
              </p>
            </div>
            
            <div className="history-stats">
              <div className="stat-card">
                <div className="stat-number">20+</div>
                <div className="stat-label">Ans de mission sacrée</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">100+</div>
                <div className="stat-label">Concerts offerts</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">4</div>
                <div className="stat-label">Traditions chrétiennes unies</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* L'Équipe Fondatrice */}
      <section className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>Les Gardiens de la Tradition</h2>
            <p>Ceux qui portent la vision sacrée</p>
          </div>
          
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">👑</div>
              <div className="member-info">
                <h3>Son Excellence Liva ANDRIAMANALINARIVO</h3>
                <p className="member-role">Président Fondateur</p>
                <p className="member-desc">
                  Visionnaire et guide spirituel, il a su rassembler les talents 
                  autour d'une mission sacrée : faire résonner la voix malgache 
                  dans les hauteurs célestes.
                </p>
              </div>
            </div>
            
            <div className="team-member">
              <div className="member-avatar">🎼</div>
              <div className="member-info">
                <h3>Éric RASAMIMANANA</h3>
                <p className="member-role">Directeur Artistique</p>
                <p className="member-desc">
                  Maître de la rigueur musicale, il insuffle chaque interprétation 
                  d'une profondeur technique et d'un amour sincère du sacré.
                </p>
              </div>
            </div>
            
            <div className="team-member">
              <div className="member-avatar">🎵</div>
              <div className="member-info">
                <h3>Jules R. & Tovoniaina R.</h3>
                <p className="member-role">Assistants et Chefs de Pupitre</p>
                <p className="member-desc">
                  Piliers techniques et artistiques, ils assurent la cohésion 
                  des voix et la transmission de l'exigence musicale.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision et Mission */}
      <section className="vision-section">
        <div className="container">
          <div className="vision-grid">
            <div className="vision-card">
              <div className="vision-icon">🌄</div>
              <h3>Notre Vision</h3>
              <p>
                Le <strong>C.A.S.T. Cantoria</strong> aspire à devenir une <strong>cathédrale vivante</strong>, 
                où chaque voix, chaque note, chaque silence participe à la révélation 
                du divin dans l'art vocal, tout en affirmant l'identité culturelle malgache.
              </p>
            </div>
            
            <div className="vision-card">
              <div className="vision-icon">🎯</div>
              <h3>Notre Mission</h3>
              <p>
                Servir par la beauté du chant sacré, unir par l'harmonie des voix, 
                élever par la puissance de la prière musicale. Faire de chaque 
                performance une <strong>offrande artistique et spirituelle</strong>.
              </p>
            </div>
            
            <div className="vision-card">
              <div className="vision-icon">🤝</div>
              <h3>Notre Engagement</h3>
              <p>
                Maintenir l'excellence artistique dans le respect des traditions, 
                favoriser le dialogue œcuménique par la musique, et former la 
                prochaine génération de chantres malgaches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cantoria - Signification */}
      <section className="cantoria-section">
        <div className="container">
          <div className="cantoria-content">
            <h2>La Signification de "Cantoria"</h2>
            <div className="cantoria-text">
              <p>
                <strong>Cantoria</strong>, dans la tradition liturgique, désigne la <strong>tribune des chantres</strong>, 
                l'espace architectural où la voix s'élève vers le divin. 
              </p>
              
              <p>
                Le <strong>C.A.S.T. Cantoria</strong> incarne cette vocation : être la tribune d'où la prière 
                chantée du peuple malgache s'élève, unissant <strong>tradition et modernité</strong>, 
                <strong> terre et ciel</strong>, <strong>art et spiritualité</strong>.
              </p>
              
              <p>
                Nos lieux de concert deviennent autant de <em>cantorie</em> vivantes où l'architecture 
                rencontre la voix, où la pierre et le chant dialoguent dans une même louange.
              </p>
            </div>
            
            <div className="sacred-places">
              <h4>Nos Sanctuaires de Prédilection</h4>
              <ul className="places-list">
                <li>🏛️ Cathédrale d'Andohalo - La rosace accueille les voix comme une couronne céleste</li>
                <li>⛪ Paroisse Internationale Andohalo - Écrin acoustique exceptionnel</li>
                <li>💒 Église catholique de Faravohitra - Voûtes transformées en tambours spirituels</li>
                <li>🕊️ Saint Michel Itaosy - Sanctuaire de recueillement</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="about-contact">
        <div className="container">
          <div className="contact-cta">
            <h3>Rejoindre la Mission Sacrée</h3>
            <p>
              Vous sentez-vous appelé à faire partie de cette aventure spirituelle et artistique ? 
              Contactez-nous pour découvrir comment votre voix peut rejoindre la nôtre.
            </p>
            <div className="contact-info">
              <p>📞 <strong>+261 34 11 361 57</strong> (Direction)</p>
              <p>📱 <strong>+261 32 91 828 83</strong> (Artistique)</p>
              <p>📧 <strong>castcantoria@gmail.com</strong></p>
            </div>
            <a href="/contact" className="cta-button">Devenir Membre</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutCast;