import { useGetAllForumMessagesByForumIdQuery } from "./forumMessageApi";
import MessageInput from "../forum/components/messageInput";
import { useGetUsersQuery } from "features/users/usersApi";
import { useRef, useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import he from "date-fns/locale/he";
import { User } from '../users/usersTypes';

interface ForumMessagesProps {
  forum: {
    id: string;
    title: string;
    description: string;
  };
}

export default function ForumMessages({ forum }: ForumMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
const { data, isLoading: isUsersLoading } = useGetUsersQuery({});
const users = data?.users || [];
  const { data: messages = [], isLoading: isMessagesLoading, error, refetch } = useGetAllForumMessagesByForumIdQuery(forum.id);

  const getSenderName = (id: string): string => {
    const user = users.find((u: User) => u.id === id);
    return user ? `${user.firstName} ${user.lastName}` : "משתמש לא ידוע";
  };

  // רענון תצוגת הזמן כל דקה
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(interval);
  }, []);

  if (isUsersLoading || isMessagesLoading) return <p>טוען הודעות...</p>;
  if (error) return <p>שגיאה בטעינת ההודעות</p>;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "87vh" }}>
      <div style={{
        padding: "1rem", backgroundColor: "#f5f5f5", height: "50px",
        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column"
      }}>
        <h2 style={{ margin: 0 }}>{forum.title}</h2>
        <p style={{ margin: 0 }}>{forum.description}</p>
      </div>
      <div style={{ flexGrow: 1, marginBottom: "1rem", overflowY: "auto" }}>
        {messages.length === 0 ? (
          <p>אין הודעות בפורום זה עדיין.</p>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} style={{
              marginBottom: "1rem", whiteSpace: 'normal',
              wordBreak: 'break-word', overflowWrap: 'break-word', textAlign: "right"
            }}>
              <p>
                <strong>{getSenderName(msg.sender_id) || "מישהו"}</strong>{" "}
                {formatDistanceToNow(new Date(msg.sent_at), {
                  addSuffix: true,
                  locale: he,
                })}
              </p>
              <div
                dangerouslySetInnerHTML={{ __html: msg.content }}
                style={{
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  overflowWrap: "break-word",
                  textAlign: "right",
                  direction: "rtl",
                  fontFamily: "Arial",
                  fontSize: "1rem",
                }}
              />
              <hr />
            </div>
          ))
        )}
      </div>
      <div style={{ borderTop: "1px solid #ccc", paddingTop: "1rem" }}>
        <MessageInput forumId={forum.id} onMessageSent={refetch} />
      </div>

    </div>
  );
}
