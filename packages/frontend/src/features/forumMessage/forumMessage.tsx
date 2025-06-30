import { useGetAllForumMessagesByForumIdQuery } from "./forumMessageApi";
import MessageInput from "../forum/components/messageInput";
import { useGetAllUsersQuery } from "../users/usersApi";
import { useRef, useEffect } from "react";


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



  if (isLoading) return <p>טוען הודעות...</p>;
  if (error) return <p>שגיאה בטעינת ההודעות</p>;

  return (
    <div style={{ display: "flex", flexDirection: "column", height:"87vh" }}>
        <div style={{ padding: "1rem", backgroundColor: "#f5f5f5", height:"50px",display: "flex",alignItems: "center",justifyContent: "center"
          ,flexDirection:"column",
         }}>
          <h2 style={{margin:0}}>{forum.title}</h2>
          <p style={{margin:0}}>{forum.description}</p>
        </div>
        <div style={{ flexGrow: 1, marginBottom: "1rem" ,overflowY:"auto"}}>
            {messages.length === 0 ? (
            <p>אין הודעות בפורום זה עדיין.</p>
            ) : (
            messages.map((msg) => (
            <div key={msg.id} style={{ marginBottom: "1rem" ,whiteSpace: 'normal',wordBreak: 'break-word',  overflowWrap: 'break-word',textAlign:"right" }}>
              <p>
                <strong>{getSenderName(msg.sender_id )|| "מישהו"}</strong>{" "}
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
