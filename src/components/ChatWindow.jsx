import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import './ChatWindow.css';

export default function ChatWindow({ messages, isLoading, activePersona }) {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="chat-window">
      <div className="persona-header">
        <div className="persona-avatar-large" style={{ backgroundColor: activePersona.color }}>
          {activePersona.avatar}
        </div>
        <div>
          <h2 className="persona-header-name">{activePersona.name}</h2>
          <p className="persona-header-title">{activePersona.title}</p>
        </div>
      </div>
      
      <div className="messages-container">
        {messages.length === 0 && !isLoading && (
          <div className="welcome-message">
            <p>👋 Hi! I'm {activePersona.name}. Ask me anything!</p>
          </div>
        )}
        
        {messages.map((message, index) => (
          <MessageBubble
            key={index}
            message={message}
            activePersona={activePersona}
          />
        ))}
        
        {isLoading && <TypingIndicator activePersona={activePersona} />}
        
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
