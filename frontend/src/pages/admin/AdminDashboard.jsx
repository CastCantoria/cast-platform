import { useAuth } from '../../contexts/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="header-content">
          <h1>⚙️ Tableau de Bord Administrateur</h1>
          <p>Gestion complète de Cast Cantoria</p>
          <div className="admin-badge">
            <span className={`role-badge role-${user?.role?.toLowerCase()}`}>
              {user?.role === 'SUPER_ADMIN' ? 'Super Administrateur' : 'Administrateur'}
            </span>
          </div>
        </div>
      </div>

      <div className="admin-grid">
        {/* Statistiques globales */}
        <div className="stats-overview">
          <h2>📊 Aperçu général</h2>
          <div className="stats-cards">
            <div className="stat-card admin-stat">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <div className="stat-number">156</div>
                <div className="stat-label">Membres actifs</div>
              </div>
            </div>

            <div className="stat-card admin-stat">
              <div className="stat-icon">📅</div>
              <div className="stat-content">
                <div className="stat-number">8</div>
                <div className="stat-label">Événements à venir</div>
              </div>
            </div>

            <div className="stat-card admin-stat">
              <div className="stat-icon">🖼️</div>
              <div className="stat-content">
                <div className="stat-number">247</div>
                <div className="stat-label">Médias en ligne</div>
              </div>
            </div>

            <div className="stat-card admin-stat">
              <div className="stat-icon">💰</div>
              <div className="stat-content">
                <div className="stat-number">12K</div>
                <div className="stat-label">€ Collectés</div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions d'administration */}
        <div className="admin-actions">
          <h2>🔧 Actions rapides</h2>
          <div className="actions-grid">
            <a href="/admin/users" className="action-card admin-action">
              <div className="action-icon">👥</div>
              <h3>Gestion des membres</h3>
              <p>Gérer les comptes et permissions</p>
              <div className="action-badge">12 nouveaux</div>
            </a>

            <a href="/admin/events" className="action-card admin-action">
              <div className="action-icon">📅</div>
              <h3>Événements</h3>
              <p>Créer et gérer les concerts</p>
              <div className="action-badge">3 à modérer</div>
            </a>

            <a href="/admin/media" className="action-card admin-action">
              <div className="action-icon">🖼️</div>
              <h3>Médias</h3>
              <p>Gérer photos et vidéos</p>
              <div className="action-badge">47 nouveaux</div>
            </a>

            <a href="/admin/content" className="action-card admin-action">
              <div className="action-icon">📝</div>
              <h3>Contenu</h3>
              <p>Articles et pages du site</p>
              <div className="action-badge">5 brouillons</div>
            </a>

            {user?.role === 'SUPER_ADMIN' && (
              <>
                <a href="/admin/settings" className="action-card admin-action super-admin">
                  <div className="action-icon">⚙️</div>
                  <h3>Paramètres</h3>
                  <p>Configuration du site</p>
                </a>

                <a href="/admin/analytics" className="action-card admin-action super-admin">
                  <div className="action-icon">📈</div>
                  <h3>Analytics</h3>
                  <p>Statistiques avancées</p>
                </a>
              </>
            )}
          </div>
        </div>

        {/* Dernières activités */}
        <div className="recent-activity">
          <h2>🕐 Activité récente</h2>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">👤</div>
              <div className="activity-content">
                <p><strong>Marie Dupont</strong> a rejoint la chorale</p>
                <span className="activity-time">Il y a 2 heures</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon">📅</div>
              <div className="activity-content">
                <p>Nouvel événement créé : <strong>Concert de Noël</strong></p>
                <span className="activity-time">Il y a 5 heures</span>
              </div>
            </div>

            <div className="activity-item">
              <div className="activity-icon">🖼️</div>
              <div className="activity-content">
                <p><strong>15 nouvelles photos</strong> uploadées</p>
                <span className="activity-time">Il y a 1 jour</span>
              </div>
            </div>
          </div>
        </div>

        {/* Événements à venir (vue admin) */}
        <div className="admin-events">
          <h2>🎵 Événements à venir</h2>
          <div className="events-table">
            <div className="table-header">
              <span>Date</span>
              <span>Événement</span>
              <span>Inscrits</span>
              <span>Actions</span>
            </div>
            <div className="table-row">
              <span className="event-date">20 OCT</span>
              <span className="event-title">Concert de Printemps Sacré</span>
              <span className="event-attendees">45/60</span>
              <span className="event-actions">
                <button className="btn-small">✏️</button>
                <button className="btn-small">👁️</button>
              </span>
            </div>
            <div className="table-row">
              <span className="event-date">15 NOV</span>
              <span className="event-title">Festival de Musique Sacrée</span>
              <span className="event-attendees">32/80</span>
              <span className="event-actions">
                <button className="btn-small">✏️</button>
                <button className="btn-small">👁️</button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;