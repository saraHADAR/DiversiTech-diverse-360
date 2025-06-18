import React, { useState } from "react";
import { useGetAllForumsQuery } from "../fourmApi";
import ForumCard from "../components/ForumCard";
import EditForum from "../components/EditForum";
import { Forum } from "../forumTypes";

interface DisplayAllForumsProps {
  onSelectForum: (forum: Forum) => void;
}

const DisplayAllForums: React.FC<DisplayAllForumsProps> = ({ onSelectForum }) => {

  const { data: forums, isLoading, error } = useGetAllForumsQuery();
  const [editingForumId, setEditingForumId] = useState<string | null>(null);

  if (isLoading) return <p>טוען פורומים...</p>;
  if (error) return <p>שגיאה בטעינת פורומים</p>;

  const handleEditClick = (forumId: string) => {
    setEditingForumId(forumId);
  };

  const handleEditCancel = () => {
    setEditingForumId(null);
  };

  // return (
  //   <div>
  //     <h2>כל הפורומים:</h2>
  //     {forums?.map((forum: Forum) => (
  //       <div key={forum.id} style={{ marginBottom: "20px" }}>
  //         <ForumCard forum={forum} onEditClick={() => handleEditClick(forum.id)} />
  //         {editingForumId === forum.id && (
  //           <EditForum forum={forum} onCancel={handleEditCancel} onSave={handleEditCancel} />
  //         )}
  //       </div>
  //     ))}
  //   </div>


  // );
  return (
  <div>
    <h2>כל הפורומים:</h2>
    <div
      style={{
        maxHeight: "500px", // את יכולה לשנות לפי הצורך
        overflowY: "auto",
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px",
        backgroundColor: "#f0f0f0",
      }}
    >
      {forums?.map((forum: Forum) => (
        <div key={forum.id} style={{ marginBottom: "20px" }}>
        <ForumCard
  forum={forum}
  onEditClick={() => handleEditClick(forum.id)}
  onClick={() => onSelectForum(forum)}
/>

          {editingForumId === forum.id && (
            <EditForum forum={forum} onCancel={handleEditCancel} onSave={handleEditCancel} />
          )}
        </div>
      ))}
    </div>
  </div>
);

};

export default DisplayAllForums;

