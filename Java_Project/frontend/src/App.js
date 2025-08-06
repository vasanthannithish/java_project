import React, { useState } from 'react';
import MemeList from './components/MemeList';
import MemeForm from './components/MemeForm';
import './App.css';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleMemeCreated = (newMeme) => {
    showNotification('Meme created successfully! 🎉');
    setShowForm(false);
  };

  const handleError = (errorMessage) => {
    showNotification(errorMessage, 'error');
  };

  const handleFormCancel = () => {
    setShowForm(false);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1>🎭 Meme Generator</h1>
          <p>Create, share, and discover the best memes!</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="create-meme-btn"
        >
          ➕ Create Meme
        </button>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <MemeList onError={handleError} />
      </main>

      {/* Meme Form Modal */}
      {showForm && (
        <MemeForm
          onMemeCreated={handleMemeCreated}
          onError={handleError}
          onCancel={handleFormCancel}
        />
      )}

      {/* Notification */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          <span className="notification-message">{notification.message}</span>
          <button 
            onClick={() => setNotification(null)}
            className="notification-close"
          >
            ✕
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>&copy; 2024 Meme Generator. Built with React & Spring Boot.</p>
      </footer>
    </div>
  );
}

export default App;
