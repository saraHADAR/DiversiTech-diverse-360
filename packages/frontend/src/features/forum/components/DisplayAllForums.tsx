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
  const [editingForumId, setEditingForumId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteForumId, setDeleteForumId] = useState<string | null>(null);
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(null);
  const [forums, setForums] = useState<Forum[]>([]);
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const limit = 20; // כמות התחלתית
  const navigate = useNavigate();
  const { data: users = [] } = useGetAllUsersQuery();

  const token = localStorage.getItem('token');
  let userRole: string | null = null;
  let userId: string | null = null;
  if (token) {
    const decodedToken = jwtDecode<CustomJwtPayload>(token);
    userRole = decodedToken.role;
    userId = decodedToken.userId;
  }

  const {
    data: pagedResponse,
    isLoading,
    error,
  } = useGetAllForumsQuery({ limit, offset });

  useEffect(() => {
    if (pagedResponse?.data) {
      setForums((prev) => [...prev, ...pagedResponse.data]);
      setTotalCount(pagedResponse.total);
    }
  }, [pagedResponse]);

  const {
    data: viewedForumIds = [],
    isLoading: isLoadingViews,
    error: viewedForumsError,
  } = useGetViewedForumIdsByUserQuery(userId ?? "", {
    skip: !userId,
  });

  useEffect(() => {
    if (userRole === "manager") setIsAdmin(true);
  }, [userRole]);

  const handleEditCancel = () => setEditingForumId(null);
  const handleDeleteClick = (forumId: string) => setDeleteForumId(forumId);
  const handleDeleteCancel = () => setDeleteForumId(null);

  const forumToEdit = forums.find((f) => f.id === editingForumId) ?? null;
  const forumToDelete = forums.find((f) => f.id === deleteForumId) ?? null;

  const getCreatererName = (id: string): string => {
    const user = users.find((u) => u.id === id);
    return user ? `${user.firstName} ${user.lastName}` : "משתמש לא ידוע";
  };

  const enrichedForums = forums.map((forum) => ({
    ...forum,
    wasOpened: viewedForumIds.includes(forum.id),
  }));

  const filteredForums = enrichedForums.filter((forum) =>
    forum.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditClick = (forumId: string) => setEditingForumId(forumId);

  const handleDropdownToggle = (index: number) => {
    setOpenDropdownIndex(openDropdownIndex === index ? null : index);
  };

  const handleViewDetails = (forumId: string) => {
    navigate(`/forums/${forumId}`);
  };

  const handleLoadMore = () => {
    setOffset((prev) => prev + limit);
  };

  if (isLoading || isLoadingViews) return <p>טוען פורומים...</p>;
  if (error || viewedForumsError) return <p>שגיאה בטעינת פורומים</p>;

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
              getCreatererName={getCreatererName}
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
          <DeleteForm
            forum={forumToDelete}
            currentUserId={userId}
            isAdmin={isAdmin}
            onsave={handleDeleteCancel}
          />
        )}

        {forums.length < totalCount && (
          <button onClick={handleLoadMore} style={{ marginTop: '10px' }}>
            טען עוד
          </button>
        )}
      </div>
    </div>
  );
};

export default DisplayAllForums;
