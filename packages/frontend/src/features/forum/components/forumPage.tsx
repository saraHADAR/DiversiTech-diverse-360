import { useState } from "react";
import DisplayAllForums from "../components/DisplayAllForums";
import { Forum } from "../forumTypes";
import MessageInput from "../components/messageInput";
import AddForum from "../components/AddForum";

export default function ForumPage() {
  const [selectedForum, setSelectedForum] = useState<Forum | null>(null);
  const [showForm, setShowForm] = useState(false);

  // כאן תחליפי לדרך אמיתית להשגת מזהה מחזור הלימודים של המשתמש
  const userAcademicCycleId = "12345";

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        overflow: "hidden",
        direction: "rtl",
      }}
    >
      {/* ימין - 1/3 רשימת פורומים */}
      <div
        style={{
          flex: 1,
          padding: "1rem",
          borderLeft: "1px solid #ccc",
          backgroundColor: "#fff",
          position: "relative",
          overflowY: "auto",
        }}
      >
        <DisplayAllForums
          onSelectForum={setSelectedForum}
          userAcademicCycleId={userAcademicCycleId}
        />

        <button
          onClick={() => setShowForm(true)}
          style={{
            position: "fixed",
            bottom: "5rem",
            right: "1.5rem",
            zIndex: 1001,
            padding: "0.75rem 1.25rem",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "999px",
            fontSize: "1rem",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          }}
        >
          צור פורום חדש
        </button>
      </div>

      {/* שמאל - 2/3 תוכן פורום */}
      <div
        style={{
          flex: 2,
          display: "flex",
          flexDirection: "column",
          padding: "1rem",
          backgroundColor: "#f9f9f9",
          overflow: "hidden",
        }}
      >
        {selectedForum ? (
          <>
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

            <div style={{ paddingTop: "1rem", borderTop: "1px solid #ccc" }}>
              <MessageInput forumId={selectedForum.id} />
            </div>
          </>
        ) : (
          <p>בחרי פורום מהצד הימני כדי לצפות בהודעות</p>
        )}
      </div>

      {/* חלון יצירת פורום - פופאפ */}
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
          onClick={() => setShowForm(false)}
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

            <AddForum />
          </div>
        </div>
      )}
    </div>
  );
}
