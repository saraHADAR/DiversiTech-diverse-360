import React from 'react'
import { Course } from '../../../types/coursesTypes';
import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
interface CourseCardProps {
  course: Course;
}
const CourseCard = ({ course }: CourseCardProps) => {
  const styles = {
    card: {
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "16px",
      margin: "12px 0",
      backgroundColor: "#f9f9f9",
      direction: "rtl" as const,
      fontFamily: "sans-serif",
      position: "relative" as const,
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      margin: 0,
      fontSize: "20px",
      color: "#333",
    },
    description: {
      margin: "4px 0",
      fontStyle: "italic",
    },
    menuWrapper: {
      position: "relative" as const,
    },
    menuButton: {
      background: "none",
      border: "none",
      fontSize: "20px",
      cursor: "pointer",
    },
    dropdown: {
      position: "absolute" as const,
      top: "100%",
      left: 0,
      backgroundColor: "#fff",
      border: "1px solid #ccc",
      borderRadius: "4px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
      zIndex: 10,
    },
    dropdownItem: {
      padding: "8px 12px",
      display: "block",
      width: "100%",
      background: "none",
      border: "none",
      textAlign: "right" as const,
      cursor: "pointer",
      whiteSpace: "nowrap" as const,
    },
  };

  return (
    <div>
      <div style={styles.card}>
        <div style={styles.header}>
          <h3 style={styles.title}>{course.title}</h3>
          <div style={styles.menuWrapper}>
          </div>
        </div>
        <p style={styles.description}>{course.description}</p>
        <p>נוצר ב: {new Date(course.uploadedAt).toLocaleString()}</p>
        <p>המרצה:  {course.lecturer}</p>
        <p>הנושא:  {course.subject}</p>
        <button >
          <Link
            to={`/courses/${course.title}`}
            state={{ course }}
          >
            לצפייה בקורס
          </Link>
        </button>
      </div>
    </div>
  )
}

export default CourseCard
