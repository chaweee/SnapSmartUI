import React, { useState, useRef, useEffect } from 'react';
import { FaPaperPlane, FaRobot, FaUser, FaQuestionCircle } from 'react-icons/fa';
import './Chat.css';

function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! 👋 Welcome to SNAPSMART. I\'m your AI photography assistant. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestionQuestions = [
    'What packages do you offer?',
    'How do I book a session?',
    'Can I view my photos online?',
    'What is your cancellation policy?'
  ];

  const botResponses = {
    'what packages': 'We offer three main packages: Basic (₱3,000), Professional (₱5,000), and Premium (₱8,000). Each includes different photo counts and services. Would you like more details about any package?',
    'how do i book': 'You can book through our website! Visit the "Book Now" page, fill out the booking form with your event details, and we\'ll confirm within 24 hours.',
    'can i view': 'Yes! Once your session is complete, you\'ll have secure access to your photos in our online gallery. Just log in to your account.',
    'cancellation': 'We offer 50% refund if you cancel 7 days before your event. For cancellations within 7 days, the full amount is retained.',
    'pricing': 'Our pricing varies by package. Basic starts at ₱3,000, Professional at ₱5,000, and Premium at ₱8,000.',
    'hello': 'Hi there! How can I assist you with your photography needs?',
    'hi': 'Hello! What would you like to know about SNAPSMART?',
    'thanks': 'You\'re welcome! Feel free to ask any other questions.',
    'help': 'I can help you with information about our packages, booking process, gallery access, and more. What would you like to know?'
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    for (const [key, response] of Object.entries(botResponses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }
    return 'That\'s a great question! For specific inquiries, please contact us directly or visit our contact page.';
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInput('');
    setLoading(true);

    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        text: getBotResponse(input),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setLoading(false);
    }, 500);
  };

  const handleSuggestionClick = (question) => {
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: question,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setLoading(true);

    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        text: getBotResponse(question),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="chat">
      <div className="chat-header">
        <div className="chat-header-content">
          <FaRobot className="chat-icon" />
          <div>
            <h1>SNAPSMART Chat Assistant</h1>
            <p>Your AI-powered photography assistant</p>
          </div>
        </div>
      </div>

      <div className="chat-container">
        <div className="messages-area">
          {messages.length <= 1 && (
            <div className="welcome-section">
              <div className="welcome-icon">
                <FaQuestionCircle />
              </div>
              <h2>How can we help?</h2>
              <p>Ask me anything about our photography services</p>
              <div className="suggestions">
                {suggestionQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="suggestion-btn"
                    onClick={() => handleSuggestionClick(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="messages-list">
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.type}`}>
                <div className="message-avatar">
                  {message.type === 'bot' ? (
                    <FaRobot className="avatar-icon" />
                  ) : (
                    <FaUser className="avatar-icon" />
                  )}
                </div>
                <div className="message-content">
                  <p className="message-text">{message.text}</p>
                  <span className="message-time">
                    {message.timestamp.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>
            ))}
            {loading && (
              <div className="message bot">
                <div className="message-avatar">
                  <FaRobot className="avatar-icon" />
                </div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <form className="input-area" onSubmit={handleSendMessage}>
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading || input.trim() === ''}>
            <FaPaperPlane />
          </button>
        </form>
      </div>
    </div>
  );
}

export default Chat;
