import React, { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [sessionId, setSessionId] = useState(null);

  const sendMessage = async () => {
    if (!input.trim()) return;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sessionId: sessionId,
          message: input,
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        { role: "user", text: input },
        { role: "assistant", text: data.reply },
      ]);

      setSessionId(data.sessionId);
      setInput("");
    } catch (error) {
      console.error("Error:", error);
      alert("Backend not running or connection error.");
    }
  };

  return (
    <div style={styles.container}>
      <h2>AI Support Assistant</h2>

      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={
              msg.role === "user"
                ? styles.userMessage
                : styles.assistantMessage
            }
          >
            <strong>{msg.role}:</strong> {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputContainer}>
        <input
          type="text"
          value={input}
          placeholder="Type your message..."
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "50px auto",
    fontFamily: "Arial",
    textAlign: "center",
  },
  chatBox: {
    border: "1px solid #ccc",
    height: "300px",
    overflowY: "auto",
    padding: "10px",
    marginBottom: "10px",
    textAlign: "left",
  },
  userMessage: {
    backgroundColor: "#d1e7dd",
    padding: "8px",
    margin: "5px 0",
    borderRadius: "5px",
  },
  assistantMessage: {
    backgroundColor: "#f8d7da",
    padding: "8px",
    margin: "5px 0",
    borderRadius: "5px",
  },
  inputContainer: {
    display: "flex",
  },
  input: {
    flex: 1,
    padding: "8px",
  },
  button: {
    padding: "8px",
  },
};

export default App;