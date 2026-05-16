"use client";

import { useChat } from "@ai-sdk/react";

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <h1>AI Chat</h1>

      <div style={{ minHeight: "300px", border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem", borderRadius: "8px", overflowY: "auto" }}>
        {messages.map((m) => (
          <div key={m.id} style={{ marginBottom: "0.5rem" }}>
            <strong>{m.role === "user" ? "You" : "AI"}:</strong> {m.content}
          </div>
        ))}
        {isLoading && <div style={{ color: "#888" }}>AI is thinking...</div>}
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.5rem" }}>
        <input
          value={input}
          onChange={handleInputChange}
          placeholder="Ask a question..."
          style={{ flex: 1, padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button type="submit" disabled={isLoading} style={{ padding: "0.5rem 1rem" }}>
          Send
        </button>
      </form>
    </main>
  );
}
