import { useState } from "react";
import { Send, Mic, Upload, Smile, Underline, Image as GifIcon } from "lucide-react";

export default function MessageInput({ forumId }: { forumId: string }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    console.log("שליחה:", message);
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        position: "absolute",
        bottom: "1rem",
        left: "1rem",
        right: "1rem",
        display: "flex",
        alignItems: "center",
        padding: "0.75rem 1rem",
        background: "white",
        borderRadius: "9999px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
        border: "1px solid #ddd",
        gap: "0.75rem",
      }}
    >
      {/* שליחה */}
      <button type="submit" style={{ background: "none", border: "none", cursor: "pointer" }}>
        <Send size={20} style={{ transform: "rotate(180deg)", color: "#a0a0a0" }} />
      </button>

      {/* אייקונים */}
      <Mic size={18} />
      <Upload size={18} />
      <GifIcon size={18} />
      <Smile size={18} />
      <Underline size={18} />

      {/* שדה טקסט */}
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="היסטוריה מופעלת"
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          fontSize: "1rem",
          background: "transparent",
          direction: "rtl",
        }}
      />
    </form>
  );
}
