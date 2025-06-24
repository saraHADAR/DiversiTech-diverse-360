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
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const handleExpand = (id: string) => {
    setExpandedProjectId(prev => (prev === id ? null : id));
  };

  return (
    <div>
      <ProjectsCreateForm open={showCreateForm} onClose={() => setShowCreateForm(false)} />

      <div style={{ textAlign: 'center', marginTop: 40 }}>
        <h2>ניהול פרויקטים</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          style={{
            padding: '10px 20px',
            borderRadius: 8,
            backgroundColor: '#0F4FA8',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            marginTop: 16
          }}
        >
          הוספת פרויקט
        </button>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '20px',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        {loading ? (
          <p>טוען...</p>
        ) : error ? (
          <p>שגיאה: {error}</p>
        ) : (
          projects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              isExpanded={expandedProjectId === project.id}
              onExpand={() => handleExpand(project.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ProjectsAdmin;
