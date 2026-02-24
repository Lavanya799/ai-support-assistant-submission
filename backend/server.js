const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ----------------------------
// Chat API
// ----------------------------
app.post("/api/chat", (req, res) => {
  console.log("Chat API called");

  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  let reply = "";

  const text = message.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    reply = "Hello! How can I help you today?";
  } 
  else if (text.includes("website")) {
    reply = "If your website is not loading, check internet, server status, hosting service, and browser console errors.";
  } 
  else if (text.includes("node")) {
    reply = "Node.js is a JavaScript runtime used for backend development.";
  } 
  else if (text.includes("react")) {
    reply = "React is a JavaScript library used for building user interfaces.";
  } 
  else {
    reply = "I understand your question. Please provide more details.";
  }

  res.json({
    sessionId: "demo-session",
    reply: reply
  });
});

// ----------------------------
// Sessions API
// ----------------------------
app.get("/api/sessions", (req, res) => {
  res.json([]);
});

// ----------------------------
// Start Server
// ----------------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});