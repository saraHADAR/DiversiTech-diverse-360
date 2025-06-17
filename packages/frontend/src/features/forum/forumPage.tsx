import { useState } from "react";
import AddForum from "./components/AddForum";
import DisplayAllForums from "./components/DisplayAllForums";
import MessageInput from "./components/messageInput";


export default function CreateForumPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ display: "flex" }}>
      {/* צד שמאל – אזור הצ'אט */}
     <div
  style={{
    flex: 2,
    backgroundColor: "#f9f9f9",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  }}
>
        {/* כאן יופיעו ההודעות */}
         <div style={{ flex: 1 }}>
          <p>תוכן שיחות כאן...</p>
        </div>
               
        {/* תיבת כתיבת הודעה בתחתית האזור */}
        <MessageInput forumId={"id"} />
        
</div>
      

      {/* צד ימין – פורומים */}
      <div
        style={{
          flex: 1,
          padding: "1rem",
          borderRight: "1px solid #ccc",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          backgroundColor: "#fff",
        }}
      >
        <DisplayAllForums />

        <button
          onClick={() => setShowForm((prev) => !prev)}
          style={{
            padding: "0.5rem",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {showForm ? "סגור טופס יצירה" : "צור פורום חדש"}
        </button>

{showForm && (
  <div
    style={{
      position: "fixed",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000,
    }}
    onClick={() => setShowForm(false)} // סגירה בלחיצה על הרקע
  >
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        position: "relative",
        backgroundColor: "#ffffff",
        padding: "2rem",
        borderRadius: "12px",
        width: "90%",
        maxWidth: "500px",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.2)",
        animation: "fadeIn 0.3s ease",
      }}
    >
      {/* כפתור סגירה בפינה */}
      <button
        onClick={() => setShowForm(false)}
        style={{
          position: "absolute",
          top: "1rem",
          left: "1rem",
          background: "transparent",
          border: "none",
          fontSize: "1.2rem",
          cursor: "pointer",
          color: "#666",
        }}
        aria-label="סגור"
      >
        ✕
      </button>

      {/* תוכן הטופס */}
      <AddForum />
    </div>
  </div>
)}


      </div>
    </div>
  );
}