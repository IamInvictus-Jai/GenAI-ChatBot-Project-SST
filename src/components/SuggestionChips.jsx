import './SuggestionChips.css';

export default function SuggestionChips({ suggestions, onSelect, activePersona }) {
  return (
    <div className="suggestion-chips">
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          className="suggestion-chip"
          onClick={() => onSelect(suggestion)}
          style={{
            '--persona-color': activePersona.color
          }}
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}
