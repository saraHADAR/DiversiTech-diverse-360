import { useState } from "react";
import { Send, Mic, Upload, Smile, Underline } from "lucide-react";
import { useAddForumMessageMutation } from "../../forumMessage/forumMessageApi";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";

interface MessageInputProps {
  forumId: string;
  onMessageSent?: () => void;
}

export default function MessageInput({ forumId, onMessageSent }: MessageInputProps) {
  const [message, setMessage] = useState("");
  const [addForumMessage] = useAddForumMessageMutation();
  const user = useSelector((state: RootState) => state.auth.user);

  const sendMessage = async () => {
    if (!message.trim() || !user?.id) return;

    try {
      await addForumMessage({
        forum_id: forumId,
        sender_id: user.id,
        content: message,
      }).unwrap();

      setMessage("");
      onMessageSent?.();
    } catch (error: any) {
      console.error("שגיאה בשליחת הודעה:", error);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      style={{
    display: 'flex',
    alignItems: 'center',         
      }}
    >
<div 
     style={{
      width:"90%",
        bottom: "1rem",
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
      <Mic size={18} />
      <Upload size={18} />
      <Smile size={18} />
      <Underline size={18} />

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          fontSize: "1rem",
          background: "transparent",
          direction: "rtl",
          resize: "none",
          fontFamily: "Arial",
          height: "20px",
        }}
      />
</div>
            <button
        type="submit"
        disabled={message.trim() === ""}
        style={{
          background: "none",
          border: "none",
          cursor: message.trim() === "" ? "not-allowed" : "pointer",
        }}
      >
        <Send
          size={20}
          style={{
            transform: "rotate(180deg)",
            color: message.trim() === "" ? "#a0a0a0" : "#444444",
          }}
        />
      </button>
    </form>
  );
}
