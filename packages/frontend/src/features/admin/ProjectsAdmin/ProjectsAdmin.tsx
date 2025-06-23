// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { AppDispatch, RootState } from '../../../app/store';
// import { fetchProjects } from './projectsSlice';
// import ProjectCard from './ProjectsCard';
// import { Project } from './projectTypes';

// const ProjectsAdmin: React.FC = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const navigate = useNavigate();

//   const { projects, loading, error } = useSelector((state: RootState) => state.projects);

//   useEffect(() => {
//     dispatch(fetchProjects());
//   }, [dispatch]);

//   const handleAddProjectClick = () => {
//     navigate('/projects/create');
//   };
  

//   const gridStyle: React.CSSProperties = {
//     display: 'flex',
//     flexWrap: 'wrap',
//     gap: '20px',
//     justifyContent: 'center',
//     padding: '20px',
//   };

//   const headerStyle: React.CSSProperties = {
//     textAlign: 'center',
//     marginTop: '40px',
//   };

//   const buttonStyle: React.CSSProperties = {
//     padding: '10px 20px',
//     borderRadius: '8px',
//     backgroundColor: '#0F4FA8',
//     color: 'white',
//     border: 'none',
//     cursor: 'pointer',
//     marginTop: '16px',
//   };

//   if (loading) return <p>טוען פרויקטים...</p>;
//   if (error) return <p>שגיאה: {error}</p>;

//   const validProjects = projects.filter(
//     (project): project is Project => !!project && !!project.id
//   );

//   return (
//     <div>
//       <div style={gridStyle}>
//         {validProjects.length > 0 ? (
//           validProjects.map(project => (
//             <ProjectCard key={project.id} project={project} />
//           ))
//         ) : (
//           <p>אין פרויקטים להצגה.</p>
//         )}
//       </div>

//       <div style={headerStyle}>
//         <h2>ניהול פרויקטים</h2>
//         <button style={buttonStyle} onClick={handleAddProjectClick}>
//           הוספת פרויקט
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProjectsAdmin;

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../app/store';
import { fetchProjects } from './projectsSlice';
import ProjectCard from './ProjectsCard';
import { Project } from './projectTypes';
import ProjectsCreateForm from './ProjectsCreateForm';

const ProjectsAdmin: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { projects, loading, error } = useSelector((state: RootState) => state.projects);

  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const gridStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
    padding: '20px',
  };

  const headerStyle: React.CSSProperties = {
    textAlign: 'center',
    marginTop: '40px',
  };

  const buttonStyle: React.CSSProperties = {
    padding: '10px 20px',
    borderRadius: '8px',
    backgroundColor: '#0F4FA8',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    marginTop: '16px',
  };

  if (loading) return <p>טוען פרויקטים...</p>;
  if (error) return <p>שגיאה: {error}</p>;

  const validProjects = projects.filter(
    (project): project is Project => !!project && !!project.id
  );

  return (
    <div>
      <ProjectsCreateForm open={showCreateForm} onClose={() => setShowCreateForm(false)} />

    <div style={headerStyle}>
        <h2>ניהול פרויקטים</h2>
        <button style={buttonStyle} onClick={() => setShowCreateForm(true)}>
          הוספת פרויקט
        </button>
      </div>

      <div style={gridStyle}>
        {validProjects.length > 0 ? (
          validProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <p>אין פרויקטים להצגה.</p>
        )}
      </div>

  
    </div>
  );
};

export default ProjectsAdmin;
