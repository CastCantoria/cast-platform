import { useAuth } from '../../contexts/AuthContext';
import './MemberDashboard.css';

const MemberDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="member-dashboard">
      <div className="dashboard-header">
        <h1>🎵 Mon Espace Membre</h1>
        <p>Bienvenue dans votre espace personnel Cast Cantoria</p>
      </div>

      <div className="dashboard-grid">
        {/* Carte de bienvenue */}
        <div className="welcome-card">
          <div className="welcome-content">
            <h2>Bonjour, {user?.member?.firstName || 'Cher membre'} !</h2>
            <p>Nous sommes ravis de vous accueillir dans la communauté Cast Cantoria.</p>
            <div className="member-stats">
              <div className="stat">
                <span className="stat-number">3</span>
                <span className="stat-label">Événements à venir</span>
              </div>
              <div className="stat">
                <span className="stat-number">12</span>
                <span className="stat-label">Partitions apprises</span>
              </div>
            </div>
          </div>
          <div className="welcome-illustration">
            <div className="music-notes">🎵 🎶</div>
          </div>
        </div>

        {/* Mes prochains événements */}
        <div className="events-section">
          <h3>📅 Mes prochains événements</h3>
          <div className="events-list">
            <div className="event-card">
              <div className="event-date">
                <span className="month">OCT</span>
                <span className="day">20</span>
              </div>
              <div className="event-details">
                <h4>Concert de Printemps Sacré</h4>
                <p className="event-location">📍 Cathédrale Saint-Louis, Tananarive</p>
                <p className="event-time">🕐 20:00 - 22:00</p>
                <div className="event-actions">
                  <button className="btn-primary">Voir détails</button>
                  <button className="btn-outline">S'inscrire</button>
                </div>
              </div>
            </div>

            <div className="event-card">
              <div className="event-date">
                <span className="month">NOV</span>
                <span className="day">15</span>
              </div>
              <div className="event-details">
                <h4>Festival de Musique Sacrée</h4>
                <p className="event-location">📍 Basilique Saint-Pierre, Antsirabe</p>
                <p className="event-time">🕐 19:30 - 21:30</p>
                <div className="event-actions">
                  <button className="btn-primary">Voir détails</button>
                  <button className="btn-outline">S'inscrire</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accès rapides */}
        <div className="quick-access">
          <h3>🚀 Accès rapides</h3>
          <div className="access-grid">
            <a href="/repertoire" className="access-card">
              <div className="access-icon">🎼</div>
              <h4>Répertoire</h4>
              <p>Consultez les partitions et enregistrements</p>
            </a>

            <a href="/profile" className="access-card">
              <div className="access-icon">👤</div>
              <h4>Mon Profil</h4>
              <p>Gérez vos informations personnelles</p>
            </a>

            <a href="/gallery" className="access-card">
              <div className="access-icon">🖼️</div>
              <h4>Galerie</h4>
              <p>Photos et vidéos des événements</p>
            </a>

            <a href="/annuaire" className="access-card">
              <div className="access-icon">📞</div>
              <h4>Annuaire</h4>
              <p>Contactez les autres membres</p>
            </a>
          </div>
        </div>

        {/* Mes statistiques */}
        <div className="stats-section">
          <h3>📈 Mon activité</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">85%</div>
              <div className="stat-label">Présence aux répétitions</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">12</div>
              <div className="stat-label">Concerts participés</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">3</div>
              <div className="stat-label">Ans dans la chorale</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;