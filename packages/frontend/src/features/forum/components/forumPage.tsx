import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import DisplayAllForums from "../components/DisplayAllForums";
import { Forum } from "../forumTypes";
import MessageInput from "../components/messageInput";
import AddForum from "../components/AddForum";
import {
  useMarkForumViewedMutation,
  useGetViewedForumIdsByUserQuery,
} from "../fourmApi";
import { RootState } from "../../../app/store";
// import JoinVideoButton from "./StartVideoCallButton";
// import StartVideoCallButton from "./StartVideoCallButton";

export default function ForumPage() {

  const [selectedForum, setSelectedForum] = useState<Forum | null>(null);
  const [showForm, setShowForm] = useState(false);

  const userId = useSelector((state: RootState) => state.auth.user?.id);
  const { refetch: refetchViewedForums } = useGetViewedForumIdsByUserQuery(
    userId ?? "",
    { skip: !userId }
  );
  const [markViewed] = useMarkForumViewedMutation();

  useEffect(() => {
    const handleCloseForm = () => setShowForm(false);
    window.addEventListener("forumCreated", handleCloseForm);
    return () => {
      window.removeEventListener("forumCreated", handleCloseForm);
    };
  }, []);

  const userAcademicCycleId = "12345"; // TODO: לקבל מהיוזר

  const handleSelectForum = async (forum: Forum) => {
    setSelectedForum(forum);

    if (userId && forum.id) {
      try {
        await markViewed({ forum_id: forum.id, user_id: userId }).unwrap();
        await refetchViewedForums();
      } catch (error: any) {
        console.error("שגיאה בסימון פורום כנצפה:", error.message);
      }
    }
  };

  return (
    <>
      <h2
        style={{
          color: "#DE1380",
          boxShadow: "0 4px 12px rgba(221, 77, 158, 0.1)",
        }}
      >
        מרחב התמיכה הקהילתי – פורומים מקצועיים
      </h2>

      <div
        style={{
          width: "100%",
          display: "flex",
          minHeight: "100vh",
          overflow: "hidden",
          direction: "rtl",
          boxShadow: "0 4px 12px rgba(221, 77, 158, 0.1)",
        }}
      >
        {/* ימין - פורומים */}
        <div
          style={{
            flex: 1,
            padding: "1rem",
            borderLeft: "1px solid #ccc",
            backgroundColor: "#fff",
            position: "relative",
          }}
        >
          <div style={{ marginBottom: "1rem" }}>
            <button
              onClick={() => setShowForm(true)}
              style={{
                width: "90%",
                padding: "0.75rem 1.25rem",
                backgroundColor: "#DE1380",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                fontSize: "1rem",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              צור פורום חדש
            </button>
          </div>

          <DisplayAllForums
            onSelectForum={handleSelectForum}
            userAcademicCycleId={userAcademicCycleId}
          />
        </div>

        {/* שמאל - תוכן הפורום */}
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

              {/* <div style={{ paddingTop: "1rem", borderTop: "1px solid #ccc" }}> */}
              {/* כפתור שיחת וידאו מעל שורת ההקלדה */}
              {/* <div style={{ marginBottom: "0.5rem", textAlign: "left" }}>
                  <JoinVideoButton forumId={selectedForum.id} /> */}
              {/* </div>
                <MessageInput forumId={selectedForum.id} />
              </div> */}
              {/* {selectedForum && (
                <>
                  <h2>{selectedForum.title}</h2>
                  <p>{selectedForum.description}</p>

                  <StartVideoCallButton forumId={selectedForum.id} />
                </>
              )} */}

            </>
          ) : (
            <p>בחרי פורום מהצד הימני כדי לצפות בהודעות</p>
          )}
        </div>

        {/* פופאפ יצירת פורום */}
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
    </>
  );
}
