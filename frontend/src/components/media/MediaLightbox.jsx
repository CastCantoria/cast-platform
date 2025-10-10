import { useState, useEffect, useCallback } from 'react';
import './MediaLightbox.css';

const MediaLightbox = ({ media, initialIndex = 0, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const currentMedia = media[currentIndex];

  const handlePrevious = useCallback(() => {
    setCurrentIndex(prev => 
      prev === 0 ? media.length - 1 : prev - 1
    );
  }, [media.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => 
      prev === media.length - 1 ? 0 : prev + 1
    );
  }, [media.length]);

  // Navigation au clavier
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          handlePrevious();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, handlePrevious, handleNext]);

  if (!isOpen || !currentMedia) return null;

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>
          ×
        </button>

        <div className="lightbox-media">
          {currentMedia.type === 'IMAGE' ? (
            <img 
              src={currentMedia.url} 
              alt={currentMedia.title}
              className="lightbox-image"
            />
          ) : currentMedia.type === 'VIDEO' ? (
            <video 
              controls 
              className="lightbox-video"
              poster={currentMedia.thumbnail}
            >
              <source src={currentMedia.url} type="video/mp4" />
              Votre navigateur ne supporte pas la lecture vidéo.
            </video>
          ) : (
            <div className="lightbox-unsupported">
              <div className="unsupported-icon">??</div>
              <p>Prévisualisation non disponible</p>
              <a 
                href={currentMedia.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Télécharger le fichier
              </a>
            </div>
          )}
        </div>

        <div className="lightbox-info">
          <h3 className="lightbox-title">{currentMedia.title}</h3>
          <div className="lightbox-meta">
            <span className="lightbox-type">{currentMedia.type.toLowerCase()}</span>
            <span className="lightbox-date">
              {new Date(currentMedia.createdAt).toLocaleDateString('fr-FR')}
            </span>
          </div>
        </div>

        {media.length > 1 && (
          <>
            <button 
              className="lightbox-nav lightbox-prev"
              onClick={handlePrevious}
            >
              ‹
            </button>
            <button 
              className="lightbox-nav lightbox-next"
              onClick={handleNext}
            >
              ›
            </button>

            <div className="lightbox-thumbnails">
              {media.map((item, index) => (
                <button
                  key={item.id}
                  className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(index)}
                >
                  {item.type === 'IMAGE' ? (
                    <img src={item.thumbnail || item.url} alt="" />
                  ) : (
                    <div className="thumbnail-placeholder">
                      {item.type === 'VIDEO' ? '??' : '??'}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export MediaLightbox;
