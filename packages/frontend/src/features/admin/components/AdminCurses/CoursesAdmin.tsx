import React, { useState } from "react";
import {
  useGetAllCoursesQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
} from "../../../courses/coursesApi";
import { CourseSchemaType } from "../../../courses/courseSchema";

// מצב התחלה ריק של קורס חדש
const initialCourseState: CourseSchemaType = {
  id: "",
  title: "",
  description: "",
  uploadedAt: new Date(),
  videoUrl: "",
  isActive: false,
  subject: "",
  lecturer: "",
};

const CoursesAdmin = () => {
  const { data: courses, isLoading, isError } = useGetAllCoursesQuery();
  const [createCourse] = useCreateCourseMutation();
  const [updateCourse] = useUpdateCourseMutation();
  const [deleteCourse] = useDeleteCourseMutation();

  const [newCourse, setNewCourse] = useState<CourseSchemaType>(initialCourseState);
  const [editCourse, setEditCourse] = useState<CourseSchemaType | null>(null);

  // טיפול בשינוי ערכים בטפסים (שני מצבים - יצירה או עריכה)
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    let newValue: string | boolean | Date = value;

    if (type === "checkbox") {
      newValue = (e.target as HTMLInputElement).checked;
    } else if (name === "uploadedAt") {
      newValue = new Date(value);
    }

    if (editCourse) {
      setEditCourse((prev) => prev ? { ...prev, [name]: newValue } : null);
    } else {
      setNewCourse((prev) => ({ ...prev, [name]: newValue }));
    }
  };

  // לחיצה על "ערוך" - מילוי השדות עם ערכי הקורס
  const handleEditClick = (course: CourseSchemaType) => {
    setEditCourse({
      ...course,
      uploadedAt: new Date(course.uploadedAt),
    });
  };

  // יצירת קורס חדש
  const handleCreate = async () => {
    const { title, description, videoUrl,uploadedAt ,isActive,subject, lecturer } = newCourse;
    if (!title || !videoUrl || !subject || !lecturer) {
      alert("נא למלא את כל שדות החובה");
      return;
    }

    await createCourse(newCourse);
    setNewCourse(initialCourseState);
  };

  // עדכון קורס קיים
  const handleUpdate = async () => {
    if (!editCourse) return;
    const { id, title, description, videoUrl, uploadedAt, isActive, subject, lecturer } = editCourse;
    await updateCourse({
      id,
      title,
      description,
      videoUrl,
      uploadedAt,
      isActive,
      subject,
      lecturer,
    });
    setEditCourse(null);
  };

  // מחיקת קורס לפי מזהה
  const handleDelete = async (id: string) => {
    await deleteCourse(id);
  };

  if (isLoading) return <p>טוען...</p>;
  if (isError) return <p>שגיאה בטעינת הקורסים</p>;

  // רינדור שדות קלט - משותף גם ליצירה וגם לעריכה
  const renderInputs = (course: CourseSchemaType) => (
    <>
      <input
        type="text"
        name="title"
        placeholder="שם הקורס"
        value={course.title}
        onChange={handleInputChange}
      />
      <input
        type="text"
        name="description"
        placeholder="תיאור קצר"
        value={course.description}
        onChange={handleInputChange}
      />
      <input
        type="date"
        name="uploadedAt"
        value={new Date(course.uploadedAt).toISOString().split("T")[0]}
        onChange={handleInputChange}
      />
      <input
        type="text"
        name="videoUrl"
        placeholder="קישור וידאו"
        value={course.videoUrl}
        onChange={handleInputChange}
      />
      <input
        type="text"
        name="subject"
        placeholder="נושא הקורס"
        value={course.subject}
        onChange={handleInputChange}
      />
      <input
        type="text"
        name="lecturer"
        placeholder="שם המרצה"
        value={course.lecturer}
        onChange={handleInputChange}
      />
      <label>
        פעיל:
        <input
          type="checkbox"
          name="isActive"
          checked={course.isActive}
          onChange={handleInputChange}
        />
      </label>
    </>
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>ניהול ספריית הקורסים</h2>

      <h3>הוספת קורס חדש</h3>
      {renderInputs(newCourse)}
      <button onClick={handleCreate}>הוסף קורס</button>

      <h3>רשימת קורסים קיימים</h3>
      <table border={1}>
        <thead>
          <tr>
            <th>שם</th>
            <th>תיאור</th>
            <th>תאריך</th>
            <th>וידאו</th>
            <th>נושא</th>
            <th>מרצה</th>
            <th>פעיל</th>
            <th>פעולות</th>
          </tr>
        </thead>
        <tbody>
          {courses?.map((course) => (
            <tr key={course.id}>
              <td>{course.title}</td>
              <td>{course.description}</td>
              <td>{new Date(course.uploadedAt).toLocaleDateString()}</td>
              <td>
                <a href={course.videoUrl} target="_blank" rel="noopener noreferrer">
                  צפה
                </a>
              </td>
              <td>{course.subject}</td>
              <td>{course.lecturer}</td>
              <td>{course.isActive ? "כן" : "לא"}</td>
              <td>
                <button onClick={() => handleEditClick(course)}>ערוך</button>
                <button onClick={() => handleDelete(course.id!)}>מחק</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editCourse && (
        <div>
          <h3>עריכת קורס</h3>
          {renderInputs(editCourse)}
          <button onClick={handleUpdate}>שמור שינויים</button>
          <button onClick={() => setEditCourse(null)}>ביטול</button>
        </div>
      )}
    </div>
  );
};

export default CoursesAdmin;
