import { useState } from "react";
import DisplayAllForums from "./components/DisplayAllForums";
import { Forum } from "./forumTypes";

export default function CreateForumPage() {
  const [selectedForum, setSelectedForum] = useState<Forum | null>(null);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* שמאל - 2/3 הודעות של פורום שנבחר */}
      <div style={{ flex: 2, padding: "1rem", backgroundColor: "#f9f9f9" }}>
        {selectedForum ? (
          <div>
            <h2>{selectedForum.title}</h2>
            <p style={{ color: "#666" }}>{selectedForum.description}</p>

            <div style={{ marginTop: "2rem" }}>
              {selectedForum.messages?.length === 0 ? (
                <p>אין הודעות עדיין בפורום זה</p>
              ) : (
             selectedForum.messages?.map((msg) => (
                  <div key={msg.id} style={{ marginBottom: "1rem", borderBottom: "1px solid #ccc", paddingBottom: "0.5rem" }}>
                    <p>
                      <strong>{msg.sender.name}</strong> - {new Date(msg.createdAt).toLocaleString()}
                    </p>
                    <p>{msg.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <p>בחרי פורום מהצד הימני כדי לצפות בהודעות</p>
        )}
      </div>

      {/* ימין - 1/3 רשימת פורומים */}
      <div style={{ flex: 1, padding: "1rem", borderRight: "1px solid #ccc", backgroundColor: "#fff" }}>
        <h2>רשימת פורומים</h2>
        <DisplayAllForums onSelectForum={setSelectedForum} />
      </div>
    </div>
  );
}
