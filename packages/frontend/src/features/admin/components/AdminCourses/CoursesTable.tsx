import React from "react";
import { Course } from "../../../courses/coursesTypes";
import DeleteCourseButton from "./DeleteCourseButton.tsx";

type Props = {
  courses: Course[];
  onEdit: (course: Course) => void;
};

const CoursesTable: React.FC<Props> = ({ courses, onEdit }) => (
  <table style={{ borderCollapse: "collapse", width: "100%" }}>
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
      {courses.map(course => (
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
            <button onClick={() => onEdit(course)}>ערוך</button>{" "}
            {course.id && <DeleteCourseButton id={course.id} />}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default CoursesTable;
