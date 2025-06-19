import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../../../app/store';
import { fetchProjects } from './projectsSlice';
import ProjectCard from './ProjectsCard';
import { useNavigate } from 'react-router-dom';

const ProjectsAdmin: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { projects, loading, error } = useSelector((state: RootState) => state.projects);
  const navigate = useNavigate();

  const handleAddProjectClick = () => {
    navigate('/projects/create');
  };

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  if (loading) return <p>טוען פרויקטים...</p>;
  if (error) return <p>שגיאה: {error}</p>;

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

  return (
    <div>
      <div style={gridStyle}>
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div style={headerStyle}>
        <h2>ניהול פרויקטים</h2>
        <button style={buttonStyle} onClick={handleAddProjectClick}>
          הוספת פרויקט
        </button>
      </div>
    </div>
  );
};

export default ProjectsAdmin;
