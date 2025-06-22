import React, { useState } from 'react';
import { Project } from './projectTypes';
import DeleteProjectButton from './DeleteProjectButton';
import ProjectEditForm from './ProjectEditForm'; // נוסיף את זה למעלה

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [editMode, setEditMode] = useState(false); // מצב עריכה

  const cardStyle: React.CSSProperties = {
    width: '300px',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    cursor: 'pointer',
    backgroundColor: 'white',
    transition: 'transform 0.3s',
  };

  const imageContainerStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '200px',
  };

  const imageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  const overlayStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: '10px',
    background: 'rgba(15, 79, 168, 0.85)',
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    borderBottomLeftRadius: '16px',
    borderBottomRightRadius: '16px',
  };

  const detailsStyle: React.CSSProperties = {
    padding: '12px 16px',
    backgroundColor: '#f7f7f7',
    color: '#333',
    borderTop: '1px solid #ddd',
  };

  const linkStyle: React.CSSProperties = {
    color: '#0F4FA8',
    fontWeight: 'bold',
    textDecoration: 'none',
  };

  return (
    <div style={cardStyle}>
      <div style={imageContainerStyle} onClick={() => setShowDetails(!showDetails)}>
        <DeleteProjectButton id={project.id} />
        <img src={project.imageUrl} alt={project.title} style={imageStyle} />
        <div style={overlayStyle}>
          <h3 style={{ margin: 0 }}>{project.title}</h3>
        </div>
      </div>

      {showDetails && (
        <div style={detailsStyle}>
          <p>{project.description}</p>
          <a href={project.linkUrl} target="_blank" rel="noopener noreferrer" style={linkStyle}>
            לצפייה
          </a>
        </div>
      )}

      <div style={{ padding: '10px', textAlign: 'center' }}>
        <button onClick={() => setEditMode(true)} style={{ padding: '6px 12px' }}>
          ערוך
        </button>
      </div>

      {editMode && (
        <ProjectEditForm
            open={editMode}            // <-- הוסף כאן את זה
          project={project}
          onClose={() => setEditMode(false)}
        />
      )}
    </div>
  );
};
export default ProjectCard;