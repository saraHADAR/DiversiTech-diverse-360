import React, { useState } from "react";
import { useDeleteCourseMutation } from "../../../courses/coursesApi";

type Props = {
  id: string;
};

const DeleteCourseButton: React.FC<Props> = ({ id }) => {
  const [deleteCourse, { isLoading, error }] = useDeleteCourseMutation();
  const [deleted, setDeleted] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleDelete = async () => {
    setApiError(null);
    if (!window.confirm("אתה בטוח שברצונך למחוק את הקורס?")) return;

    try {
      await deleteCourse(id).unwrap();
      setDeleted(true);
    } catch (err: any) {
      // בדיקה אם יש הודעת שגיאה מהשרת
      if (err?.data?.message) {
        setApiError(err.data.message);
      } else if (err.message) {
        setApiError(err.message);
      } else {
        setApiError("שגיאה לא ידועה במחיקת הקורס");
      }
    }
  };

  if (deleted) return <span>נמחק</span>;

  return (
    <>
      <button onClick={handleDelete} disabled={isLoading}>
        {isLoading ? "מוחק..." : "מחק"}
      </button>
      {(apiError || error) && (
        <p style={{ color: "red" }}>
          {apiError || "שגיאה במחיקה"}
        </p>
      )}
    </>
  );
};

export default DeleteCourseButton;
