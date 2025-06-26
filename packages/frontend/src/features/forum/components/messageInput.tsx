import { useState ,useRef} from "react";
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
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
const [filePreview, setFilePreview] = useState<string | null>(null);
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
  const fileInputRef = useRef<HTMLInputElement>(null);

const handleUploadClick = () => {
  fileInputRef.current?.click();
};

const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  setSelectedFile(file);

  if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
    const url = URL.createObjectURL(file);
    setFilePreview(url);
  } else {
    setFilePreview(null); // אין תצוגה מקדימה למסמכים, רק מציגים שם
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
     <>
  <Upload size={18} style={{ cursor: "pointer" }} onClick={handleUploadClick} />
  <input
    type="file"
    ref={fileInputRef}
    onChange={handleFileChange}
    style={{ display: "none" }}
  />
</>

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
 {selectedFile && (
  <div style={{ position: "relative", marginTop: "0.5rem", display: "inline-block" }}>
    
    {selectedFile.type.startsWith("image/") && filePreview && (
      <img
        src={filePreview}
        alt="תמונה שנבחרה"
        style={{ maxWidth: "200px", maxHeight: "200px", borderRadius: "8px" }}
      />
    )}

    {selectedFile.type.startsWith("video/") && filePreview && (
      <video
        src={filePreview}
        controls
        style={{ maxWidth: "200px", maxHeight: "200px", borderRadius: "8px" }}
      />
    )}

    {!selectedFile.type.startsWith("image/") && !selectedFile.type.startsWith("video/") && (
      <div style={{ padding: "0.5rem", border: "1px solid #ddd", borderRadius: "8px", background: "#f8f8f8" }}>
        {selectedFile.name}
      </div>
    )}

    {/* כפתור X להסרת הקובץ */}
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