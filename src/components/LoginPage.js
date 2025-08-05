import React, { useState } from 'react';
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const [pseudo, setPseudo] = useState('');
  const [error, setError] = useState('');

  const validatePseudo = (pseudo) => {
    if (!pseudo.trim()) {
      return 'Veuillez entrer un pseudo';
    }
    
    if (pseudo.trim().length < 2) {
      return 'Le pseudo doit contenir au moins 2 caractères';
    }
    
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationError = validatePseudo(pseudo);
    if (validationError) {
      setError(validationError);
      return;
    }
    
    setError('');
    onLogin(pseudo.trim());
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>💬 Live Chat</h1>
          <p>Rejoignez la conversation en temps réel</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="pseudo">Votre pseudo</label>
            <input
              type="text"
              id="pseudo"
              value={pseudo}
              onChange={(e) => setPseudo(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Entrez votre pseudo..."
              autoFocus
            />
            {error && <span className="error-message">{error}</span>}
          </div>
          
          <button type="submit" className="login-button">
            Rejoindre le chat
          </button>
        </form>
        
        <div className="login-footer">
          <p>Connectez-vous pour commencer à discuter !</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage; 