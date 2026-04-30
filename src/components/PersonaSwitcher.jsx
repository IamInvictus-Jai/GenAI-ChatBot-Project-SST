import './PersonaSwitcher.css';

export default function PersonaSwitcher({ personas, activePersona, onSwitch }) {
  return (
    <div className="persona-switcher">
      {personas.map((persona) => (
        <button
          key={persona.id}
          className={`persona-tab ${activePersona.id === persona.id ? 'active' : ''}`}
          onClick={() => onSwitch(persona)}
          style={{
            '--persona-color': persona.color
          }}
        >
          <span className="persona-avatar" style={{ backgroundColor: persona.color }}>
            {persona.avatar}
          </span>
          <span className="persona-name">{persona.name}</span>
        </button>
      ))}
    </div>
  );
}
