import React from 'react';
import './Join.css';

const Join = () => {
  return (
    <div className="join-container">
      <div className="join-header">
        <h1>Rejoindre le C.A.S.T. Cantoria</h1>
        <p>Devenez membre de notre chorale et partagez votre passion pour le chant</p>
      </div>

      <div className="join-content">
        <div className="join-info">
          <div className="info-card">
            <h2>🎵 Pourquoi nous rejoindre ?</h2>
            <ul>
              <li>Partager votre passion pour le chant choral</li>
              <li>Rencontrer d'autres passionnés de musique</li>
              <li>Participer à des concerts et événements</li>
              <li>Progresser vocalement dans une ambiance bienveillante</li>
              <li>Faire partie d'une communauté artistique active</li>
            </ul>
          </div>

          <div className="info-card">
            <h2>📅 Répétitions</h2>
            <div className="schedule">
              <p><strong>Quand :</strong> Tous les vendredis soirs</p>
              <p><strong>Heure :</strong> 20h30 - 22h30</p>
              <p><strong>Lieu :</strong> Salle polyvalente de Saint-Thibault des Vignes</p>
              <p><strong>Adresse :</strong> Rue de la Mairie, 77400 Saint-Thibault des Vignes</p>
            </div>
          </div>

          <div className="info-card">
            <h2>👥 Profils recherchés</h2>
            <div className="profiles">
              <div className="profile-type">
                <h3>🎤 Choristes</h3>
                <p>Toutes les voix sont les bienvenues : Soprano, Alto, Ténor, Basse</p>
              </div>
              <div className="profile-type">
                <h3>🎹 Accompagnateurs</h3>
                <p>Pianistes et instrumentistes pour accompagner la chorale</p>
              </div>
              <div className="profile-type">
                <h3>🎼 Chefs de chœur assistants</h3>
                <p>Pour aider à la direction et à la préparation des œuvres</p>
              </div>
            </div>
          </div>
        </div>

        <div className="join-form-section">
          <div className="form-card">
            <h2>📝 Formulaire d'inscription</h2>
            <p>Remplissez ce formulaire pour nous faire part de votre intérêt</p>
            
            <form className="join-form">
              <div className="form-group">
                <label htmlFor="name">Nom complet *</label>
                <input type="text" id="name" name="name" required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input type="email" id="email" name="email" required />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Téléphone</label>
                <input type="tel" id="phone" name="phone" />
              </div>

              <div className="form-group">
                <label htmlFor="voice">Type de voix</label>
                <select id="voice" name="voice">
                  <option value="">Je ne sais pas</option>
                  <option value="soprano">Soprano</option>
                  <option value="alto">Alto</option>
                  <option value="tenor">Ténor</option>
                  <option value="baryton">Baryton</option>
                  <option value="basse">Basse</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="experience">Expérience musicale</label>
                <textarea 
                  id="experience" 
                  name="experience" 
                  rows="4" 
                  placeholder="Parlez-nous de votre expérience en chant, lecture de partitions, etc."
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="4" 
                  placeholder="Pourquoi souhaitez-vous rejoindre notre chorale ?"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Envoyer ma candidature
              </button>
            </form>
          </div>

          <div className="contact-info">
            <h3>📞 Contact direct</h3>
            <p>Vous préférez nous contacter directement ?</p>
            <div className="contact-details">
              <p><strong>Email :</strong> contact@castcantoria.fr</p>
              <p><strong>Téléphone :</strong> 01 23 45 67 89</p>
              <p><strong>Responsable :</strong> Jean Martin</p>
            </div>
          </div>
        </div>
      </div>

      <div className="join-footer">
        <h3>🎼 Première séance d'essai offerte !</h3>
        <p>Venez nous rencontrer et participez à une répétition sans engagement. 
           C'est l'occasion de découvrir l'ambiance et de voir si la chorale vous correspond.</p>
        <div className="cta-section">
          <p><strong>Prochaine répétition :</strong> Vendredi prochain à 20h30</p>
          <button className="cta-btn">
            Je viens essayer !
          </button>
        </div>
      </div>
    </div>
  );
};

export default Join;