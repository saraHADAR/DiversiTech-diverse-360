import { useGetAllForumMessagesByForumIdQuery } from "./forumMessageApi";
import MessageInput from "../forum/components/messageInput";
import { useGetAllUsersQuery } from "../users/usersApi";
import { useRef, useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import he from "date-fns/locale/he";
import socket from "../../app/socket"
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";

interface ForumMessagesProps {
  forum: {
    id: string;
    title: string;
    description: string;
  };
}

export default function ForumMessages({ forum }: ForumMessagesProps) {
  useEffect(() => {
  if (forum?.id) {
    socket.emit("joinForum", forum.id);
    console.log("📥 הצטרפת לחדר פורום", forum.id);

    return () => {
      socket.emit("leaveForum", forum.id);
      console.log("📤 עזבת את חדר פורום", forum.id);
    };
  }
}, [forum?.id]);

  const currentUser = useSelector((state: RootState) => state.auth.user);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { data: users = [] } = useGetAllUsersQuery();

  const getSenderName = (id: string): string => {
    const user = users.find((u) => u.id === id);
    return user ? `${user.firstName} ${user.lastName}` : "משתמש לא ידוע";
  };

  const {
    data: messages = [],
    isLoading,
    error,
    refetch,
  } = useGetAllForumMessagesByForumIdQuery(forum.id);

  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (isLoading) return <p>טוען הודעות...</p>;
  if (error) return <p>שגיאה בטעינת ההודעות</p>;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "92vh" }}>
      <div
        style={{
          padding: "1rem",
          height: "70px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          borderBottom: "1px solid #cccccc",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ margin: 0 }}>{forum.title}</h2>
        <p style={{ margin: 0 }}>{forum.description}</p>
      </div>

      <div
        style={{
          width: "98%",
          flexGrow: 1,
          marginBottom: "1rem",
          overflowY: "scroll",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {[...messages]
          .sort((a, b) => new Date(a.sent_at).getTime() - new Date(b.sent_at).getTime())
          .map((msg, index, arr) => {
            const isOwnMessage = msg.sender_id === currentUser?.id;
            const senderName = getSenderName(msg.sender_id);
            const firstLetter = senderName.trim().charAt(0);

            const previousMsg = index > 0 ? arr[index - 1] : null;
            const isSameSender = previousMsg?.sender_id === msg.sender_id;

            const timeDiff = previousMsg
              ? Math.abs(new Date(msg.sent_at).getTime() - new Date(previousMsg.sent_at).getTime())
              : Infinity;

            const groupWithPrevious = isSameSender && timeDiff < 60000; // פחות מדקה

            // תמיד נשים רווח קטן בין הודעות
            // אבל נוסיף רווח גדול רק אם יש מעבר קבוצה
            const marginTop = !groupWithPrevious ? "1rem" : "0.25rem";

            return (
              <div
                key={msg.id}
                style={{
                  display: "flex",
                  flexDirection: isOwnMessage ? "row-reverse" : "row",
                  alignSelf: isOwnMessage ? "flex-start" : "flex-end",
                  marginTop, // <--- כאן הקסם
                  width: "100%",
                  direction: "rtl",
                  gap: "10px",
                }}
              >
                {!isOwnMessage && !groupWithPrevious && (
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      backgroundColor: "#007bff",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      fontSize: "1rem",
                      flexShrink: 0,
                    }}
                  >
                    {firstLetter}
                  </div>
                )}

                <div style={{ maxWidth: "75%" }}>
                  {!groupWithPrevious && (
                    <div
                      style={{
                        fontSize: "0.75rem",
                        color: "#666",
                        marginBottom: "0.2rem",
                        display: "flex",
                        justifyContent: "flex-start",
                        gap: "5px",
                      }}
                    >
                      {!isOwnMessage && <strong>{senderName}</strong>}
                      <span>
                        {formatDistanceToNow(new Date(msg.sent_at), {
                          addSuffix: true,
                          locale: he,
                        })}
                      </span>
                    </div>
                  )}

                  <div
                    style={{
                      backgroundColor: isOwnMessage ? "#e0f7fa" : "#ffffff",
                      color: "#000",
                      borderRadius: isOwnMessage
                        ? "18px 18px 0px 18px"
                        : "18px 18px 18px 0px",
                      padding: "0.75rem 1rem",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                      overflowWrap: "break-word",
                      fontFamily: "Arial, sans-serif",
                      fontSize: "1rem",
                      textAlign: "right",
                    }}
                    dangerouslySetInnerHTML={{ __html: msg.content }}
                  />
                </div>
              </div>
            );
          })}

        <div ref={messagesEndRef} />
      </div>

      <div style={{ paddingTop: "1rem" }}>
        <MessageInput forumId={forum.id} onMessageSent={refetch} />
      </div>
    </div>
  );
}
