import './MessageBubble.css';

export default function MessageBubble({ message, activePersona }) {
  const isUser = message.role === 'user';
  
  return (
    <div className={`message-bubble ${isUser ? 'user' : 'assistant'}`}>
      {!isUser && (
        <div className="message-avatar" style={{ backgroundColor: activePersona.color }}>
          {activePersona.avatar}
        </div>
      )}
      <div 
        className="message-content"
        style={isUser ? { backgroundColor: activePersona.color } : {}}
      >
        {message.content}
      </div>
    </div>
  );
}
