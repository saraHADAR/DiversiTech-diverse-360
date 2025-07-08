// קובץ ממוזג: DisplayAllForums.tsx
import React, { useEffect, useMemo, useState } from "react";
import { jwtDecode } from "jwt-decode";
import {
  useLazyGetAllForumsQuery,
  useGetViewedForumViewsByUserQuery,
  useMarkForumViewedMutation,
} from "../fourmApi";
import { Forum } from "../forumTypes";
import ForumCard from "./ForumCard";
import EditForum from "./EditForum";
import DeleteForm from "./deleteForm";
import Modal from "./Modal";
import { useNavigate } from "react-router-dom";
import { useGetAllUsersQuery } from "features/users/usersApi";
// import { User } from "firebase/auth";
import { User } from '../../users/usersTypes'

import { TextField } from "@mui/material";
import { Console, log } from "console";


interface DisplayAllForumsProps {
  onSelectForum: (forum: Forum) => void;
  userAcademicCycleId: string;
}

interface CustomJwtPayload {
  role: string;
  userId: string;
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
const { data: usersResponse, isLoading, error } = useGetAllUsersQuery({});
const users = usersResponse?.data || [];
  const [trigger, { data: pageData, isLoading: loadingPage, error: pageError }] =
    useLazyGetAllForumsQuery();

  const token = localStorage.getItem("token");
  let userRole: string | null = null,
    userId: string | null = null;

  if (token) {
    const decoded = jwtDecode<CustomJwtPayload>(token);
    userRole = decoded.role;
    userId = decoded.userId;
    console.log("userId", decoded.userId)


  }

  const { data: forumViews = [], isLoading: loadingViews, refetch } =
    useGetViewedForumViewsByUserQuery(userId ?? "", { skip: !userId });

  const [markForumViewed] = useMarkForumViewedMutation();

  useEffect(() => {
    setOffset(0);
    setForums([]);
    trigger({ limit: LIMIT, offset: 0, searchTerm });
  }, [trigger, searchTerm]);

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

  const forumToEdit = forums.find((f) => f.id === editingForumId) ?? null;
  const forumToDelete = forums.find((f) => f.id === deleteForumId) ?? null;

  const enriched = useMemo(() => {
    return forums.map((forum) => {
      const forumView = forumViews.find((v) => v.forum_id === forum.id);
      let hasUnread = false;
      const last = forum.last_message_time ? Date.parse(forum.last_message_time) : 0;
      const viewed = forumView?.viewed_at ? Date.parse(forumView.viewed_at) : 0;
      hasUnread =
        (forumView ? forumView.was_opened === false : true) &&
        forum.last_message_sender_id !== userId &&
        last > viewed;

      const lastActivity = Math.max(
        ...["last_message_time", "updated_at", "created_at"]
          .map((key) => forum[key as keyof Forum])
          .filter(Boolean)
          .map((d) => Date.parse(d as string))
      );

      return { forum, forumView, hasUnread, lastActivity };
    })
      .sort((a, b) => {
        if (a.hasUnread !== b.hasUnread) return a.hasUnread ? -1 : 1;
        return b.lastActivity - a.lastActivity;
      });
  },
  //  [forums, searchTerm, forumViews, loadingViews, userId]
   [forums, forumViews, userId]

  );


  if (loadingPage || loadingViews) return <p>טוען פורומים…</p>;
  if (pageError) return <p>שגיאה בטעינת פורומים</p>;

  const handleForumClick = async (forum: Forum) => {
    // debugger
    if (!userId) return;
    const now = new Date().toISOString();
    try {
      await markForumViewed({
        forum_id: forum.id,
        user_id: userId,
        viewed_at: now,
        was_opened: true,
      }).unwrap();
      await refetch();
    } catch (e) {
      console.error("שגיאה בסימון כנצפה:", e);
    }
    onSelectForum(forum);
  };

  const handleLoadMore = () => {
    const newOffset = offset + LIMIT;
    setOffset(newOffset);
    trigger({ limit: LIMIT, offset: newOffset, searchTerm });
  };

  const handleEditClick = (id: string) => setEditingForumId(id);
  const handleDeleteClick = (id: string) => setDeleteForumId(id);
  const handleEditCancel = () => setEditingForumId(null);
  const handleDeleteCancel = () => setDeleteForumId(null);
  const handleDropdownToggle = (index: number) =>
    setOpenDropdownIndex(openDropdownIndex === index ? null : index);

  return (
    <div>
      <TextField
        variant="outlined"
        placeholder="חפש פורום..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        fullWidth
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "30px",
            backgroundColor: "#f0f0f0",
            paddingRight: "10px",
            paddingLeft: "10px",
            "& fieldset": {
              borderColor: "#442063",
            },
            "&:hover fieldset": {
              borderColor: "#6c3483",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#442063",
              borderWidth: "2px",
            },
          },
          input: {
            textAlign: "right",
            fontFamily: "Arial",
          },
          mb: 2,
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
        {enriched.map(({ forum, forumView, hasUnread }, idx) => (
          <div key={forum.id} style={{ marginBottom: 20 }}>
            <ForumCard
              forum={forum}
              forumView={forumView}
              hasUnread={hasUnread}
              onEditClick={() => handleEditClick(forum.id)}
              onClick={() => handleForumClick(forum)}
              onDeleteClick={() => handleDeleteClick(forum.id)}
              onViewDetails={() => navigate(`/forums/${forum.id}`)}
              isDropdownOpen={openDropdownIndex === idx}
              onDropdownToggle={() => handleDropdownToggle(idx)}
              getCreatererName={(id) => {
                const u = users.find((x: User) => x.id === id);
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
              currentUserId={userId!}
              isAdmin={isAdmin}
            />
          </Modal>
        )}

        {deleteForumId && forumToDelete && (
          <DeleteForm
            forum={forumToDelete}
            currentUserId={userId!}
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
