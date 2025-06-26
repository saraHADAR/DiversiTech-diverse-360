import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../app/store';
import { fetchProjects } from './projectsSlice';
import ProjectCard from './ProjectsCard';
import { Project } from './projectTypes';
import ProjectsCreateForm from './ProjectsCreateForm';
import { Box, Typography, Paper, Button } from '@mui/material';

const ProjectsAdmin: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { projects, loading, error } = useSelector((state: RootState) => state.projects);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  // סינון פרויקטים תקינים
  const validProjects = projects.filter(
    (project): project is Project => !!project && !!project.id
  );

  // חישוב סטטיסטיקות
  const totalProjects = validProjects.length;
  const activeProjects = validProjects.filter(p => p.isActive).length;
  const inactiveProjects = totalProjects - activeProjects;

  const handleExpandToggle = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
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

  if (loading) return <p>טוען פרויקטים...</p>;
  if (error) return <p>שגיאה: {error}</p>;

  return (
    <div>
      <ProjectsCreateForm open={showCreateForm} onClose={() => setShowCreateForm(false)} />

      <div style={headerStyle}>
        <h2>ניהול פרויקטים</h2>
        <Button
          onClick={() => setShowCreateForm(true)}
          sx={{
            padding: '10px 20px',
            borderRadius: 2,
            backgroundColor: '#0F4FA8',
            color: 'white',
            '&:hover': { backgroundColor: '#0c3d84' },
            marginTop: 2,
          }}
        >
          הוספת פרויקט
        </Button>
      </div>

      {/* 🔥 סטטיסטיקות */}

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 1, mb: 1 }}>
        {[
          { label: "סה\"כ", value: totalProjects, color: 'primary' },
          { label: "פעילים", value: activeProjects, color: 'green' },
          { label: "לא פעילים", value: inactiveProjects, color: 'error' }
        ].map((item) => (
          <Paper
            key={item.label}
            sx={{
              px: 1,
              py: 0.5,
              width: 70,
              height: 40,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 2,
            }}
            elevation={1}
          >
            <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
              {item.label}
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontSize: '0.75rem',
                fontWeight: 'bold',
                color: item.color === 'green' ? 'green' : item.color
              }}
            >
              {item.value}
            </Typography>
          </Paper>
        ))}
      </Box>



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
    </div>
  );
};

export default ProjectsAdmin;
