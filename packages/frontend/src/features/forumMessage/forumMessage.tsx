import { useGetAllForumMessagesByForumIdQuery } from "./forumMessageApi";
import MessageInput from "../forum/components/messageInput";
import { useGetAllUsersQuery } from "../users/usersApi";
import { useRef, useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import he from "date-fns/locale/he";

interface ForumMessagesProps {
  forum: {
    id: string;
    title: string;
    description: string;
  };
}

export default function ForumMessages({ forum }: ForumMessagesProps) {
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

  // רענון תצוגת הזמן כל דקה
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading) return <p>טוען הודעות...</p>;
  if (error) return <p>שגיאה בטעינת ההודעות</p>;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "92vh" }}>
      <div style={{
        padding: "1rem", height: "70px", display: "flex", alignItems: "center", justifyContent: "center"
        , flexDirection: "column", borderBottom: "1px solid #cccccc", boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
      }}>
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
          alignItems: "flex-end"
        }}
        ref={messagesEndRef}
      >
        {[...messages]
          .sort((a, b) => new Date(a.sent_at).getTime() - new Date(b.sent_at).getTime())
          .map((msg) => {
            const senderName = getSenderName(msg.sender_id);
            const firstLetter = senderName.trim().charAt(0);

            return (

              <div
                key={msg.id}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "flex-start",
                  alignSelf: "flex-end",
                  marginBottom: "1rem",
                  width: "100%",
                  direction: "rtl",
                  gap: "20px"
                }}
              >
                {/* עיגול פרופיל */}
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: "#886688",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "1rem",
                    marginInlineStart: "0.5rem",
                    flexShrink: 0,

                  }}
                >
                  {firstLetter}
                </div>

                {/* תוכן ההודעה */}
                <div style={{ maxWidth: "75%" }}>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "#444",
                      marginBottom: "0.25rem",
                      textAlign: "right",
                    }}
                  >
                    <strong>{senderName}</strong> ·{" "}
                    {formatDistanceToNow(new Date(msg.sent_at), {
                      addSuffix: true,
                      locale: he,
                    })}
                  </div>

                  <div
                    style={{
                      backgroundColor: "#fff",
                      color: "#000",
                      borderRadius: "1rem",
                      padding: "0.75rem 1rem",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                      overflowWrap: "break-word",
                      fontFamily: "Arial",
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
