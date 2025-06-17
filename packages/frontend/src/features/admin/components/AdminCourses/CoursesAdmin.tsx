import React, { useState, useCallback } from "react";
import { useGetAllCoursesQuery } from "../../../courses/coursesApi";
import { Course } from "../../../courses/coursesTypes";
import CreateCourseForm from "./CreateCourseForm";
import EditCourseForm from "./EditCourseForm";
import CoursesTable from "./CoursesTable";

const CoursesAdmin: React.FC = () => {
  const { data: courses, isLoading, isError } = useGetAllCoursesQuery();
  const [editCourse, setEditCourse] = useState<Course | null>(null);

  const handleEditCourse = useCallback((course: Course) => {
    setEditCourse(course);
  }, []);

  if (isLoading) return <p>טוען...</p>;
  if (isError) return <p>שגיאה בטעינת הקורסים</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>ניהול ספריית הקורסים</h2>
      <CreateCourseForm />
      <CoursesTable courses={courses || []} onEdit={handleEditCourse} />
      {editCourse && (
        <EditCourseForm editCourse={editCourse} setEditCourse={setEditCourse} />
      )}
    </div>
  );
};

export default CoursesAdmin;
