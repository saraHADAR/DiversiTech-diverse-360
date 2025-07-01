import React, { useState, useEffect } from "react";
import { useGetAllForumMessagesByForumIdQuery } from "../../forumMessage/forumMessageApi";
import { formatDistanceToNow } from "date-fns";
import he from "date-fns/locale/he";
import { ForumMessage } from "../../forumMessage/forumMessageTypes";

// טיפוס של פרופס
interface ForumMessagesProps {
  forumId: string;
}


const MessagesTimer: React.FC<ForumMessagesProps> = ({ forumId }) => {
  // RTK Query מחזיר data, error, isLoading
  console.log("forumId ",forumId);

  const {
    data: messages,
    error,
    isLoading,
  } = useGetAllForumMessagesByForumIdQuery(forumId);

  // state שמטריגר רינדור מחדש כל דקה
  const [now, setNow] = useState<number>(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading) return <p>טוען הודעות...</p>;
  if (error) return (
    <>{
      console.log(error)}
  <p>שגיאה בטעינת ההודעות</p>
  </>);
  if (!messages || messages.length === 0) return <p>אין הודעות בפורום זה</p>;

  return (
    <div>
      {messages.map((msg: ForumMessage) => (
        <div
          key={msg.id}
          style={{ marginBottom: 20, padding: 10, border: "1px solid #ccc" }}
        >
          <div style={{ fontSize: "0.8rem", color: "#666" }}>
            לפני{" "}
            {formatDistanceToNow((new Date(msg.sent_at), new Date(now)), {
              addSuffix: true,
              locale: he,
            })}
          </div>
          <div>{msg.content}</div>
        </div>
      ))}
    </div>
  );
};

export default MessagesTimer;
