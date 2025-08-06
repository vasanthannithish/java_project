import React, { useState } from 'react';
import { memeService } from '../services/memeApi';
import './MemeCard.css';

const MemeCard = ({ meme, onUpdate, onError }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: meme.name,
    caption: meme.caption,
    imageUrl: meme.imageUrl
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      name: meme.name,
      caption: meme.caption,
      imageUrl: meme.imageUrl
    });
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const updatedMeme = await memeService.updateMeme(meme.id, editData);
      onUpdate(updatedMeme);
      setIsEditing(false);
    } catch (error) {
      onError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isEditing) {
    return (
      <div className="meme-card editing">
        <div className="meme-card-header">
          <input
            type="text"
            name="name"
            value={editData.name}
            onChange={handleInputChange}
            className="edit-input"
            placeholder="Meme name"
          />
        </div>
        <div className="meme-card-image">
          <img src={editData.imageUrl} alt={editData.name} />
          <input
            type="text"
            name="imageUrl"
            value={editData.imageUrl}
            onChange={handleInputChange}
            className="edit-input image-url-input"
            placeholder="Image URL"
          />
        </div>
        <div className="meme-card-caption">
          <textarea
            name="caption"
            value={editData.caption}
            onChange={handleInputChange}
            className="edit-textarea"
            placeholder="Meme caption"
            rows="3"
          />
        </div>
        <div className="meme-card-actions">
          <button 
            onClick={handleSave} 
            className="btn btn-primary"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save'}
          </button>
          <button onClick={handleCancel} className="btn btn-secondary">
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="meme-card">
      <div className="meme-card-header">
        <h3>{meme.name}</h3>
        <button onClick={handleEdit} className="btn btn-edit">
          ✏️ Edit
        </button>
      </div>
      <div className="meme-card-image">
        <img src={meme.imageUrl} alt={meme.name} />
      </div>
      <div className="meme-card-caption">
        <p>{meme.caption}</p>
      </div>
      <div className="meme-card-footer">
        <small>Created: {formatDate(meme.createdAt)}</small>
      </div>
    </div>
  );
};

export default MemeCard; 