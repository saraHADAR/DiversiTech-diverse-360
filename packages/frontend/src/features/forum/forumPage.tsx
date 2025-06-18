// CreateForumPage.tsx
import { useState } from "react";
import DisplayAllForums from "./components/DisplayAllForums";

import { Forum } from "./forumTypes";
import MessageInput from "./components/messageInput";
import AddForum from "./components/AddForum";


export default function CreateForumPage() {
  const [selectedForum, setSelectedForum] = useState<Forum | null>(null);
   const [showForm, setShowForm] = useState(false);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* שמאל - 2/3 הודעות של פורום שנבחר */}
      <div
        style={{
          flex: 2,
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: "1rem",
          backgroundColor: "#f9f9f9",
        }}
      >
        {selectedForum ? (
          <>
            {/* אזור ההודעות עם גלילה */}
            <div style={{ flexGrow: 1, overflowY: "auto" }}>
              <h2>{selectedForum.title}</h2>
              <p style={{ color: "#666" }}>{selectedForum.description}</p>

              <div style={{ marginTop: "2rem" }}>
                {selectedForum.messages?.length === 0 ? (
                  <p>אין הודעות עדיין בפורום זה</p>
                ) : (
                selectedForum.messages?.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        marginBottom: "1rem",
                        borderBottom: "1px solid #ccc",
                        paddingBottom: "0.5rem",
                      }}
                    >
                      <p>
                        <strong>{msg.sender.name}</strong> –{" "}
                        {new Date(msg.createdAt).toLocaleString()}
                      </p>
                      <p>{msg.content}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* אזור כתיבת הודעה בתחתית */}
            <div style={{ paddingTop: "1rem", borderTop: "1px solid #ccc" }}>
              <MessageInput forumId={selectedForum.id} />
            </div>
          </>
        ) : (
          <p>בחרי פורום מהצד הימני כדי לצפות בהודעות</p>
        )}
      </div>

      {/* ימין - 1/3 רשימת פורומים */}
      <div
        style={{
          flex: 1,
          padding: "1rem",
          borderRight: "1px solid #ccc",
          backgroundColor: "#fff",
        }}
      >
        <h2>רשימת פורומים</h2>
        <DisplayAllForums onSelectForum={setSelectedForum} />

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
