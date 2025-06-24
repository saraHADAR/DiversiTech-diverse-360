import { useState } from "react";
import { Send, Mic, Upload, Smile, Underline, Image as GifIcon } from "lucide-react";
import {useAddForumMessageMutation} from "../../forumMessage/forumMessageApi"
import { useSelector } from 'react-redux';
import type { RootState } from '../../../app/store'

export default function MessageInput({ forumId }: { forumId: string }) {
  const [message, setMessage] = useState("");
  const [addForumMessage]=useAddForumMessageMutation();
  const user = useSelector((state: RootState) => state.auth.user);
  const sender_id = user?.id;

  const handleSubmit =async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
      if (!user?.id) {
    console.error("אין משתמש מחובר - אי אפשר לשלוח הודעה");
    return;
  }

    try {
    await addForumMessage({
      forum_id: forumId,
      sender_id: user!.id,
      content: message
    }).unwrap();

    setMessage("");
    } catch (error: any) {
    console.error("שגיאה בשליחת הודעה:", error);
    alert("אירעה שגיאה בשליחת ההודעה, נא לנסות שוב.");
  }

  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        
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
      {/* שליחה */}
      <button type="submit"  disabled={message.trim() === ""} style={{ background: "none", border: "none",  cursor: message.trim() === "" ? "not-allowed" : "pointer", }}>
        <Send size={20} style={{ transform: "rotate(180deg)", color: message.trim() === "" ? "#a0a0a0" : "#444444", }} />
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
