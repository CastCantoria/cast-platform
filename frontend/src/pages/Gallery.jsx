import { useState, useEffect } from 'react';
import { mediaAPI } from '../services/api';
import './Gallery.css';

const Gallery = () => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = async () => {
    try {
      setLoading(true);
      const response = await mediaAPI.getAllMedia();
      setMedia(response.data);
    } catch (err) {
      console.error('Erreur chargement médias:', err);
      setError('Erreur lors du chargement de la galerie');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="gallery-container">
        <div className="loading">Chargement de la galerie...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="gallery-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="gallery-container">
      <div className="gallery-header">
        <h1>🖼️ Galerie Cast Cantoria</h1>
        <p>Découvrez nos moments de partage et de célébration</p>
      </div>

      {media.length === 0 ? (
        <div className="empty-gallery">
          <div className="empty-icon">📷</div>
          <h3>Aucun média pour le moment</h3>
          <p>La galerie sera bientôt remplie de nos plus beaux souvenirs</p>
        </div>
      ) : (
        <div className="gallery-grid">
          {media.map((item) => (
            <div key={item.id} className="gallery-item">
              {item.mimeType?.startsWith('image/') ? (
                <img 
                  src={item.url} 
                  alt={item.originalName}
                  className="gallery-image"
                />
              ) : item.mimeType?.startsWith('video/') ? (
                <video 
                  controls 
                  className="gallery-video"
                >
                  <source src={item.url} type={item.mimeType} />
                  Votre navigateur ne supporte pas la lecture vidéo.
                </video>
              ) : (
                <div className="gallery-file">
                  <div className="file-icon">📄</div>
                  <span>{item.originalName}</span>
                </div>
              )}
              <div className="gallery-info">
                <p className="media-name">{item.originalName}</p>
                <span className="media-date">
                  {new Date(item.createdAt).toLocaleDateString('fr-FR')}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Gallery;