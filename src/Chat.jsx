import React, { useEffect, useState, useRef } from "react";

const Chat = ({ userEmail }) => {
  const [question, setQuestion] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Fetch user history from backend
  const fetchHistory = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/history/${userEmail}`);
      const data = await res.json();
      setChatHistory(data);
    } catch (err) {
      console.error("Error fetching chat history:", err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Scroll to bottom whenever chat updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, loading]);

  const handleAsk = async () => {
    if (!question.trim()) return;

    // Add user message instantly
    const newChat = { question, answer: "" };
    setChatHistory(prev => [...prev, newChat]);
    setLoading(true);
    setQuestion("");

    try {
      const res = await fetch("http://localhost:5000/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, question: newChat.question })
      });

      const data = await res.json();

      // Update the last chat with AI answer
      setChatHistory(prev => {
        const updated = [...prev];
        updated[updated.length - 1].answer = data.answer || "Sorry, no answer yet.";
        return updated;
      });
    } catch (err) {
      console.error("Error asking question:", err);
      setChatHistory(prev => {
        const updated = [...prev];
        updated[updated.length - 1].answer = "Error: Could not get response.";
        return updated;
      });
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAsk();
    }
  };

  return (
    <div className="form-container">
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Ask a Question</h2>
      <div className="chat-box chat-container">
        {chatHistory.map((chat, idx) => (
          <div key={idx}>
            <div className="chat-message user">Q: {chat.question}</div>
            <div className="chat-message ai">
              {chat.answer || (loading && idx === chatHistory.length - 1 ? "AI is typing..." : "")}
            </div>
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      <input
        type="text"
        placeholder="Type your question and press Enter..."
        value={question}
        onChange={e => setQuestion(e.target.value)}
        onKeyDown={handleKeyPress}
      />
      <button onClick={handleAsk} disabled={loading}>
        {loading ? "Waiting..." : "Ask"}
      </button>
    </div>
  );
};

export default Chat;
