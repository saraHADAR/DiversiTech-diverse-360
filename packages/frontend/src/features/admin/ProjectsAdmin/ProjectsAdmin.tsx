
// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { AppDispatch, RootState } from '../../../app/store';
// import { fetchProjects } from './projectsSlice';
// import ProjectCard from './ProjectsCard';
// import { Project } from './projectTypes';
// import ProjectsCreateForm from './ProjectsCreateForm';

// const ProjectsAdmin: React.FC = () => {
//   const dispatch = useDispatch<AppDispatch>();
//   const { projects, loading, error } = useSelector((state: RootState) => state.projects);
//   const [showCreateForm, setShowCreateForm] = useState(false);
//   const [expandedId, setExpandedId] = useState<string | null>(null);

//   useEffect(() => {
//     dispatch(fetchProjects());
//   }, [dispatch]);

//   // סינון פרויקטים תקינים
//   const validProjects = projects.filter(
//     (project): project is Project => !!project && !!project.id
//   );

//   // טיפול בפיצול פתיחת כרטיס
//   const handleExpandToggle = (id: string) => {
//     setExpandedId(prev => (prev === id ? null : id));
//   };

//   const headerStyle: React.CSSProperties = {
//     textAlign: 'center',
//     marginTop: 40,
//   };

//   const gridStyle: React.CSSProperties = {
//     display: 'flex',
//     flexWrap: 'wrap',
//     gap: 20,
//     justifyContent: 'center',
//     padding: 20,
//   };

//   if (loading) return <p>טוען פרויקטים...</p>;
//   if (error) return <p>שגיאה: {error}</p>;

//   return (
//     <div>
//       <ProjectsCreateForm open={showCreateForm} onClose={() => setShowCreateForm(false)} />

//       <div style={headerStyle}>
//         <h2>ניהול פרויקטים</h2>
//         <button
//           onClick={() => setShowCreateForm(true)}
//           style={{
//             padding: '10px 20px',
//             borderRadius: 8,
//             backgroundColor: '#0F4FA8',
//             color: 'white',
//             border: 'none',
//             cursor: 'pointer',
//             marginTop: 16,
//           }}
//         >
//           הוספת פרויקט
//         </button>
//       </div>

//       <div style={gridStyle}>
//         {validProjects.length > 0 ? (
//           validProjects.map(project => (
//             <ProjectCard
//               key={project.id}
//               project={project}
//               isExpanded={expandedId === project.id}
//               onExpandToggle={() => handleExpandToggle(project.id)}
//             />
//           ))
//         ) : (
//           <p>אין פרויקטים להצגה.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProjectsAdmin;



import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../app/store';
import { fetchProjects, removeProject } from './projectsSlice';
import ProjectCard from './ProjectsCard';
import { Project } from './projectTypes';
import ProjectsCreateForm from './ProjectsCreateForm';
import ProjectsTable from './ProjectsTable';
import {
  Box,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  CircularProgress
} from '@mui/material';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import TableRowsIcon from '@mui/icons-material/TableRows';

const ProjectsAdmin: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { projects, loading, error } = useSelector((state: RootState) => state.projects);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const validProjects = projects.filter(
    (project): project is Project => !!project && !!project.id
  );

  const handleExpandToggle = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleDelete = (id: string) => {
    dispatch(removeProject(id));
  };

  const headerStyle: React.CSSProperties = {
    textAlign: 'center',
    marginTop: 40,
  };

  const gridStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 20,
    justifyContent: 'center',
    padding: 20,
  };

  if (loading) return <Box textAlign="center" mt={5}><CircularProgress /></Box>;
  if (error) return <p>שגיאה: {error}</p>;

  return (
    <div>
      <ProjectsCreateForm open={showCreateForm} onClose={() => setShowCreateForm(false)} />

      <div style={headerStyle}>
        <Typography variant="h4" gutterBottom>ניהול פרויקטים</Typography>

        <button
          onClick={() => setShowCreateForm(true)}
          style={{
            padding: '10px 20px',
            borderRadius: 8,
            backgroundColor: '#0F4FA8',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            marginTop: 16,
          }}
        >
          הוספת פרויקט
        </button>

        <Box sx={{ mt: 4 }}>
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(_, val) => val && setViewMode(val)}
            aria-label="view mode"
          >
            <ToggleButton value="cards" aria-label="Card View">
              <ViewModuleIcon />
            </ToggleButton>
            <ToggleButton value="table" aria-label="Table View">
              <TableRowsIcon />
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </div>

      {viewMode === 'cards' ? (
        <div style={gridStyle}>
          {validProjects.length > 0 ? (
            validProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                isExpanded={expandedId === project.id}
                onExpandToggle={() => handleExpandToggle(project.id)}
              />
            ))
          ) : (
            <p>אין פרויקטים להצגה.</p>
          )}
        </div>
      ) : (
        <ProjectsTable projects={validProjects} onDelete={handleDelete} />
      )}
    </div>
  );
};

export default ProjectsAdmin;
