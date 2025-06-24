import React, { useState } from "react";
import {
  useGetAllForumsQuery,
  useGetViewedForumIdsByUserQuery,
} from "../fourmApi";
import ForumCard from "../components/ForumCard";
import EditForum from "../components/EditForum";
import { Forum } from "../forumTypes";
import DeleteForm from "./deleteForm";
import { jwtDecode } from 'jwt-decode';
import Modal from "./Modal";
import { useSelector } from "react-redux";
import { RootState } from "../../../app/store";
import { useNavigate } from "react-router-dom";
interface DisplayAllForumsProps {
  onSelectForum: (forum: Forum) => void;
  userAcademicCycleId: string;
}
interface CustomJwtPayload {
  role: string;
  userId: string;
}
const DisplayAllForums: React.FC<DisplayAllForumsProps> = ({
  onSelectForum,
  userAcademicCycleId,
}) => {
  const [isAdmin, setisAdmin] = useState(false);
  const { data: forums = [], isLoading, error } = useGetAllForumsQuery();
  const [editingForumId, setEditingForumId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
   const [DeleteForumId, setDeleteForumId] = useState<string | null>(null);
  const navigate = useNavigate();


  const userId = useSelector((state: RootState) => state.auth.user?.id);
  const userrole = useSelector((state: RootState) => state.auth.user?.role);

  const {
    data: viewedForumIds = [],
    isLoading: isLoadingViews,
    error: viewedForumsError,
  } = useGetViewedForumIdsByUserQuery(userId ?? "", {
    skip: !userId,
  });

  if (isLoading || isLoadingViews) return <p>טוען פורומים...</p>;
  if (error || viewedForumsError) return <p>שגיאה בטעינת פורומים</p>;

  const enrichedForums = forums.map((forum) => ({
    ...forum,
    wasOpened: viewedForumIds.includes(forum.id),
  }));
  const handleEditClick = (forumId: string) => {
    setEditingForumId(forumId);
  };

  const handleEditCancel = () => {
    setEditingForumId(null);
  };

  const handleDeleteClick = (forumId: string) => {
    setDeleteForumId(forumId);
  };
  const filteredForums = (forums ?? []).filter((forum) =>
    forum.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

 
  const forumToEdit = forums?.find((f) => f.id === editingForumId) ?? null;
  const forumToDelete = forums?.find((f) => f.id === DeleteForumId) ?? null;

  // const token = localStorage.getItem('token');
  // let userRole: string | null = null;
  // let usersId: string | null = null;

  // if (token) {
  //   const decodedToken = jwtDecode<CustomJwtPayload>(token);
  //   userRole = decodedToken.role;
  //   usersId = decodedToken.userId;
  // }

   if (userrole === "manager") {
    setisAdmin(true);
   }


  const handleViewDetails = (forumId: string) => {
    navigate(`/forums/${forumId}`);
  };

  

  return (
    <div>
      <input
        type="text"
        placeholder="חפש פורום..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: "95%",
          border: "1px solid #ccc",
          borderRadius: "8px",
          backgroundColor: "#f0f0f0",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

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

        <input
          type="text"
          placeholder="חפש פורום..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            padding: "0.5rem",
            marginBottom: "1rem",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
        {filteredForums.map((forum: Forum) => (

          <div key={forum.id} style={{ marginBottom: "20px" }}>
            <ForumCard
              forum={forum}
              onEditClick={() => handleEditClick(forum.id)}
              onClick={() => onSelectForum(forum)}
              onDeleteClick={() => handleDeleteClick(forum.id)}
              onViewDetails={handleViewDetails}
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
        {DeleteForumId && (
          <DeleteForm forum={forumToDelete} currentUserId={userId ?? null} isAdmin={isAdmin} /> 
        )}
      </div>
    </div>
  );

};
export default DisplayAllForums;
