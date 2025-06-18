import React, { useState } from "react";
import { useGetAllForumsQuery } from "../fourmApi";
import ForumCard from "../components/ForumCard";
import EditForum from "../components/EditForum";
import Modal from "../components/Modal";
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


  const forumToEdit = forums?.find(forum => forum.id === editingForumId);

  return (
    <div>
      <h2>כל הפורומים:</h2>
      <div
        style={{
          maxHeight: "500px",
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
          </div>
        ))}
      </div>


      <Modal isOpen={!!editingForumId} onClose={handleEditCancel}>
        {forumToEdit && (
          <EditForum
            forum={forumToEdit}
            onCancel={handleEditCancel}
            onSave={handleEditCancel}
          />
        )}
      </Modal>
    </div>

  );

};

export default DisplayAllForums;
