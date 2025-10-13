import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import './ChatPage.css';

const SOCKET_URL = 'http://localhost:3001';

const socket = io(SOCKET_URL, {
  autoConnect: false
});

const ChatPage = ({ username }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef(null);

  const formatTime = (date) => {
    const dateObj = date instanceof Date ? date : new Date(date);
    
    if (isNaN(dateObj.getTime())) {
      return '--:--';
    }
    
    return dateObj.toLocaleTimeString('fr-FR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const createMessage = (text, type = 'user') => ({
    id: Date.now(),
    username,
    message: text.trim(),
    timestamp: new Date(),
    type
  });

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message = createMessage(newMessage);
    
    if (!isConnected) {
      setMessages(prev => [...prev, message]);
    }
    
    if (isConnected) {
      socket.emit('chat message', message);
    }
    
    setNewMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      handleSubmit(e);
    }
  };

  const handleSocketMessage = (msg) => {
    if (typeof msg.timestamp === 'string') {
      msg.timestamp = new Date(msg.timestamp);
    }
    setMessages(prev => [...prev, msg]);
  };

  useEffect(() => {
    socket.connect();
    
    socket.on('connect', () => {
      setIsConnected(true);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('chat message', handleSocketMessage);

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('chat message');
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="chat-header-content">
          <h1>💬 Live Chat</h1>
          <div className="user-info">
            <span className="user-avatar">{username.charAt(0).toUpperCase()}</span>
            <span className="username">{username}</span>
            <div className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}>
              {isConnected ? '✅' : '🔴'}
            </div>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg) => {
          const isSystem = msg.type !== 'user';
          const isOwn = !isSystem && msg.username === username;
          const messageClass = isSystem
            ? 'message-system'
            : isOwn
              ? 'message-user'
              : 'message-other';
          return (
          <div 
            key={msg.id} 
            className={`message ${messageClass}`}
          >
            <div className="message-content">
              <div className="message-header">
                <span className="message-username">{msg.username}</span>
                <span className="message-time">{formatTime(msg.timestamp)}</span>
              </div>
              <div className="message-text">{msg.message}</div>
            </div>
          </div>
        );})}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="chat-input-container">
        <div className="chat-input-wrapper">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Tapez votre message..."
            className="chat-input"
          />
          <button type="submit" className="send-button" disabled={!newMessage.trim()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22,2 15,22 11,13 2,9"></polygon>
            </svg>
          </button>
        </div>
        {!isConnected && (
          <div className="connection-warning">
            ⚠️ Mode hors ligne - Les messages ne sont pas synchronisés
          </div>
        )}
      </form>
    </div>
  );
};

export default ChatPage; 