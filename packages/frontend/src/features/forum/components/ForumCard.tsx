import React, { useState } from "react";
import { Forum } from "../forumTypes";

interface ForumCardProps {
  forum: Forum;
  onEditClick: () => void;
  onClick?: () => void;
}
const shortenText = (text: string) => {
  return text.length > 16 ? text.slice(0, 16) + "..." : text;
};

const ForumCard: React.FC<ForumCardProps> = ({ forum, onEditClick ,onClick}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
        const [isHovered1, setIsHovered1] = useState(false);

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
      cursor: "pointer"
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      margin: 0,
      fontSize: "20px",
      color: "#333",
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
    dropdownItem: {
      padding: "8px 12px",
      display: "block",
      width: "68%",
      background: "none",
      border: "none",
      textAlign: "right" as const,
      cursor: "pointer",
      whiteSpace: "nowrap" as const,
      backgroundColor: isHovered ? "#f0f0f0" : "#ffffff",
      transition: "background-color 0.2s ease",
    },
        dropdownItem1: {
      padding: "8px 12px",
      display: "block",
      width: "68%",
      background: "none",
      border: "none",
      textAlign: "right" as const,
      cursor: "pointer",
      whiteSpace: "nowrap" as const,
      backgroundColor: isHovered1 ? "#f0f0f0" : "#ffffff",
      transition: "background-color 0.2s ease",
    },
  };

  return (
    <div style={styles.card} onClick={onClick}>
      <div style={styles.header}>
        <h3 style={styles.title}>{shortenText(forum.title)}</h3>
        <div style={styles.menuWrapper}>
          <button
            style={styles.menuButton}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            ⋮
          </button>
          {isDropdownOpen && (
            <div style={styles.dropdown}>
              <button
                style={styles.dropdownItem1}
                onClick={() => {
                  setIsDropdownOpen(false);
                  onEditClick();
                }}
                               onMouseEnter={() => setIsHovered1(true)}
      onMouseLeave={() => setIsHovered1(false)}
              >
                ✏️ עדכן
              </button>
              <button style={styles.dropdownItem} 
                    onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
              >🗑️ מחק</button>
            </div>
          )}
        </div>
      </div>
      <p style={styles.description}>{forum.description}</p>
      <p>נוצר ע״י: {forum.created_by_user_id}</p>
      <p>נוצר בתאריך: {new Date(forum.created_at).toLocaleString()}</p>
      <p>עודכן בתאריך: {new Date(forum.updated_at).toLocaleString()}</p>
    </div>
  );
};

export default ForumCard;
