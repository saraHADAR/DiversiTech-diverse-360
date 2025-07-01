import { useState, useRef, useEffect } from "react";
import { Send, Mic, Upload, Smile, Underline } from "lucide-react";
import { useAddForumMessageMutation } from "../../forumMessage/forumMessageApi";
import { useSelector } from "react-redux";
import type { RootState } from "../../../app/store";
import TextFormatting from "../../forumMessage/TextFormatting";
import EmojiPicker from "emoji-picker-react"; 

interface MessageInputProps {
  forumId: string;
  onMessageSent?: () => void;
}

export default function MessageInput({ forumId, onMessageSent }: MessageInputProps) {
  const [messageHtml, setMessageHtml] = useState<string>("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [toolbarVisible, setToolbarVisible] = useState(false);
  const [addForumMessage] = useAddForumMessageMutation();
  const user = useSelector((state: RootState) => state.auth.user);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [savedRange, setSavedRange] = useState<Range | null>(null);


 //לאימוג'ים
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiPickerRef = useRef<HTMLDivElement>(null);
  const emojiButtonRef = useRef<HTMLButtonElement>(null);

  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (
      showEmojiPicker &&
      emojiPickerRef.current &&
      !emojiPickerRef.current.contains(event.target as Node) &&
      emojiButtonRef.current &&
      !emojiButtonRef.current.contains(event.target as Node)
    ) {
      setShowEmojiPicker(false);
      setSavedRange(null);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, [showEmojiPicker]);


    useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        showEmojiPicker &&
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target as Node) &&
        emojiButtonRef.current &&
        !emojiButtonRef.current.contains(event.target as Node)
      ) {
        setShowEmojiPicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showEmojiPicker]);


  const handleEmojiButtonClick = () => {
  const selection = window.getSelection();
  if (
    selection &&
    selection.rangeCount > 0 &&
    contentRef.current?.contains(selection.anchorNode)
  ) {
    setSavedRange(selection.getRangeAt(0));
  }
  setShowEmojiPicker((prev) => !prev);
};


const handleEmojiClick = (emojiData: any) => {
  const emoji = emojiData.emoji;

  if (contentRef.current) {
    contentRef.current.focus();
  }

  const selection = window.getSelection();

  if (savedRange) {
    selection?.removeAllRanges();
    selection?.addRange(savedRange);
  }

  if (!selection || !selection.rangeCount) return;

  const range = selection.getRangeAt(0);

  if (!contentRef.current?.contains(range.commonAncestorContainer)) {
    return; // לא כותבים אם זה מחוץ לתיבה
  }

  range.deleteContents();
  range.insertNode(document.createTextNode(emoji));
  range.collapse(false);
  selection.removeAllRanges();
  selection.addRange(range);

  if (contentRef.current) {
    setMessageHtml(contentRef.current.innerHTML);
    contentRef.current.focus();
  }
};



//לעיצוב טקסט
  const applyColor = (color: string) => {
    document.execCommand("foreColor", false, color);
    if (contentRef.current) {
      contentRef.current.focus();
      setMessageHtml(contentRef.current.innerHTML);
    }
  };

  const updateFormattingState = () => {
    setIsBold(document.queryCommandState("bold"));
    setIsItalic(document.queryCommandState("italic"));
    setIsUnderline(document.queryCommandState("underline"));
  };

  const execCommand = (command: string) => {
    document.execCommand(command, false);
    if (contentRef.current) {
      contentRef.current.focus();
      setMessageHtml(contentRef.current.innerHTML);
      setIsBold(document.queryCommandState("bold"));
      setIsItalic(document.queryCommandState("italic"));
      setIsUnderline(document.queryCommandState("underline"));
    }
  };


//לשליחה
  const sendMessage = async () => {
    if (!messageHtml.trim() || !user?.id) return;
    try {
      await addForumMessage({
        forum_id: forumId,
        sender_id: user.id,
        content: messageHtml,
      }).unwrap();

      setMessageHtml("");
      if (contentRef.current) contentRef.current.innerHTML = "";
      setToolbarVisible(false);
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
      setFilePreview(null);
    }
  };

  const onInput = () => {
    if (contentRef.current) {
      setMessageHtml(contentRef.current.innerHTML);
    }
  };

  const isMessageEmpty = () => {
    if (!contentRef.current) return true;
    const text = contentRef.current.textContent || "";
    return text.trim() === "";
  };




  return (
    <form onSubmit={handleSubmit} onKeyDown={handleKeyDown} style={{ display: 'flex', flexDirection: 'row', width: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "0.5rem",
          background: "white",
          borderRadius: "9999px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
          border: "1px solid #ddd",
          gap: "0.75rem",
          width: "100%",
          position: "relative",
        }}
      >
        <Mic size={18} />
        <Upload size={18} style={{ cursor: "pointer" }} onClick={handleUploadClick} />
        <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: "none" }} />

       
          <span
  ref={emojiButtonRef}
  onMouseDown={(e) => {
    const selection = window.getSelection();
    if (
      selection &&
      selection.rangeCount > 0 &&
      contentRef.current?.contains(selection.anchorNode)
    ) {
      setSavedRange(selection.getRangeAt(0));
    }
  }}
  onClick={() => setShowEmojiPicker((prev) => !prev)}
  style={{ background: "transparent", border: "none", cursor: "pointer",top:"30px", display: "flex",alignItems: "center",justifyContent: "center",padding: 0, }}
>
  <Smile size={18} />
</span>
        {showEmojiPicker && (
          <div ref={emojiPickerRef} style={{ position: "absolute", bottom: "100%" }}>
            <EmojiPicker onEmojiClick={handleEmojiClick} />
          </div>
        )}

        <Underline
          size={18}
          onClick={() => setToolbarVisible((v) => !v)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
        />

        <div
          ref={contentRef}
          contentEditable
          onInput={onInput}
          onMouseUp={updateFormattingState}
          onKeyUp={updateFormattingState}
          style={{
            wordBreak: "break-word",
            width: "90%",
            flex: 1,
            minHeight: "20px",
            maxHeight: "50px",
            outline: "none",
            fontSize: "1rem",
            background: "transparent",
            direction: "rtl",
            textAlign: "right",
            fontFamily: "Arial",
            whiteSpace: "pre-wrap",
            overflowY: "auto",
            borderRadius: "4px",
          }}
          suppressContentEditableWarning={true}
        />
      </div>

      <div style={{ position: "relative" }}>
        {toolbarVisible && (
          <TextFormatting
            onCommand={execCommand}
            onColorSelect={applyColor}
            formattingState={{ isBold, isItalic, isUnderline }}
          />
        )}
      </div>

      {selectedFile && (
        <div style={{ position: "relative", display: "inline-block" }}>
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

      <button
        type="submit"
        disabled={isMessageEmpty()}
        style={{
          background: "none",
          border: "none",
          cursor: isMessageEmpty() ? "not-allowed" : "pointer",
          alignSelf: "flex-end",
        }}
      >
        <Send size={20} style={{ transform: "rotate(180deg)", color: isMessageEmpty() ? "#a0a0a0" : "#444444" }} />
      </button>
    </form>
  );
}
