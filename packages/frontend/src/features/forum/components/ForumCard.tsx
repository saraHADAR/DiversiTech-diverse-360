import React, { useState } from "react";
import { Forum } from "../forumTypes";

interface ForumCardProps {
  forum: Forum;
  onEditClick: () => void;
  onViewDetails: (id: string) => void;
  onClick?: () => void;
  onDeleteClick: () => void;
  isDropdownOpen: boolean;
  onDropdownToggle: () => void;
  getCreatererName: (id: string) => string;
}

const shortenText = (text: string) => {
  return text.length > 16 ? text.slice(0, 16) + "..." : text;
};

const ForumCard: React.FC<ForumCardProps> = ({
  forum,
  onEditClick,
  onClick,
  onDeleteClick,
  onViewDetails,
  isDropdownOpen,
  onDropdownToggle,
  getCreatererName,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isHovered1, setIsHovered1] = useState(false);
  const [isHovered2, setIsHovered2] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isCardHovered, setIsCardHovered] = useState(false);

  const styles = {
    card: {
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      margin: "12px 0",
      backgroundColor: "#f9f9f9",
      direction: "rtl" as const,
      fontFamily: "sans-serif",
      position: "relative" as const,
      cursor: "pointer",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      margin: 0,
      fontSize: "20px",
      color: forum.wasOpened ? "#333" : "#000",
      fontWeight: forum.wasOpened ? "normal" : "bold",
    },
    description: {
      margin: "4px 0",
      fontStyle: "italic",
    },
    menuWrapper: {
      position: "relative" as const,
    },
    menuButton: {
      background: "none",
      border: "none",
      fontSize: "20px",
      cursor: "pointer",
    },
    dropdown: {
      position: "absolute" as const,
      top: "100%",
      left: 0,
      backgroundColor: "#fff",
      border: "1px solid #ccc",
      borderRadius: "4px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
      zIndex: 10,
    },
    dropdownItemBase: {
      padding: "8px 12px",
      display: "block",
      width: "81%",
      background: "none",
      border: "none",
      textAlign: "right" as const,
      cursor: "pointer",
      whiteSpace: "nowrap" as const,
      transition: "background-color 0.2s ease",
    },
    popupOverlay: {
      position: "fixed" as const,
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 999,
    },
    popupContent: {
      backgroundColor: "#fff",
      padding: "2rem",
      borderRadius: "12px",
      width: "400px",
      direction: "rtl" as const,
    },
    closeButton: {
      marginTop: "1rem",
      background: "#f44336",
      color: "#fff",
      border: "none",
      padding: "0.5rem 1rem",
      borderRadius: "6px",
      cursor: "pointer",
    },
  };

  return (
    <div
      style={styles.card}
      onClick={onClick}
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
    >
      <div style={styles.header}>
        <h3 style={styles.title}>{shortenText(forum.title)}</h3>
        <div style={styles.menuWrapper}>
          {isCardHovered && (
            <button
              style={styles.menuButton}
              onClick={(e) => {
                e.stopPropagation();
                onDropdownToggle();
              }}
            >
              ⋮
            </button>
          )}
          {isDropdownOpen && (
            <div style={styles.dropdown}>
              <button
                style={{
                  ...styles.dropdownItemBase,
                  backgroundColor: isHovered1 ? "#f0f0f0" : "#ffffff",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDropdownToggle();
                  onEditClick();
                }}
                onMouseEnter={() => setIsHovered1(true)}
                onMouseLeave={() => setIsHovered1(false)}
              >
                ✏️ עדכן
              </button>
              <button
                style={{
                  ...styles.dropdownItemBase,
                  backgroundColor: isHovered2 ? "#f0f0f0" : "#ffffff",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDropdownToggle();
                  setShowPopup(true);
                }}
                onMouseEnter={() => setIsHovered2(true)}
                onMouseLeave={() => setIsHovered2(false)}
              >
                📄 פרטי הפורום
              </button>
              <button
                style={{
                  ...styles.dropdownItemBase,
                  backgroundColor: isHovered ? "#f0f0f0" : "#ffffff",
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDropdownToggle();
                  onDeleteClick();
                  debugger
                }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                🗑️ מחק
              </button>
            </div>
          )}
        </div>
      </div>

      {showPopup && (
        <div style={styles.popupOverlay} onClick={() => setShowPopup(false)}>
          <div style={styles.popupContent} onClick={(e) => e.stopPropagation()}>
            <h2>{forum.title}</h2>
            <p><strong>תיאור:</strong> {forum.description}</p>
            <p><strong>נוצר עה:</strong> {getCreatererName(forum.created_by_user_id)}</p>
            <p><strong>נוצר בתאריך:</strong> {new Date(forum.created_at).toLocaleString()}</p>
            <p><strong>עודכן לאחרונה:</strong> {new Date(forum.updated_at).toLocaleString()}</p>
            <button style={styles.closeButton} onClick={() => setShowPopup(false)}>סגור</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ForumCard;
