import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI, postsAPI } from '../services/api';
import './Home.css';

const Home = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        setError('');

        // Récupérer les événements à venir
        const eventsResult = await eventsAPI.getUpcomingEvents(3);
        if (eventsResult.error) {
          throw new Error(eventsResult.error);
        }
        setUpcomingEvents(eventsResult.events);

        // Récupérer les articles récents
        const postsResult = await postsAPI.getRecentPosts(3);
        if (postsResult.error) {
          throw new Error(postsResult.error);
        }
        setRecentPosts(postsResult.posts);

      } catch (err) {
        console.error('Erreur chargement page d\'accueil:', err);
        setError('Erreur lors du chargement des données');
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // Formater la date
  const formatDate = (timestamp) => {
    if (!timestamp) return 'Date non définie';
    
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      return new Intl.DateTimeFormat('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    } catch (error) {
      console.error('Erreur formatage date:', error);
      return 'Date invalide';
    }
  };

  if (loading) {
    return (
      <div className="home-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Bienvenue au C.A.S.T. Cantoria</h1>
          <p className="hero-subtitle">
            Chorale Amateur de Saint-Thibault des Vignes<br />
            Partager la passion du chant choral depuis plus de 20 ans
          </p>
          <div className="hero-actions">
            <Link to="/events" className="btn btn-primary">
              Voir nos événements
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Découvrir la chorale
            </Link>
          </div>
        </div>
      </section>

      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {/* Événements à venir */}
      <section className="events-section">
        <div className="section-header">
          <h2>Événements à venir</h2>
          <Link to="/events" className="see-all-link">
            Voir tous les événements →
          </Link>
        </div>

        {upcomingEvents.length > 0 ? (
          <div className="events-grid">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="event-card">
                <div className="event-date">
                  {formatDate(event.date)}
                </div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-description">
                  {event.description || 'Aucune description disponible'}
                </p>
                {event.location && (
                  <p className="event-location">
                    📍 {event.location}
                  </p>
                )}
                <Link to={`/events/${event.id}`} className="event-link">
                  Plus d'informations
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-data">
            <p>Aucun événement à venir pour le moment</p>
            <Link to="/events" className="btn btn-outline">
              Voir tous les événements
            </Link>
          </div>
        )}
      </section>

      {/* Dernières actualités */}
      <section className="posts-section">
        <div className="section-header">
          <h2>Dernières actualités</h2>
          <Link to="/news" className="see-all-link">
            Voir toutes les actualités →
          </Link>
        </div>

        {recentPosts.length > 0 ? (
          <div className="posts-grid">
            {recentPosts.map((post) => (
              <article key={post.id} className="post-card">
                <h3 className="post-title">{post.title}</h3>
                <div className="post-meta">
                  <span className="post-date">
                    {formatDate(post.createdAt)}
                  </span>
                  {post.author && (
                    <span className="post-author">par {post.author}</span>
                  )}
                </div>
                <p className="post-excerpt">
                  {post.content?.substring(0, 150)}...
                </p>
                <Link to={`/news/${post.id}`} className="post-link">
                  Lire la suite
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-data">
            <p>Aucune actualité pour le moment</p>
          </div>
        )}
      </section>

      {/* Section informations */}
      <section className="info-section">
        <div className="info-grid">
          <div className="info-card">
            <h3>🎵 Répétitions</h3>
            <p>
              Tous les vendredis soirs<br />
              De 20h30 à 22h30<br />
              Salle polyvalente de Saint-Thibault
            </p>
          </div>
          
          <div className="info-card">
            <h3>👥 Rejoignez-nous</h3>
            <p>
              Choristes de tous niveaux bienvenus<br />
              Pas besoin de savoir lire la musique<br />
              Passion et motivation suffisent !
            </p>
            <Link to="/join" className="btn btn-outline">
              Nous rejoindre
            </Link>
          </div>
          
          <div className="info-card">
            <h3>📞 Contact</h3>
            <p>
              Pour toute information<br />
              Email: contact@castcantoria.fr<br />
              Tél: 01 23 45 67 89
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;