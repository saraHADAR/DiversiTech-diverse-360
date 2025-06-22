import React, { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../app/store";
import { removeProject } from "./projectsSlice";

interface Props {
  id: string;
}

const DeleteProjectButton: React.FC<Props> = ({ id }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    setError(null);
    const confirmed = window.confirm("האם את בטוחה שברצונך למחוק את הפרויקט?");
    if (!confirmed) return;

    try {
      setIsDeleting(true);
      await dispatch(removeProject(id)).unwrap();
      setDeleted(true);
    } catch (err: any) {
      console.error("שגיאה במחיקה:", err);
      setError(err?.message || "שגיאה לא ידועה");
    } finally {
      setIsDeleting(false);
    }
  };

  if (deleted) return <span style={{ color: "green" }}>✅ נמחק</span>;

  return (
    <div>
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          backgroundColor: "#ff4d4f",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "6px 10px",
          cursor: "pointer",
          fontSize: "0.8rem",
        }}
      >
        {isDeleting ? "מוחק..." : "מחק"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default DeleteProjectButton;
