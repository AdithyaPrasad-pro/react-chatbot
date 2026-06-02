import { useState } from "react";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  async function sendMessage() {
    if (message.trim() === "") return;

    const userText = message;

    setMessages((prevMessages) => [
      ...prevMessages,
      {
        role: "user",
        text: userText,
      },
    ]);

    setMessage("");

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: userText,
                  },
                ],
              },
            ],
          }),
        }
      );
      console.log(response.status);

      const data = await response.json();

      console.log(data);

      const aiReply =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "I couldn't generate a response.";

      setMessages((prevMessages) => [
        ...prevMessages,
        {
          role: "bot",
          text: aiReply,
        },
      ]);
    } catch (error) {
      console.log(error);

      setMessages((prevMessages) => [
        ...prevMessages,
        {
          role: "bot",
          text: "Something went wrong. Please try again.",
        },
      ]);
    }
  }

  return (
    <div className="container">
      <h1>AI Chatbot</h1>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={
              msg.role === "user"
                ? "user-message"
                : "bot-message"
            }
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Ask something..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

export default App;