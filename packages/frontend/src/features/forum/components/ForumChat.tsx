import React, { useState, useEffect, useRef } from "react";
import { useGetAllForumMessagesByForumIdQuery, useAddForumMessageMutation } from "../../forumMessage/forumMessageApi";
import { formatDistanceToNow } from "date-fns";
import he from "date-fns/locale/he";
import { ForumMessage } from "../../forumMessage/forumMessageTypes";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import { Mic, Upload, Smile, Underline, Send } from "lucide-react";

interface ForumChatProps {
  forumId: string;
  onMessageSent?: () => void;
}

const ForumChat: React.FC<ForumChatProps> = ({ forumId, onMessageSent }) => {
  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [now, setNow] = useState<number>(Date.now());

  const user = useSelector((state: RootState) => state.auth.user);
  const [addForumMessage] = useAddForumMessageMutation();
  const { data: messages, error, isLoading } = useGetAllForumMessagesByForumIdQuery(forumId);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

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

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
      setFilePreview(URL.createObjectURL(file));
    } else {
      setFilePreview(null);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div style={{ width: "100%", padding: "1rem" }}>
      {/* הצגת הודעות */}
      <div style={{ marginBottom: "1rem" }}>
        {isLoading && <p>טוען הודעות...</p>}
        {error && <p>שגיאה בטעינת ההודעות</p>}
        {!isLoading && !error && messages?.length === 0 && <p>אין הודעות בפורום זה</p>}
        {!isLoading && !error && messages?.map((msg: ForumMessage) => (
          <div key={msg.id} style={{ marginBottom: 20, padding: 10, border: "1px solid #ccc", borderRadius: 8 }}>
            <div style={{ fontSize: "0.8rem", color: "#666" }}>
              לפני {formatDistanceToNow(new Date(msg.sent_at), { addSuffix: true, locale: he })}
            </div>
            <div>{msg.content}</div>
          </div>
        ))}
      </div>

      {/* טופס שליחה */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        onKeyDown={handleKeyDown}
        style={{ display: "flex", alignItems: "center", flexDirection: "column", gap: "0.5rem" }}
      >
        <div
          style={{
            width: "100%",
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
          <Upload size={18} style={{ cursor: "pointer" }} onClick={handleUploadClick} />
          <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: "none" }} />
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
          <button
            type="submit"
            disabled={message.trim() === ""}
            style={{
              background: "none",
              border: "none",
              cursor: message.trim() === "" ? "not-allowed" : "pointer",
            }}
          >
            <Send size={20} style={{ transform: "rotate(180deg)", color: message.trim() === "" ? "#a0a0a0" : "#444444" }} />
          </button>
        </div>

        {/* תצוגת קובץ מצורף */}
        {selectedFile && (
          <div style={{ position: "relative" }}>
            {selectedFile.type.startsWith("image/") && filePreview && (
              <img src={filePreview} alt="תמונה שנבחרה" style={{ maxWidth: "200px", maxHeight: "200px", borderRadius: "8px" }} />
            )}
            {selectedFile.type.startsWith("video/") && filePreview && (
              <video src={filePreview} controls style={{ maxWidth: "200px", maxHeight: "200px", borderRadius: "8px" }} />
            )}
            {!selectedFile.type.startsWith("image/") && !selectedFile.type.startsWith("video/") && (
              <div style={{ padding: "0.5rem", border: "1px solid #ddd", borderRadius: "8px", background: "#f8f8f8" }}>
                {selectedFile.name}
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setSelectedFile(null);
                setFilePreview(null);
              }}
              style={{
                position: "absolute",
                top: "5px",
                left: "5px",
                background: "rgba(200, 200, 200, 0.5)",
                color: "black",
                border: "none",
                borderRadius: "50%",
                width: "20px",
                height: "20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
              }}
            >
              ×
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default ForumChat;
