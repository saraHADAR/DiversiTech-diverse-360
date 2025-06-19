import React, { useState } from "react";
import { useGetAllForumsQuery } from "../fourmApi";
import ForumCard from "../components/ForumCard";
import EditForum from "../components/EditForum";
import { Forum } from "../forumTypes";
import Modal from "./Modal";

interface DisplayAllForumsProps {
  onSelectForum: (forum: Forum) => void;
  userAcademicCycleId: string;
}

const DisplayAllForums: React.FC<DisplayAllForumsProps> = ({ onSelectForum, userAcademicCycleId }) => {
  const { data: forums, isLoading, error } = useGetAllForumsQuery();
  const [editingForumId, setEditingForumId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  if (isLoading) return <p>טוען פורומים...</p>;
  if (error) return <p>שגיאה בטעינת פורומים</p>;

  const handleEditClick = (forumId: string) => {
    setEditingForumId(forumId);
  };

  const handleEditCancel = () => {
    setEditingForumId(null);
  };

  const filteredForums = (forums ?? []).filter((forum) =>
    forum.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // קבלת הפורום לעריכה לפי מזהה
  const forumToEdit = forums?.find((f) => f.id === editingForumId) ?? null;

  return (
    <div>
      <h2>כל הפורומים:</h2>
 

      <input
          type="text"
          placeholder="חפש פורום..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width:"95%",
           border: "1px solid #ccc",
            borderRadius: "8px",
            backgroundColor: "#f0f0f0",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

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
        

        {filteredForums.map((forum) => (
          <div key={forum.id} style={{ marginBottom: "20px" }}>
            <ForumCard
              forum={forum}
              onEditClick={() => handleEditClick(forum.id)}
              onClick={() => onSelectForum(forum)}
            />
          </div>
        ))}

        {editingForumId && forumToEdit && (
          <Modal isOpen={true} onClose={handleEditCancel}>
            <EditForum
              forum={forumToEdit}
              onCancel={handleEditCancel}
              onSave={handleEditCancel}
              userAcademicCycleId={userAcademicCycleId}
            />
          </Modal>
        )}
      </div>
    </div>
  );
};

export default DisplayAllForums;
