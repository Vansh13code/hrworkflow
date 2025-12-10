import React, { useState } from "react";

export default function AiChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! I'm your workflow AI assistant. Ask anything!" }
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);

    setMessages(m => [
      ...m,
      { sender: "bot", text: "Thanks! I'm processing your question..." }
    ]);

    setInput("");
  };

  return (
    <div>
      {}
      <button 
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "#58a6ff",
          border: "none",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          fontSize: "25px",
          cursor: "pointer",
          color: "black"
        }}
      >
        💬
      </button>

      {}
      {open && (
        <div style={{
          position: "fixed",
          bottom: "100px",
          right: "20px",
          width: "300px",
          height: "380px",
          background: "#161b22",
          borderRadius: "10px",
          padding: "10px",
          color: "white",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 0 10px #00000055"
        }}>
          
          <div style={{ flex: 1, overflowY: "auto", padding: "5px" }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                margin: "8px 0",
                textAlign: m.sender === "user" ? "right" : "left"
              }}>
                <span style={{
                  display: "inline-block",
                  padding: "8px",
                  background: m.sender === "user" ? "#238636" : "#30363d",
                  borderRadius: "6px"
                }}>
                  {m.text}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex" }}>
            <input
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "6px",
                border: "none",
                marginRight: "5px"
              }}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              onClick={send}
              style={{
                background: "#58a6ff",
                border: "none",
                borderRadius: "6px",
                padding: "8px 10px",
                cursor: "pointer"
              }}
            >
              ➤
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
