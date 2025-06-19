import React from 'react';
import { Project } from './projectTypes';

interface ProjectCard {
  project: Project;
}

const ProjectCard: React.FC<ProjectCard> = ({ project }) => {
  return (
    <div className="project-card">
      <img src={project.imageUrl} alt={project.title} className="project-image" />
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <a href={project.linkUrl} target="_blank" rel="noopener noreferrer">לצפייה</a>
    </div>
  );
};

export default ProjectCard;
