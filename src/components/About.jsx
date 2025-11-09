import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <h2>About Me</h2>
      <div className="about-content">
        <div className="avatar"></div>
        <p class= "me">
          Hi! I’m Zoha Azizi a creative developer who blends technical rigor with playful design.
          I love building interactive experiences for kids, crafting magical transitions, and making
          learning joyful through games and visual storytelling.
        </p>
        <div className="tags">
          <span className="tag">React</span>
          <span className="tag">Vite</span>
          <span className="tag">Creative Coding</span>
          <span className="tag">Game Dev</span>
          <span className="tag">Imagination</span>
        </div>
      </div>
    </section>
  );
}
