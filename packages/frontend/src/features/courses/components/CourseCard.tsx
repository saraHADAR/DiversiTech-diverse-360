import React from 'react'
import { Course } from '../coursesTypes';
interface CourseCardProps {
    course: Course; 
}
const CourseCard = ({course}: CourseCardProps) => {
  const cardStyles = {
    courseCard: {
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.1)',
        padding: '30px',
        width: '100%',
        maxWidth: '450px',
        // הסרנו את textAlign: 'right' מכאן, נגדיר אותו ספציפית ב-H2/P/detail-item
        // ואת הכיווניות הכללית dir="rtl" נגדיר על ה-div ב-JSX.
        position: 'relative' as React.CSSProperties['position'],
        overflow: 'hidden',
        margin: '20px auto',
    },
   

    courseCardH2: {
        color: '#333',
        fontSize: '28px',
        marginBottom: '15px',
        fontWeight: '700',
        textAlign: 'right' as React.CSSProperties['textAlign'], // לוודא יישור כותרת
    },
    courseCardP: {
        color: '#555',
        fontSize: '16px',
        lineHeight: '1.6',
        marginBottom: '10px',
        textAlign: 'right' as React.CSSProperties['textAlign'], // לוודא יישור פסקה
    },
    detailItem: {
        display: 'flex',
        // יישור התוכן בתוך ה-flex container לימין (בכיוון RTL)
        justifyContent: 'flex-start' as React.CSSProperties['justifyContent'], 
        alignItems: 'center' as React.CSSProperties['alignItems'], // יישור אנכי במרכז
        marginBottom: '8px',
        color: '#444',
        fontSize: '15px',
        width: '100%', // לוודא שה-div תופס את כל הרוחב ליישור נכון
    },
    detailItemStrong: {
        color: '#333',
        // הסרנו את minWidth, הוא עלול לדחוף את הטקסט
        flexShrink: 0, // מונע מהתווית "מרצה:"/ "נושא:" להתכווץ
        // מרווח קטן אחרי ה"מרצה:" / "נושא:" (ב-RTL זה יהיה מרווח שמאלי)
        marginRight: '5px', 
    },
    price: {
        fontSize: '26px',
        fontWeight: '700',
        color: '#28a745',
        marginTop: '20px',
        textAlign: 'center' as React.CSSProperties['textAlign'],
        backgroundColor: '#e6ffed',
        padding: '10px 15px',
        borderRadius: '8px',
    },
    ctaButton: {
        display: 'block',
        width: '100%',
        padding: '14px 20px',
        backgroundColor: '#007bff',
        color: 'white',
        textAlign: 'center' as React.CSSProperties['textAlign'],
        borderRadius: '8px',
        textDecoration: 'none',
        fontSize: '18px',
        marginTop: '25px',
        transition: 'background-color 0.3s ease, transform 0.2s ease',
        boxShadow: '0 4px 10px rgba(0, 123, 255, 0.2)',
        fontWeight: '600',
    },
} 

  return (
    <div>
         <div style={cardStyles.courseCard}>
            <h2 style={cardStyles.courseCardH2}>{course.title}</h2>
            <p style={cardStyles.courseCardP}>{course.description}</p>

            <div style={cardStyles.detailItem}>
                <strong style={cardStyles.detailItemStrong}>מרצה:</strong> {course.lecturer}
            </div>
            <div style={cardStyles.detailItem}>
                <strong style={cardStyles.detailItemStrong}>נושא:</strong> {course.subject}
            </div>
        </div>
    </div>
  )
}

export default CourseCard
