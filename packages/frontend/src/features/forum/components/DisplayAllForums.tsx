import React, { useState } from "react";
import { useGetAllForumsQuery } from "../fourmApi";
import ForumCard from "../components/ForumCard";
import EditForum from "../components/EditForum";
import { Forum } from "../forumTypes";
import DeleteForm from "./deleteForm";
import { jwtDecode } from 'jwt-decode';


interface DisplayAllForumsProps {
  onSelectForum: (forum: Forum) => void;

}
interface CustomJwtPayload {
  role: string;
  userId: string;
}

const DisplayAllForums: React.FC<DisplayAllForumsProps> = ({ onSelectForum }) => {
  const [isAdmin, setisAdmin] = useState(false);
  const { data: forums, isLoading, error } = useGetAllForumsQuery();
  const [editingForumId, setEditingForumId] = useState<string | null>(null);
  const [DeleteForumId, setDeleteForumId] = useState<string | null>(null);
  if (isLoading) return <p>טוען פורומים...</p>;
  if (error) return <p>שגיאה בטעינת פורומים</p>;

  const handleEditClick = (forumId: string) => {
    setEditingForumId(forumId);
  };

  const handleEditCancel = () => {
    setEditingForumId(null);
  };
  const handleDeleteClick = (forumId: string) => {
    setDeleteForumId(forumId);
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
  const token = localStorage.getItem('token');
  let userRole: string | null = null;
  let userId: string | null = null;

  if (token) {
    const decodedToken = jwtDecode<CustomJwtPayload>(token);
    userRole = decodedToken.role;
    userId = decodedToken.userId;
  }

  if (userRole === "manager") {
    setisAdmin(true);
  }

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
              onDeleteClick={() => handleDeleteClick(forum.id)}
            />
            {editingForumId === forum.id && (
              <EditForum forum={forum} onCancel={handleEditCancel} onSave={handleEditCancel} />
            )}
            {DeleteForumId === forum.id && (
              <DeleteForm forum={forum} currentUserId={userRole || ''} isAdmin={isAdmin} /> // הוספת ערך ברירת מחדל
            )}
          </div>
        ))}
      </div>
    </div>
  )
};
export default DisplayAllForums;
