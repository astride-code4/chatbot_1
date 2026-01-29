import React, { useState } from "react";
import ChatbotIcon from "./comportements/chatbot";
import { getMedicalAIResponse } from "./services/medicalAI";

type Message = { text: string; sender: "user" | "bot" };

const App = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: "Bonjour ! Je suis votre assistant médical. Comment puis-je vous aider aujourd'hui ?", sender: "bot" },
  ]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const txt = message.trim();
    if (!txt || isLoading) return;

    setMessages((prev) => [...prev, { text: txt, sender: "user" }]);
    setMessage("");
    setIsLoading(true);

    try {
      // Récupérer la réponse médicale
      const botResponse = await getMedicalAIResponse(txt);
      
      // Ajouter la réponse du bot
      setTimeout(() => {
        setMessages((prev) => [...prev, { text: botResponse, sender: "bot" }]);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      console.error("Erreur:", error);
      setMessages((prev) => [...prev, { 
        text: "Désolé, une erreur est survenue. Veuillez réessayer.", 
        sender: "bot" 
      }]);
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="chatbot-popup">
        <div className="chat-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">Chabot</h2>
            <button
              className={`material-symbols-outlined toggle-btn ${isOpen ? "open" : "closed"}`}
              onClick={() => setIsOpen(!isOpen)}
            >
              keyboard_arrow_down
            </button>
          </div>
        </div>

        {isOpen && (
          <>
            <div className="chat-body">
              {messages.map((m, i) => (
                <div key={i} className={`message ${m.sender === "bot" ? "bot-message" : "user-message"}`}>
                  {m.sender === "bot" && <ChatbotIcon />}
                  <p className="message-text">{m.text}</p>
                </div>
              ))}
              {isLoading && (
                <div className="message bot-message">
                  <ChatbotIcon />
                  <p className="message-text">Je suis en train de réfléchir...</p>
                </div>
              )}
            </div>

            <div className="chat-footer">
              <form className="chat-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Message....."
                  className="message-input"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={isLoading}
                />
                {message.trim() && !isLoading && (
                  <button type="submit" className="material-symbols-outlined send-btn">
                    check
                  </button>
                )}
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default App;
