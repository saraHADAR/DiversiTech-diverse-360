import React, { useEffect, useState } from "react";
import {
  useLazyGetAllForumsQuery,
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
// import { User } from "firebase/auth";
import {User} from '../../users/usersTypes'


interface DisplayAllForumsProps {
  onSelectForum: (forum: Forum) => void;
  userAcademicCycleId: string;
}
interface CustomJwtPayload {
  role: string;
  id: string;
}

const LIMIT = 20;

const DisplayAllForums: React.FC<DisplayAllForumsProps> = ({
  onSelectForum,
  userAcademicCycleId,
}) => {
  const [forums, setForums] = useState<Forum[]>([]);
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingForumId, setEditingForumId] = useState<string | null>(null);
  const [deleteForumId, setDeleteForumId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(null);

  const navigate = useNavigate();
  const { data: users = [] } = useGetAllUsersQuery({});

  const [trigger, { data: pageData, isLoading: loadingPage, error: pageError }] =
    useLazyGetAllForumsQuery();

  const token = localStorage.getItem('token');
  let userRole: string | null = null, userId: string | null = null;
  if (token) {
    const decoded = jwtDecode<CustomJwtPayload>(token);
    userRole = decoded.role;
    userId = decoded.id;
  }

  const { data: viewedForumIds = [], isLoading: loadingViews, error: viewsError } =
    useGetViewedForumIdsByUserQuery(userId ?? "", { skip: !userId });

  useEffect(() => {
    setOffset(0);
    setForums([]);
    trigger({ limit: LIMIT, offset: 0 });
  }, [trigger]);

  useEffect(() => {
    if (pageData?.data) {
      setForums((prev) => {
        const newForums = pageData.data.filter(
          (forum) => !prev.some((f) => f.id === forum.id)
        );
        return [...prev, ...newForums];
      });
      setTotalCount(pageData.total);
    }
  }, [pageData]);

  useEffect(() => {
    if (userRole === "manager") setIsAdmin(true);
  }, [userRole]);

  const handleLoadMore = () => {
    const newOffset = offset + LIMIT;
    setOffset(newOffset);
    trigger({ limit: LIMIT, offset: newOffset });
  };

  const handleEditClick = (id: string) => setEditingForumId(id);
  const handleDeleteClick = (id: string) => setDeleteForumId(id);
  const handleEditCancel = () => setEditingForumId(null);
  const handleDeleteCancel = () => setDeleteForumId(null);
  const handleDropdownToggle = (index: number) =>
    setOpenDropdownIndex(openDropdownIndex === index ? null : index);
  const handleViewDetails = (id: string) => navigate(`/forums/${id}`);

  if (loadingPage || loadingViews) return <p>טוען פורומים…</p>;
  if (pageError || viewsError) return <p>שגיאה בטעינת פורומים</p>;

  const enriched = forums.map(f => ({
    ...f,
    wasOpened: viewedForumIds.includes(f.id),
  }));

  const filtered = enriched.filter(f =>
    f.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const forumToEdit = forums.find(f => f.id === editingForumId) || null;
  const forumToDelete = forums.find(f => f.id === deleteForumId) || null;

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

      <div style={{ maxHeight: 500, overflowY: "auto" }}>
        {filtered.map((forum, idx) => (
          <div key={forum.id} style={{ marginBottom: 20 }}>
            <ForumCard
              forum={forum}
              onEditClick={() => handleEditClick(forum.id)}
              onClick={() => onSelectForum(forum)}
              onDeleteClick={() => handleDeleteClick(forum.id)}
              onViewDetails={handleViewDetails}
              isDropdownOpen={openDropdownIndex === idx}
              onDropdownToggle={() => handleDropdownToggle(idx)}
              getCreatererName={id => {
                const u = users.find((x:User) => x.id === id);
                return u ? `${u.firstName} ${u.lastName}` : "משתמש לא ידוע";
              }}
            />
          </div>
        ))}

        {editingForumId && forumToEdit && (
          <Modal isOpen onClose={handleEditCancel}>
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

        {deleteForumId && forumToDelete && (
          <DeleteForm
            forum={forumToDelete}
            currentUserId={userId}
            isAdmin={isAdmin}
            onsave={handleDeleteCancel}
          />
        )}

        {forums.length < totalCount && (
          <button onClick={handleLoadMore} style={{ marginTop: 10 }}>
            טען עוד
          </button>
        )}
      </div>
    </div>
  );
};

export default DisplayAllForums;
