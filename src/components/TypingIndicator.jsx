import './TypingIndicator.css';

export default function TypingIndicator({ activePersona }) {
  return (
    <div className="message-bubble assistant">
      <div className="message-avatar" style={{ backgroundColor: activePersona.color }}>
        {activePersona.avatar}
      </div>
      <div className="typing-indicator">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}
