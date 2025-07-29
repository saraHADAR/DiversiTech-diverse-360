import React from "react";
import CloseIcon from "@mui/icons-material/Close";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import GTranslateIcon from "@mui/icons-material/GTranslate";
import PrimaryButton from "../../../globalComponents/ui/PrimaryButton";
interface CoverLetterModalProps {
  content: string;
  onClose: () => void;
  onChange: (newContent: string) => void;
  jobTitle: string;
}
const CoverLetterModal: React.FC<CoverLetterModalProps> = ({
  content,
  onClose,
  onChange,
  jobTitle,
}) => {
  const handleCopy = () => {
    navigator.clipboard.writeText(content);
  };
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        backgroundColor: "rgba(0, 0, 0, 0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "12px",
          width: "90%",
          maxWidth: "800px",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "2rem",
          position: "relative",
          direction: "rtl",
          fontFamily: "Heebo, sans-serif",
        }}
      >
        {/* כפתור סגירה */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1rem",
            left: "1rem",
            background: "transparent",
            border: "none",
            cursor: "pointer",
          }}
          aria-label="סגור"
        >
          <CloseIcon style={{ color: "#000", fontSize: 28 }} />
        </button>
        {/* כותרת */}
        <h2 style={{ textAlign: "center", marginBottom: "1rem", fontSize: "1.5rem", color: "#442063" }}>
          הצעה למכתב מקדים
        </h2>
        {/* טקסט המכתב */}
        <div
          style={{
            backgroundColor: "#F6F6F6",
            borderRadius: "8px",
            padding: "1rem",
            whiteSpace: "pre-wrap",
            textAlign: "right",
            lineHeight: 1.6,
            marginBottom: "1.5rem",
          }}
        >
          {content}
        </div>
        {/* שורת כפתורים תחתונה - תרגום, העתקה */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <PrimaryButton onClick={handleCopy}>
            <ContentCopyIcon style={{ marginLeft: "0.5rem" }} />
            העתקה
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};
export default CoverLetterModal;