import React, { useState } from "react";
import {
  useGetAllForumsQuery,
  useGetViewedForumIdsByUserQuery,
} from "../fourmApi";
import ForumCard from "../components/ForumCard";
import EditForum from "../components/EditForum";
import { Forum } from "../forumTypes";
import Modal from "./Modal";
import { useSelector } from "react-redux";
import { RootState } from "../../../app/store";
import { useNavigate } from "react-router-dom";

interface DisplayAllForumsProps {
  onSelectForum: (forum: Forum) => void;
  userAcademicCycleId: string;
}

const DisplayAllForums: React.FC<DisplayAllForumsProps> = ({
  onSelectForum,
  userAcademicCycleId,
}) => {
  const { data: forums = [], isLoading, error } = useGetAllForumsQuery();
  const [editingForumId, setEditingForumId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const userId = useSelector((state: RootState) => state.auth.user?.id);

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

  const handleEditCancel = () => {
    setEditingForumId(null);
  };

  const handleViewDetails = (forumId: string) => {
    navigate(`/forums/${forumId}`);
  };

  const forumToEdit = forums.find((f) => f.id === editingForumId) ?? null;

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
          height: "600px",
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
      </div>
    </div>
  );
};

export default DisplayAllForums;
