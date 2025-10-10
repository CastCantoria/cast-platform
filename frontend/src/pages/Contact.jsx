// frontend/src/pages/Contact.jsx
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-content">
          <h1>Contact & Adhésion</h1>
          <p className="hero-subtitle">𝕮𝖍𝖔𝖊𝖚𝖗 𝕬𝖗𝖙𝖎𝖘𝖎𝖙𝖎𝖖𝖚𝖊 & 𝕾𝖕𝖎𝖗𝖎𝖙𝖎𝖚𝖊𝖑 𝖉𝖊 𝕿𝖆𝖓𝖆</p>
          <div className="hero-divider"></div>
          <blockquote>
            "Votre voix aussi peut devenir prière. Rejoignez notre famille spirituelle et artistique"
          </blockquote>
        </div>
      </section>

      {/* Coordonnées Complètes */}
      <section className="contact-info-section">
        <div className="container">
          <div className="section-header">
            <h2>Coordonnées Officielles</h2>
            <p>Plusieurs moyens de nous rejoindre</p>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3>Téléphones</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <strong>Direction & Réservations</strong>
                  <span>+261 34 11 361 57</span>
                </div>
                <div className="contact-item">
                  <strong>Artistique & WhatsApp</strong>
                  <span>+261 32 91 828 83</span>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3>Emails</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <strong>Contact Général</strong>
                  <span>castcantoria@gmail.com</span>
                </div>
                <div className="contact-item">
                  <strong>Administration</strong>
                  <span>ad-castcantoria@outlook.fr</span>
                </div>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">🌐</div>
              <h3>Réseaux & Web</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <strong>Site Internet</strong>
                  <span>cast-cantoria.vercel.app</span>
                </div>
                <div className="contact-item">
                  <strong>GitHub Projet</strong>
                  <span>github.com/CastCantoria</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emails Spécialisés */}
      <section className="specialized-emails">
        <div className="container">
          <div className="section-header">
            <h2>Contacts Spécialisés</h2>
            <p>Pour des demandes spécifiques</p>
          </div>

          <div className="emails-grid">
            <div className="email-category">
              <h3>Direction Artistique</h3>
              <div className="email-list">
                <div className="email-item">
                  <strong>Éric RASAMIMANANA</strong>
                  <span>eric.rasamimanana@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="email-category">
              <h3>Médias & Presse</h3>
              <div className="email-list">
                <div className="email-item">
                  <strong>Zoelson RANDRIANINDRINA</strong>
                  <span>zoelsonrandrianindrina@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="email-category">
              <h3>Relations Internationales</h3>
              <div className="email-list">
                <div className="email-item">
                  <strong>Liva RAMANALINARIVO</strong>
                  <span>livaramanalinarivo16@gmail.com</span>
                </div>
                <div className="email-item">
                  <strong>Théodore R.</strong>
                  <span>thr6827@gmail.com</span>
                </div>
                <div className="email-item">
                  <strong>Lova NARINDRA</strong>
                  <span>lovanarindra@yahoo.fr</span>
                </div>
                <div className="email-item">
                  <strong>Princi NARISON</strong>
                  <span>princi.narison@gmail.com</span>
                </div>
                <div className="email-item">
                  <strong>Angela R.</strong>
                  <span>andgela.ral@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="email-category">
              <h3>Coordination Technique</h3>
              <div className="email-list">
                <div className="email-item">
                  <strong>Tena Solution</strong>
                  <span>tena.solution@gmail.com</span>
                </div>
                <div className="email-item">
                  <strong>Jules R.</strong>
                  <span>julesrandriamanantsoa@gmail.com</span>
                </div>
                <div className="email-item">
                  <strong>Positif Aid</strong>
                  <span>positifaid@live.fr</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire de Contact */}
      <section className="contact-form-section">
        <div className="container">
          <div className="form-container">
            <div className="form-header">
              <h2>Formulaire de Contact</h2>
              <p>Envoyez-nous directement votre message</p>
            </div>
            
            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">Prénom *</label>
                  <input type="text" id="firstName" required />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Nom *</label>
                  <input type="text" id="lastName" required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input type="email" id="email" required />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Téléphone</label>
                <input type="tel" id="phone" placeholder="+261 ..." />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Sujet *</label>
                <select id="subject" required>
                  <option value="">Choisissez un sujet...</option>
                  <option value="adhesion">Adhésion au chœur</option>
                  <option value="reservation">Réservation de concert</option>
                  <option value="partenariat">Partenariat</option>
                  <option value="presse">Demande presse</option>
                  <option value="technique">Question technique</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea 
                  id="message" 
                  rows="6" 
                  placeholder="Votre message..." 
                  required
                ></textarea>
              </div>

              <button type="submit" className="submit-button">
                ✨ Envoyer le Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Adhésion */}
      <section className="membership-section">
        <div className="container">
          <div className="membership-content">
            <div className="membership-info">
              <h2>Rejoindre le C.A.S.T. Cantoria</h2>
              <p>
                Le C.A.S.T. Cantoria est ouvert à ceux qui ressentent l'appel du chant comme une vocation. 
                Pour intégrer cette famille musicale et spirituelle, voici les étapes :
              </p>
              
              <div className="membership-steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Premier Contact</h4>
                    <p>Présentez-vous par téléphone ou email</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Audition Amicale</h4>
                    <p>Rencontre avec le directeur artistique</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Période d'Essai</h4>
                    <p>Intégration progressive aux répétitions</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h4>Adhésion Officielle</h4>
                    <p>Devenir membre à part entière</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="membership-cta">
              <h3>Prêt à Chanter avec Nous ?</h3>
              <p>
                Que vous soyez choriste expérimenté ou débutant passionné, 
                si vous sentez l'appel du chant sacré, n'hésitez pas à nous contacter.
              </p>
              <div className="cta-buttons">
                <a href="tel:+261341136157" className="cta-button primary">
                  📞 Appeler Maintenant
                </a>
                <a href="https://wa.me/261329182883" className="cta-button secondary">
                  📱 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Informations Pratiques */}
      <section className="practical-info">
        <div className="container">
          <div className="info-grid">
            <div className="info-card">
              <h3>🕒 Horaires de Contact</h3>
              <ul>
                <li><strong>Lun-Ven:</strong> 8h00 - 18h00</li>
                <li><strong>Samedi:</strong> 9h00 - 16h00</li>
                <li><strong>Dimanche:</strong> Sur rendez-vous</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>📍 Répétitions</h3>
              <ul>
                <li><strong>Mercredi:</strong> 18h00 - 20h30</li>
                <li><strong>Samedi:</strong> 14h00 - 17h00</li>
                <li><strong>Lieu:</strong> Centre C.A.S.T. Antananarivo</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>💡 À Savoir</h3>
              <ul>
                <li>Réponse sous 48h maximum</li>
                <li>Auditions sur rendez-vous</li>
                <li>Pas de SMS pour les réservations</li>
                <li>WhatsApp préféré pour les questions rapides</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;