import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AppDispatch, RootState } from '../../../app/store';
import { fetchProjects } from './projectsSlice';
import ProjectCard from './ProjectsCard';

const ProjectsAdmin: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { projects, loading, error } = useSelector((state: RootState) => state.projects);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const handleAddProjectClick = () => {
    navigate('/projects/create');
  };

  if (loading) return <p>טוען פרויקטים...</p>;
  if (error) return <p>שגיאה: {error}</p>;

const validProjects = projects.filter(
  (project): project is typeof project => !!project && !!project.id
);


  return (
    <div className="projects-grid">
      <h2>ניהול פרויקטים</h2>

      {validProjects.length > 0 ? (
        validProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))
      ) : (
        <p>אין פרויקטים להצגה.</p>
      )}

      <button onClick={handleAddProjectClick}>הוספת פרויקט</button>
    </div>
  );
};

export default ProjectsAdmin;
