import { useState } from 'react';
import { mediaAPI } from '../../services/api';
import './MediaUpload.css';

const MediaUpload = ({ onUploadComplete }) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (file) {
      await uploadFile(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setDragOver(false);
  };

  const handleDrop = async (event) => {
    event.preventDefault();
    setDragOver(false);
    
    const file = event.dataTransfer.files[0];
    if (file) {
      await uploadFile(file);
    }
  };

  const uploadFile = async (file) => {
    setUploading(true);
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', file.name);

      const response = await mediaAPI.upload(formData);
      
      setProgress(100);
      setTimeout(() => {
        setUploading(false);
        setProgress(0);
        if (onUploadComplete) {
          onUploadComplete(response.data.media);
        }
      }, 1000);

    } catch (error) {
      console.error('Erreur upload:', error);
      setUploading(false);
      alert('Erreur lors du téléchargement');
    }
  };

  return (
    <div className="media-upload">
      <div 
        className={`upload-area ${dragOver ? 'drag-over' : ''} ${uploading ? 'uploading' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {uploading ? (
          <div className="upload-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p>Téléchargement en cours... {progress}%</p>
          </div>
        ) : (
          <>
            <div className="upload-icon">??</div>
            <p>Glissez-déposez un fichier ici ou</p>
            <label className="file-input-label">
              Parcourir les fichiers
              <input 
                type="file" 
                className="file-input"
                onChange={handleFileSelect}
                accept="image/*,video/*,audio/*,.pdf"
              />
            </label>
            <p className="upload-hint">
              Formats supportés: Images, Vidéos, Audio, PDF (max. 50MB)
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export MediaUpload;
