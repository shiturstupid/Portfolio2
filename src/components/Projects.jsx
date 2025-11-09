import React from 'react';
import ProjectCard from './ProjectCard';
import './Projects.css';

const projects = [
  {
    name: 'The Laser Cat',
    description: 'A simple game inspired by whack-a-mole but with a twist.',
    link: 'https://shiturstupid.github.io/The-Laser-Cat/',
    tech: ['JavaScript', 'HTML', 'CSS'],
    featured: true,
  },
  {
    name: 'Freelance Manager',
    description: 'A bootcamp assignment for managing freelance invoices and quotes.',
    link: 'https://shiturstupid.github.io/freelance-manager-/',
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
  },
  {
    name: 'Movie Theater Booking',
    description: 'A basic movie theater booking interface with poster previews.',
    link: 'https://shiturstupid.github.io/movietheaterbooking/',
    tech: ['HTML', 'CSS'],
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects-container">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((proj, i) => (
          <ProjectCard key={i} project={proj} />
        ))}
      </div>
    </section>
  );
}
