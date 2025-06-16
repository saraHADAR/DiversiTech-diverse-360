import React, { useState } from "react";
import { Forum } from "../forumTypes";
import { useUpdateForumMutation } from "../fourmApi";

interface EditForumProps {
  forum: Forum;
  onCancel: () => void;
  onSave: () => void;
}

const EditForum: React.FC<EditForumProps> = ({ forum, onCancel, onSave }) => {
  const [title, setTitle] = useState(forum.title);
  const [description, setDescription] = useState(forum.description);
  const [isPublic, setIsPublic] = useState(forum.Forum_Permissions.isPublic);
  const [allowedUserIds, setAllowedUserIds] = useState<string[]>(forum.Forum_Permissions.allowedUserIds);
  const [academicCycleId, setAcademicCycleId] = useState(forum.Forum_Permissions.academicCycleId);

  const [updateForum, { isLoading, error }] = useUpdateForumMutation();

  const handleSave = async () => {
    try {
      await updateForum({
        id: forum.id,
        title,
        description,
        created_by_user_id: forum.created_by_user_id,
        created_at: forum.created_at,
        updated_at: new Date().toISOString(),
        Forum_Permissions: {
          isPublic,
          allowedUserIds,
          academicCycleId,
        },
      }).unwrap();

      onSave(); // מודיע להורה ששמרנו ומסיים עריכה
    } catch (e) {
      console.error("Error updating forum:", e);
    }
  };

  const handleAllowedUserIdsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const ids = value.split(",").map(id => id.trim()).filter(id => id.length > 0);
    setAllowedUserIds(ids);
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, marginTop: 10 }}>
      <div>
        <label>
          שם פורום:
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </label>
      </div>

      <div>
        <label>
          תיאור:
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            rows={3}
          />
        </label>
      </div>

      <div>
        <label>
          פורום ציבורי:
          <input
            type="checkbox"
            checked={isPublic}
            onChange={e => setIsPublic(e.target.checked)}
          />
        </label>
      </div>

      <div>
        <label>
          מזהי משתמשים מורשים (מופרדים בפסיקים):
          <input
            type="text"
            value={allowedUserIds.join(", ")}
            onChange={handleAllowedUserIdsChange}
          />
        </label>
      </div>

      <div>
        <label>
          מחזור לימודים:
          <input
            type="text"
            value={academicCycleId}
            onChange={e => setAcademicCycleId(e.target.value)}
          />
        </label>
      </div>

      <div style={{ marginTop: 10 }}>
        <button onClick={handleSave} disabled={isLoading}>
          {isLoading ? "שומר..." : "שמור"}
        </button>
        <button onClick={onCancel} style={{ marginLeft: 10 }}>
          בטל
        </button>
      </div>

      {error && <p style={{ color: "red" }}>שגיאה בעדכון הפורום</p>}
    </div>
  );
};

export default EditForum;
