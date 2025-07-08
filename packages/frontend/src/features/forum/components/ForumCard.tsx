import React, { useState, useEffect, useRef } from "react";
import { Forum, ForumView } from "../forumTypes";
import '../style.css';

interface ForumCardProps {
  forum: Forum;
  forumView?: ForumView;
  hasUnread: boolean;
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
  hasUnread,
  onEditClick,
  onClick,
  onDeleteClick,
  isDropdownOpen,
  onDropdownToggle,
  getCreatererName,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isHovered1, setIsHovered1] = useState(false);
  const [isHovered2, setIsHovered2] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        if (isDropdownOpen) onDropdownToggle();
      }
      if (popupRef.current && !popupRef.current.contains(target)) {
        if (showPopup) setShowPopup(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen, showPopup, onDropdownToggle]); // הוספת onDropdownToggle לתלויות

  // styles כרגיל...

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{
        width: "100%", borderRadius: "12px", padding: "16px", margin: "12px 0",
        backgroundColor: "#f9f9f9", direction: "rtl", fontFamily: "sans-serif",
        position: "relative", cursor: "pointer", boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
      }} onClick={onClick}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <h3 style={{
            margin: 0, fontSize: "20px", color: hasUnread ? "#000" : "#333",
            fontWeight: hasUnread ? "bold" : "normal"
          }}>
            {shortenText(forum.title)}
          </h3>
          <div style={{ position: "relative" }}>
            <button
              style={{ background: "none", border: "none", fontSize: "20px", cursor: "pointer" }}
              onClick={(e) => { e.stopPropagation(); onDropdownToggle(); }}
            >
              ⋮
            </button>
            {isDropdownOpen && (
              <div ref={dropdownRef} style={{
                position: "absolute", top: "100%", left: 0, backgroundColor: "#fff",
                border: "1px solid #ccc", borderRadius: "4px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)", zIndex: 10
              }}>
                <button style={{
                  display: "block", width: "65%", background: "none",
                  border: "none", textAlign: "right", cursor: "pointer",
                  whiteSpace: "nowrap", transition: "background-color 0.2s ease",
                  backgroundColor: isHovered1 ? "#f0f0f0" : "#ffffff",
                }}
                  onClick={(e) => { e.stopPropagation(); onDropdownToggle(); onEditClick(); }}
                  onMouseEnter={() => setIsHovered1(true)}
                  onMouseLeave={() => setIsHovered1(false)}
                >עדכן</button>
                <button style={{
                  display: "block", width: "65%", background: "none",
                  border: "none", textAlign: "right", cursor: "pointer",
                  whiteSpace: "nowrap", transition: "background-color 0.2s ease",
                  backgroundColor: isHovered2 ? "#f0f0f0" : "#ffffff",
                }}
                  onClick={(e) => { e.stopPropagation(); onDropdownToggle(); setShowPopup(true); }}
                  onMouseEnter={() => setIsHovered2(true)}
                  onMouseLeave={() => setIsHovered2(false)}
                >פרטי הפורום</button>
                <button style={{
                  display: "block", width: "65%", background: "none",
                  border: "none", textAlign: "right", cursor: "pointer",
                  whiteSpace: "nowrap", transition: "background-color 0.2s ease",
                  backgroundColor: isHovered ? "#f0f0f0" : "#ffffff",
                }}
                  onClick={(e) => { e.stopPropagation(); onDropdownToggle(); onDeleteClick(); }}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >מחק</button>
              </div>
            )}
          </div>
        </div>

        {showPopup && (
          <div style={{
            position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.5)", display: "flex",
            justifyContent: "center", alignItems: "center", zIndex: 999
          }}>
            <div ref={popupRef} style={{
              justifyContent: "center", alignItems: "center",
              backgroundColor: "#fff", padding: "2rem",
              borderRadius: "12px", width: "400px", direction: "rtl"
            }}>
              <h2 style={{ textAlign: "center" }}>{forum.title}</h2>
              <p><strong>תיאור:</strong> {forum.description}</p>
              <p><strong>נוצר ע״י:</strong> {getCreatererName(forum.created_by_user_id)}</p>
              <p><strong>נוצר בתאריך:</strong> {new Date(forum.created_at).toLocaleString()}</p>
              <p><strong>עודכן לאחרונה:</strong> {new Date(forum.updated_at).toLocaleString()}</p>
              <button style={{
                marginTop: "1rem", background: "#442063", color: "#fff",
                border: "none", padding: "0.5rem 1rem",
                borderRadius: "6px", cursor: "pointer"
              }} onClick={() => setShowPopup(false)}>סגור</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForumCard;
