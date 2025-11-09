import React from 'react';
import TechBadge from './TechBadge';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  return (
    <div className="card">
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      {project.featured && <span className="featured-tag">🌟 Featured</span>}
      <div className="tech-stack">
        {project.tech.map((t, i) => (
          <TechBadge key={i} tech={t} />
        ))}
      </div>
      <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn">
        Live Demo
      </a>
    </div>
  );
}
