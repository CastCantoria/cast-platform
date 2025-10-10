// frontend/src/pages/Spirituality.jsx
import './Spirituality.css';

const Spirituality = () => {
  return (
    <div className="spirituality-page">
      {/* Hero Section */}
      <section className="spirituality-hero">
        <div className="hero-content">
          <h1>Spiritualité & Témoignages</h1>
          <p className="hero-subtitle">𝕮𝖍𝖔𝖊𝖚𝖗 𝕬𝖗𝖙𝖎𝖘𝖎𝖙𝖎𝖖𝖚𝖊 & 𝕾𝖕𝖎𝖗𝖎𝖙𝖚𝖊𝖑 𝖉𝖊 𝕿𝖆𝖓𝖆</p>
          <div className="hero-divider"></div>
          <blockquote>
            "Quand la foi devient vibration, le chant devient prière et la chorale devient sanctuaire"
          </blockquote>
        </div>
      </section>

      {/* Introduction Spirituelle */}
      <section className="spiritual-intro">
        <div className="container">
          <div className="intro-content">
            <h2>L'Âme du C.A.S.T. Cantoria</h2>
            <p className="intro-text">
              L'expérience du <strong>C.A.S.T. - Chœur Artistique & Spirituel de Tanà</strong> dépasse 
              la dimension artistique pour toucher le cœur même de la foi. Ici, la musique n'est 
              pas une performance, mais une <strong>offrande</strong>. La technique vocale n'est pas 
              une fin, mais un <strong>moyen de servir le sacré</strong>.
            </p>
            <div className="spiritual-pillar">
              <div className="pillar-icon">🎵</div>
              <div className="pillar-text">
                <h3>Notre Credo Artistique-Spirituel</h3>
                <p>
                  "Chanter dans le C.A.S.T. Cantoria, ce n'est pas interpréter de la musique, 
                  c'est habiter une prière. Chaque répétition, chaque concert est une rencontre 
                  où l'art devient chemin vers le divin."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages des Membres */}
      <section className="members-testimonies">
        <div className="container">
          <div className="section-header">
            <h2>Voix du Cœur</h2>
            <p>Ce que vivent ceux qui chantent avec nous</p>
          </div>

          <div className="testimonies-grid">
            <div className="testimony-card">
              <div className="testimony-header">
                <div className="member-avatar">👨‍🎤</div>
                <div className="member-info">
                  <h4>Jean-Robert, Ténor</h4>
                  <span className="member-years">Membre depuis 8 ans</span>
                </div>
              </div>
              <div className="testimony-content">
                <p>
                  "Quand je chante le 'Lacrimosa' de Mozart, ce ne sont plus des notes, 
                  ce sont des larmes transformées en louange. Le C.A.S.T. m'a appris que 
                  la beauté artistique et la profondeur spirituelle ne font qu'un."
                </p>
              </div>
              <div className="testimony-verse">
                <span className="verse-text">"Chantez à l'Éternel un cantique nouveau" - Psaume 96:1</span>
              </div>
            </div>

            <div className="testimony-card">
              <div className="testimony-header">
                <div className="member-avatar">👩‍🎤</div>
                <div className="member-info">
                  <h4>Sarah, Soprano</h4>
                  <span className="member-years">Membre depuis 5 ans</span>
                </div>
              </div>
              <div className="testimony-content">
                <p>
                  "Arrivée comme simple choriste, j'ai découvert une famille spirituelle. 
                  Ici, chaque voix compte, chaque personne est accueillie. La rigueur musicale 
                  est au service de l'expression de l'âme."
                </p>
              </div>
              <div className="testimony-verse">
                <span className="verse-text">"Que tout ce qui respire loue l'Éternel!" - Psaume 150:6</span>
              </div>
            </div>

            <div className="testimony-card">
              <div className="testimony-header">
                <div className="member-avatar">👨‍💼</div>
                <div className="member-info">
                  <h4>Thomas, Basse</h4>
                  <span className="member-years">Membre depuis 12 ans</span>
                </div>
              </div>
              <div className="testimony-content">
                <p>
                  "En tant que médecin, ma vie est rythmée par la science. Le C.A.S.T. est mon 
                  sanctuaire où la raison laisse place à la contemplation. Chanter ici me rappelle 
                  qu'il y a une harmonie supérieure à tout."
                </p>
              </div>
              <div className="testimony-verse">
                <span className="verse-text">"En lui nous avons la vie, le mouvement et l'être" - Actes 17:28</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Méditations et Réflexions */}
      <section className="meditations-section">
        <div className="container">
          <div className="section-header">
            <h2>Méditations Sacrées</h2>
            <p>Réflexions sur les textes que nous chantons</p>
          </div>

          <div className="meditations-grid">
            <div className="meditation-card">
              <div className="meditation-icon">🕊️</div>
              <h3>Le Silence qui Précède le Chant</h3>
              <div className="meditation-content">
                <p>
                  "Avant que la première note ne s'élève, il y a ce silence sacré où chaque choriste 
                  se recueille. Ce silence n'est pas un vide, mais une plénitude. C'est l'instant 
                  où l'âme se dispose à devenir instrument."
                </p>
                <blockquote className="meditation-quote">
                  "Le Seigneur est dans son saint temple ; que toute la terre fasse silence devant lui !"
                  <cite>- Habacuc 2:20</cite>
                </blockquote>
              </div>
            </div>

            <div className="meditation-card">
              <div className="meditation-icon">🎶</div>
              <h3>L'Harmonie des Différences</h3>
              <div className="meditation-content">
                <p>
                  "Sopranos, altos, ténors, basses - des voix différentes qui, ensemble, créent 
                  une beauté impossible à produire seule. Image parfaite de la communion des saints : 
                  divers dans les dons, unis dans la louange."
                </p>
                <blockquote className="meditation-quote">
                  "Il y a diversité de dons, mais le même Esprit"
                  <cite>- 1 Corinthiens 12:4</cite>
                </blockquote>
              </div>
            </div>

            <div className="meditation-card">
              <div className="meditation-icon">🌟</div>
              <h3>La Voix comme Offrande</h3>
              <div className="meditation-content">
                <p>
                  "Notre voix est le seul instrument de musique que nous emporterons dans l'éternité. 
                  La consacrer au chant sacré, c'est anticiper la louange céleste, c'est faire de 
                  notre corps même un temple vivant."
                </p>
                <blockquote className="meditation-quote">
                  "Offrez votre corps comme un sacrifice vivant, saint, agréable à Dieu"
                  <cite>- Romains 12:1</cite>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prières et Versets */}
      <section className="prayers-section">
        <div className="container">
          <div className="section-header">
            <h2>Trésors de la Prière</h2>
            <p>Textes liturgiques et versets qui nous inspirent</p>
          </div>

          <div className="prayers-content">
            <div className="prayer-column">
              <h3>Psaumes Musicaux</h3>
              <div className="prayer-item">
                <h4>Psaume 150</h4>
                <p className="prayer-text">
                  "Louez l'Éternel! Louez Dieu dans son sanctuaire! 
                  Louez-le dans l'étendue, où éclate sa puissance! 
                  Louez-le pour ses hauts faits! Louez-le selon l'immensité de sa grandeur!
                  Louez-le au son de la trompette! Louez-le avec le luth et la harpe!
                  Louez-le avec le tambourin et les danses! Louez-le avec les instruments à cordes et le chalumeau!
                  Louez-le avec les cymbales sonores! Louez-le avec les cymbales retentissantes!
                  Que tout ce qui respire loue l'Éternel! Louez l'Éternel!"
                </p>
              </div>
            </div>

            <div className="prayer-column">
              <h3>Prières Chorales</h3>
              <div className="prayer-item">
                <h4>Prière du Chantre</h4>
                <p className="prayer-text">
                  "Seigneur, fais de ma voix un instrument de ta paix. 
                  Qu'elle porte la consolation où règne la tristesse, 
                  l'espérance où domine le doute, 
                  la joie où habite la désolation. 
                  Que chaque note soit une offrande, 
                  chaque silence une écoute de ta présence. 
                  Amen."
                </p>
              </div>
              <div className="prayer-item">
                <h4>Bénédiction des Voix</h4>
                <p className="prayer-text">
                  "Que le Seigneur bénisse nos voix unies, 
                  qu'Il sanctifie notre art offert, 
                  qu'Il transforme nos chants en prières 
                  et nos concerts en célébrations. 
                  Par le Christ, avec le Christ, en le Christ, 
                  à Toi, Dieu le Père tout-puissant, 
                  dans l'unité du Saint-Esprit, 
                  tout honneur et toute gloire 
                  pour les siècles des siècles. Amen."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mur des Intentions de Prière */}
      <section className="prayer-wall">
        <div className="container">
          <div className="section-header">
            <h2>Mur des Intentions de Prière</h2>
            <p>L'espace où nous portons ensemble vos intentions</p>
          </div>

          <div className="prayer-wall-content">
            <div className="prayer-intro">
              <p>
                "Priez sans cesse" - 1 Thessaloniciens 5:17<br />
                Partagez vos intentions de prière, et notre chorale les portera dans son chant.
              </p>
            </div>

            <div className="prayer-form">
              <textarea 
                placeholder="Écrivez votre intention de prière ici..." 
                className="prayer-textarea"
                rows="4"
              ></textarea>
              <button className="prayer-submit">✨ Publier cette prière</button>
            </div>

            <div className="prayers-list">
              <div className="prayer-item-wall">
                <div className="prayer-header">
                  <span className="prayer-author">Anonyme</span>
                  <span className="prayer-date">Il y a 2 jours</span>
                </div>
                <p className="prayer-content">
                  "Pour mon frère malade, qu'il trouve réconfort et guérison dans la paix du Christ."
                </p>
                <div className="prayer-actions">
                  <button className="pray-action">🙏 Prier avec</button>
                  <span className="prayer-count">12 personnes prient</span>
                </div>
              </div>

              <div className="prayer-item-wall">
                <div className="prayer-header">
                  <span className="prayer-author">Marie</span>
                  <span className="prayer-date">Il y a 5 jours</span>
                </div>
                <p className="prayer-content">
                  "Pour l'unité des chrétiens à Madagascar, que notre chorale soit un pont de réconciliation."
                </p>
                <div className="prayer-actions">
                  <button className="pray-action">🙏 Prier avec</button>
                  <span className="prayer-count">8 personnes prient</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Citation Finale */}
      <section className="spirituality-quote">
        <div className="container">
          <blockquote>
            "Nous ne chantons pas pour être entendus, mais pour que Dieu soit glorifié. 
            Nous ne recherchons pas la perfection technique, mais la sincérité du cœur. 
            Car la plus belle mélodie est celle qui naît d'une âme en prière."
          </blockquote>
        </div>
      </section>
    </div>
  );
};

export default Spirituality;