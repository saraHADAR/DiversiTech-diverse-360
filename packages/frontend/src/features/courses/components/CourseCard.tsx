import React, { useState } from 'react'
import { Course } from '../../../types/coursesTypes';
import { Link } from 'react-router-dom';
import { CSSProperties } from '@mui/material';
interface CourseCardProps {
  course: Course;
}
const CourseCard = ({ course }: CourseCardProps) => {
  const [hover, setHover] = useState(false);
  const styles: { [key: string]: React.CSSProperties } = {
    card: {
      // border: "1px solid #ccc",
      // borderRadius: "8px",
      // padding: "16px",
      // margin: "12px 0",
      // backgroundColor: "#f9f9f9",
      direction: "rtl" as const,
      fontFamily: "sans-serif",
      position: "relative" as const,
      width: "20vw",
      height: "30vh",
      marginTop: "8vh",
      marginBottom: "15vh"
    },
    header: {
      // display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: "0.5vh"
    },
    title: {
      margin: 0,
      fontSize: "20px",
      color: "#333",
      textAlign: "right",
       marginBottom: "0.5vh"

    },
    description: {
      margin: 0,
      fontSize: "15px",
      color: "#333",
      textAlign: "right",
         marginBottom: "0.5vh",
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
const certificateTagStyles: CSSProperties = {
  // Box model - size and spacing
  display: 'inlineBlock', // CamelCase for CSS properties in JS objects
  alignItems: 'center',
  justifyContent: 'center',
  padding: '1px 16px', // String for combined values
  // margin: '10px',
  width: "auto",
  // Shape and background
  backgroundColor: '#ffffff',
  borderRadius: '25px',
  border: '1px solid #e0e0e0',
   marginBottom: "0.5vh",
     textAlign: "center",

  // Text styling
  color: '#333333',
  fontFamily: "'Heebo', sans-serif", 
  fontSize: '16px',
  fontWeight: '600', // Number or string for font weight
  direction: 'ltr',


  
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',


  transition: 'all 0.2s ease-in-out',
};
const certificateTagStyles2: CSSProperties = {
  // Box model - size and spacing
  display: 'inlineBlock', // CamelCase for CSS properties in JS objects
  alignItems: 'center',
  justifyContent: 'center',
  padding: '1px 16px', // String for combined values
  // margin: '10px',
  width: "auto",
  // Shape and background
  backgroundColor: '#e6e6e6',
  borderRadius: '25px',
  border: '1px solid #e0e0e0',
   marginBottom: "0.5vh",
     textAlign: "center",
  marginTop: "1vh",
  // Text styling
 
  fontFamily: "'Heebo', sans-serif", 
  fontSize: '16px',
  fontWeight: '600', // Number or string for font weight
  direction: 'ltr',


  
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',


  transition: 'all 0.2s ease-in-out',
};
const certificateTagHoverStyles = {
  backgroundColor: '#f5f5f5',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
  cursor: 'pointer',
};
  return (
    <div >
      <Link
        to={`/courses/${course.title}`}
        state={{ course }}
      >
        <div style={styles.card}>
          <img
            src={course.imageUrl}

            alt={course.title}

            style={{
              width: "20vw",
              height: "25vh",
              borderRadius: "10px",
              transition: "box-shadow 0.3s ease",
              boxShadow: hover ? "0 4px 10px rgba(0,0,0,0.3)" : "none"
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          />
          <div style={styles.header}>
            <h3 style={styles.title}>{course.title}</h3>
          </div>
          <h3 style={styles.description}>{course.description}</h3>
          <div style={certificateTagStyles}>{course.subject}</div>
            <div style={certificateTagStyles2}>{course.lecturer}</div>
        </div>
      </Link>
    </div>
  )
}

export default CourseCard
