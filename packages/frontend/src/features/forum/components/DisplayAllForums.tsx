import React, { useEffect, useState } from "react";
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
import { useGetAllUsersQuery } from "features/users/usersApi";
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
  const [isAdmin, setIsAdmin] = useState(false);
  const { data: forums = [], isLoading, error } = useGetAllForumsQuery();
  const [editingForumId, setEditingForumId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteForumId, setDeleteForumId] = useState<string | null>(null);
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(null);
  const navigate = useNavigate();

  const handleEditCancel = () => {
    setEditingForumId(null);
  };

  const handleDeleteClick = (forumId: string) => {
    setDeleteForumId(forumId);
  };
  const handleDeleteCencel = () => {
    setDeleteForumId(null);
  }

  const forumToEdit = forums?.find((f) => f.id === editingForumId) ?? null;
  const forumToDelete = forums?.find((f) => f.id === deleteForumId) ?? null;

  const token = localStorage.getItem('token');
  let userRole: string | null = null;
  let userId: string | null = null;

  if (token) {
    const decodedToken = jwtDecode<CustomJwtPayload>(token);
    userRole = decodedToken.role;
    userId = decodedToken.userId;
  }

  useEffect(() => {
    if (userRole === "manager") {
      setIsAdmin(true);
    }
  }, [userRole]);
  const { data: users = [] } = useGetAllUsersQuery();///זה השליפה של כל השמות
  const getCreatForumName = (creatorId: string): string => {
  const user = users.find((u) => u.id === creatorId);
  return user ? `${user.firstName} ${user.lastName}` : "משתמש לא ידוע";
};

  const handleViewDetails = (forumId: string) => {
    navigate(`/forums/${forumId}`);
  };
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

  const filteredForums = enrichedForums.filter((forum) =>
    forum.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditClick = (forumId: string) => {
    setEditingForumId(forumId);
  };

  const handleDropdownToggle = (index: number) => {
    setOpenDropdownIndex(openDropdownIndex === index ? null : index);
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
          maxHeight: "500px",
          overflowY: "auto",
          border: "1px solid #ccc",
          padding: "10px",
          borderRadius: "8px",
          backgroundColor: "#f0f0f0",
        }}
      >
        {filteredForums.map((forum: Forum, index) => (
          <div key={forum.id} style={{ marginBottom: "20px" }}>
            <ForumCard
              forum={forum}
              onEditClick={() => handleEditClick(forum.id)}
              onClick={() => onSelectForum(forum)}
              onDeleteClick={() => handleDeleteClick(forum.id)}
              onViewDetails={handleViewDetails}
              isDropdownOpen={openDropdownIndex === index}
              onDropdownToggle={() => handleDropdownToggle(index)}
              getCreatForumName={getCreatForumName}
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
              currentUserId={userId}
              isAdmin={isAdmin}
            />
          </Modal>
        )}
        {deleteForumId && (
          <DeleteForm forum={forumToDelete} currentUserId={userId} isAdmin={isAdmin} onsave={handleDeleteCencel} />
        )}
      </div>
    </div>
  );

};
export default DisplayAllForums;
