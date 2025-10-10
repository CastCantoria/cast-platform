// frontend/src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI } from '../services/api';
import './Home.css';

const Home = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      const [eventsResponse] = await Promise.all([
        eventsAPI.getUpcoming()
      ]);
      
      setUpcomingEvents(eventsResponse.data || []);
    } catch (error) {
      console.error('Erreur chargement données accueil:', error);
      // Données de fallback
      setUpcomingEvents([
        {
          id: 1,
          title: "Concert de Noël 2024",
          date: "2024-12-24T20:00:00.000Z",
          location: "Cathédrale d'Andohalo",
          description: "Venez célébrer Noël avec le C.A.S.T. Cantoria"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">𝕮.𝕬.𝕾.𝕿.</h1>
          <h2 className="hero-subtitle">𝕮𝖍𝖔𝖊𝖚𝖗 𝕬𝖗𝖙𝖎𝖘𝖎𝖙𝖎𝖖𝖚𝖊 & 𝕾𝖕𝖎𝖗𝖎𝖙𝖚𝖊𝖑 𝖉𝖊 𝕿𝖆𝖓𝖆</h2>
          <p className="hero-tagline">Cantoria - Quand la voix devient prière</p>
          
          <div className="hero-divider"></div>
          
          <blockquote className="hero-quote">
            "Quand l'art devient prière, la musique touche l'âme"
          </blockquote>

          {/* Informations de contact */}
          <div className="hero-contact">
            <p>📞 +261 34 11 361 57</p>
            <p>📱 +261 32 91 828 83 (WhatsApp)</p>
            <p>📧 ad-castcantoria@outlook.fr</p>
          </div>
        </div>
      </section>

      {/* Prochains événements */}
      {!loading && upcomingEvents.length > 0 && (
        <section className="upcoming-events-section">
          <div className="container">
            <h2>Prochains Concerts</h2>
            <div className="events-grid">
              {upcomingEvents.map(event => (
                <div key={event.id} className="event-card">
                  <h3>{event.title}</h3>
                  <p className="event-date">{formatDate(event.date)}</p>
                  <p className="event-location">{event.location}</p>
                  {event.description && (
                    <p className="event-description">{event.description}</p>
                  )}
                  <Link to="/concerts" className="event-link">
                    Plus d'informations →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Introduction Section */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-content">
            <h2>Depuis 2003, une voix sacrée à Madagascar</h2>
            <p>
              Fondé en 2003 à Antananarivo, le <strong>C.A.S.T. - Chœur Artistique & Spirituel de Tanà</strong> 
              est un ensemble vocal dont l'essence repose sur le souffle sacré de la musique. 
              Fruit d'une convergence de vocations artistiques et spirituelles, il rassemble des choristes 
              issus de toutes les Églises chrétiennes du FFKM — Fiombonan'ny Fiangonana Kristiana eto Madagasikara — 
              illustrant ainsi une véritable unité œcuménique.
            </p>
            
            <div className="mission-grid">
              <div className="mission-card">
                <div className="mission-icon">🎵</div>
                <h3>Mission Artistique</h3>
                <p>Porter la beauté du chant sacré malgache au plus haut niveau d'exigence</p>
              </div>
              
              <div className="mission-card">
                <div className="mission-icon">🙏</div>
                <h3>Mission Spirituelle</h3>
                <p>Faire de chaque concert une offrande et de chaque voix une prière</p>
              </div>
              
              <div className="mission-card">
                <div className="mission-icon">🤝</div>
                <h3>Mission Œcuménique</h3>
                <p>Unir les traditions chrétiennes dans l'harmonie vocale</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* In Memoriam Section */}
      <section className="memoriam-section">
        <div className="container">
          <div className="memoriam-content">
            <h2>🎗️ In Memoriam – Le murmure d'un homme devenu souffle éternel</h2>
            <div className="memoriam-text">
              <p>
                Avant même d'évoquer les fondations visibles du chœur, il est juste de saluer une présence 
                discrète mais essentielle : <strong>Monsieur Lucien Emmanuel RANDRIANARIVELO (†)</strong>.
              </p>
              
              <blockquote className="tribute-quote">
                "Misaotra anao, Raiamandreny. Ianao no nandika sy nandray ny feon'ny lanitra ho tenin'ny tanindrazana."
              </blockquote>
              
              <p>
                Son héritage est immatériel, mais palpable à chaque instant, dans chaque vibration du chœur. 
                Il ne chantait pas… mais c'est grâce à lui que chacun peut chanter avec clarté et profondeur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Rapide */}
      <section className="quick-contact">
        <div className="container">
          <div className="contact-info">
            <h3>Rejoignez notre mission sacrée</h3>
            <div className="contact-details">
              <p>📞 <strong>+261 34 11 361 57</strong></p>
              <p>📱 <strong>+261 32 91 828 83</strong> (WhatsApp)</p>
              <p>📧 <strong>ad-castcantoria@outlook.fr</strong></p>
            </div>
            <div className="contact-actions">
              <Link to="/contact" className="cta-button">Nous Contacter</Link>
              <Link to="/nous-rejoindre" className="cta-button secondary">Rejoindre le Chœur</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;