// import React from 'react'

// const ProjectsAdmin = () => {
//   return (
//     <div>
    
//     </div>
//   )
// }

// export default ProjectsAdmin
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProjectsAdmin: React.FC = () => {
  const navigate = useNavigate();

  const handleAddProjectClick = () => {
    navigate('/projects/create');
  };

  return (
    <div>
      <h2>ניהול פרויקטים</h2>
      <button onClick={handleAddProjectClick}>הוספת פרויקט</button>
      {/* כאן בעתיד תוכל להוסיף רשימת פרויקטים */}
    </div>
  );
};

export default ProjectsAdmin;
