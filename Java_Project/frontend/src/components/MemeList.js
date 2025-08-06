import React, { useState, useEffect } from 'react';
import { memeService } from '../services/memeApi';
import MemeCard from './MemeCard';
import './MemeList.css';

const MemeList = ({ onError }) => {
  const [memes, setMemes] = useState([]);
  const [filteredMemes, setFilteredMemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('all'); // 'all', 'name', 'caption'

  useEffect(() => {
    fetchMemes();
  }, []);

  useEffect(() => {
    filterMemes();
  }, [memes, searchQuery, searchType]);

  const fetchMemes = async () => {
    try {
      setLoading(true);
      const data = await memeService.getMemes();
      setMemes(data);
    } catch (error) {
      onError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const filterMemes = () => {
    if (!searchQuery.trim()) {
      setFilteredMemes(memes);
      return;
    }

    let filtered = [];
    const query = searchQuery.toLowerCase().trim();

    switch (searchType) {
      case 'name':
        filtered = memes.filter(meme => 
          meme.name.toLowerCase().includes(query)
        );
        break;
      case 'caption':
        filtered = memes.filter(meme => 
          meme.caption.toLowerCase().includes(query)
        );
        break;
      default:
        filtered = memes.filter(meme => 
          meme.name.toLowerCase().includes(query) ||
          meme.caption.toLowerCase().includes(query)
        );
    }

    setFilteredMemes(filtered);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchTypeChange = (e) => {
    setSearchType(e.target.value);
  };

  const handleMemeUpdate = (updatedMeme) => {
    setMemes(prevMemes => 
      prevMemes.map(meme => 
        meme.id === updatedMeme.id ? updatedMeme : meme
      )
    );
  };

  const handleMemeCreated = (newMeme) => {
    setMemes(prevMemes => [newMeme, ...prevMemes]);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchType('all');
  };

  if (loading) {
    return (
      <div className="meme-list-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading memes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="meme-list-container">
      <div className="search-section">
        <div className="search-controls">
          <div className="search-input-group">
            <input
              type="text"
              placeholder="Search memes..."
              value={searchQuery}
              onChange={handleSearch}
              className="search-input"
            />
            {searchQuery && (
              <button onClick={clearSearch} className="clear-search">
                ✕
              </button>
            )}
          </div>
          
          <select 
            value={searchType} 
            onChange={handleSearchTypeChange}
            className="search-type-select"
          >
            <option value="all">All</option>
            <option value="name">Name</option>
            <option value="caption">Caption</option>
          </select>
        </div>

        <div className="search-results">
          {searchQuery && (
            <p className="results-count">
              Found {filteredMemes.length} meme{filteredMemes.length !== 1 ? 's' : ''}
              {searchType !== 'all' && ` in ${searchType}`}
            </p>
          )}
        </div>
      </div>

      <div className="memes-grid">
        {filteredMemes.length === 0 ? (
          <div className="empty-state">
            {searchQuery ? (
              <>
                <div className="empty-icon">🔍</div>
                <h3>No memes found</h3>
                <p>Try adjusting your search terms or search type.</p>
                <button onClick={clearSearch} className="btn btn-primary">
                  Clear Search
                </button>
              </>
            ) : (
              <>
                <div className="empty-icon">📷</div>
                <h3>No memes yet</h3>
                <p>Be the first to create a meme!</p>
              </>
            )}
          </div>
        ) : (
          filteredMemes.map(meme => (
            <MemeCard
              key={meme.id}
              meme={meme}
              onUpdate={handleMemeUpdate}
              onError={onError}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default MemeList; 