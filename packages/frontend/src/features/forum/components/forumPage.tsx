import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import DisplayAllForums from "../components/DisplayAllForums";
import { Forum } from "../forumTypes";
import AddForum from "../components/AddForum";
import { useGetAllForumMessagesByForumIdQuery } from "../../forumMessage/forumMessageApi"
import {
  useMarkForumViewedMutation,
  useGetViewedForumIdsByUserQuery,
} from "../fourmApi";
import { RootState } from "../../../app/store";
import ForumMessages from "features/forumMessage/forumMessage";
import ForumSocket from "../forumSocket";

export default function ForumPage() {

  const [selectedForum, setSelectedForum] = useState<Forum | null>(null);
  const [showForm, setShowForm] = useState(false);
  const { data: messages = [], isLoading: isLoadingMessages, error: messagesError } =
    useGetAllForumMessagesByForumIdQuery(selectedForum?.id ?? "", {
      skip: !selectedForum?.id,
    });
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
    <div style={{
      display: "flex", margin: 0, padding: 0,
      flexDirection: "column", gap: 0
    }}>
      <ForumSocket />
      <div
        style={{
          height: "100%",
          gap: 0,
          color: "#DE1380",
          background: "black",
          boxShadow: "none",
        }}
      >
        <h2> מרחב התמיכה הקהילתי – פורומים מקצועיים</h2>
      </div>
      <div
        style={{
          width: "100%",
          display: "flex",
          minHeight: "80vh",
          overflow: "hidden",
          direction: "rtl",
          boxShadow: "none",
          background: "#fff",
          border: "2.5px solid #18181b",
        }}
      >
        {/* ימין - פורומים */}
        <div
          style={{
            flex: 1,
            padding: "1rem",
            borderLeft: "1px solid #eee",
            backgroundColor: "#fafbfc",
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
            backgroundColor: "#fff",
            color: "#222",
            overflow: "hidden",
          }}
        >

          {selectedForum ? (
            <ForumMessages forum={selectedForum} />
          ) : (
            <p>בחרי פורום מהצד הימני כדי לצפות בהודעות</p>
          )}

        </div >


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
    </div>
  );
}
