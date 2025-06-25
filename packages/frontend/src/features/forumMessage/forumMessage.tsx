import { useGetAllForumMessagesByForumIdQuery } from "./forumMessageApi";
import MessageInput from "../forum/components/messageInput";

interface ForumMessagesProps {
  forum: {
    id: string;
    title: string;
    description: string;
  };
}

export default function ForumMessages({ forum }: ForumMessagesProps) {
  const {
    data: messages = [],
    isLoading,
    error,
    refetch,
  } = useGetAllForumMessagesByForumIdQuery(forum.id);

  if (isLoading) return <p>טוען הודעות...</p>;
  if (error) return <p>שגיאה בטעינת ההודעות</p>;

  return (
    <div style={{ display: "flex", flexDirection: "column", maxHeight:"105vh" }}>
      <div style={{ flexGrow: 1, marginBottom: "1rem" ,overflowY:"auto"}}>
        <h2>{forum.title}</h2>
        <p>{forum.description}</p>
        <hr />
        {messages.length === 0 ? (
          <p>אין הודעות בפורום זה עדיין.</p>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} style={{ marginBottom: "1rem" ,whiteSpace: 'normal',wordBreak: 'break-word',  overflowWrap: 'break-word',textAlign:"right" }}>
              <p>
                <strong>{msg.sender_id || "מישהו"}</strong> –{" "}
              </p>
              <p>{msg.content}</p>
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
