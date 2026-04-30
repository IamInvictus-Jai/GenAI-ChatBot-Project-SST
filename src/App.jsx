import { useState } from 'react';
import { personas } from './personas';
import { sendMessage } from './api/gemini';
import PersonaSwitcher from './components/PersonaSwitcher';
import ChatWindow from './components/ChatWindow';
import SuggestionChips from './components/SuggestionChips';
import InputBar from './components/InputBar';
import './App.css';

export default function App() {
  const [activePersona, setActivePersona] = useState(personas[0]);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePersonaSwitch = (persona) => {
    setActivePersona(persona);
    setMessages([]);
    setError(null);
  };

  const handleSendMessage = async (userMessage) => {
    // Add user message to chat
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);
    setError(null);

    try {
      // Call Gemini API
      const response = await sendMessage(activePersona.systemPrompt, newMessages);
      
      // Add assistant response to chat
      setMessages([...newMessages, { role: 'assistant', content: response }]);
    } catch (err) {
      console.error('Error sending message:', err);
      setError(err.message || 'Something went wrong. Please try again.');
      
      // Add error message to chat
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: '❌ Something went wrong. Please try again or check your API key configuration.'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className="app">
      <PersonaSwitcher
        personas={personas}
        activePersona={activePersona}
        onSwitch={handlePersonaSwitch}
      />
      
      <ChatWindow
        messages={messages}
        isLoading={isLoading}
        activePersona={activePersona}
      />
      
      {messages.length === 0 && !isLoading && (
        <SuggestionChips
          suggestions={activePersona.suggestions}
          onSelect={handleSuggestionClick}
          activePersona={activePersona}
        />
      )}
      
      <InputBar
        onSend={handleSendMessage}
        isLoading={isLoading}
        activePersona={activePersona}
      />
    </div>
  );
}
