import { useState, useEffect } from 'react';
import { mediaAPI } from '../../services/api';
import MediaUpload from './MediaUpload';
import './MediaGallery.css';

const MediaGallery = () => {
  const [media, setMedia] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMedia();
  }, [filter]);

  const fetchMedia = async () => {
    try {
      const params = filter !== 'all' ? { type: filter } : {};
      const response = await mediaAPI.getAll(params);
      setMedia(response.data);
    } catch (error) {
      console.error('Erreur chargement médias:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadComplete = (newMedia) => {
    setMedia(prev => [newMedia, ...prev]);
  };

  const getMediaIcon = (type) => {
    switch (type) {
      case 'IMAGE': return '???';
      case 'VIDEO': return '??';
      case 'AUDIO': return '??';
      default: return '??';
    }
  };

  if (loading) {
    return <div className="loading">Chargement de la galerie...</div>;
  }

  return (
    <div className="media-gallery">
      <div className="gallery-header">
        <h2>Galerie Média</h2>
        <div className="gallery-controls">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tous les médias</option>
            <option value="IMAGE">Images</option>
            <option value="VIDEO">Vidéos</option>
            <option value="AUDIO">Audio</option>
          </select>
        </div>
      </div>

      <MediaUpload onUploadComplete={handleUploadComplete} />

      <div className="media-grid">
        {media.map(item => (
          <div key={item.id} className="media-item">
            <div className="media-preview">
              {item.type === 'IMAGE' ? (
                <img src={item.url} alt={item.title} />
              ) : (
                <div className="media-placeholder">
                  {getMediaIcon(item.type)}
                </div>
              )}
            </div>
            <div className="media-info">
              <h4>{item.title}</h4>
              <p className="media-type">{item.type.toLowerCase()}</p>
              <p className="media-date">
                {new Date(item.createdAt).toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        ))}
      </div>

      {media.length === 0 && (
        <div className="no-media">
          <p>Aucun média trouvé</p>
        </div>
      )}
    </div>
  );
};

export MediaGallery;
