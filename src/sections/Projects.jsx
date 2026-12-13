import { useState } from 'react';
import ClubPhoto from '../components/ClubPhoto';
import { PROJECTS, PROJECT_FILTERS } from '../data/content';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const shown = PROJECTS.filter(project => filter === 'All' || project.category === filter);
  return (
    <section id="projects" className="section club-section">
      <h2 className="section-title">Robots we build</h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {PROJECT_FILTERS.map(name => <button key={name} className={`filter-btn ${filter === name ? 'active' : ''}`} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>)}
      </div>
      <div className="club-projects">
        {shown.map(({ name, photo, alt, description, second }) => (
          <article className="club-project" key={name}>
            <ClubPhoto file={photo} caption={alt} />
            <h3>{name}</h3><p>{description}</p>
            {second && <details><summary>Front view</summary><ClubPhoto file={second} caption="Front view of the ground vehicle chassis" /></details>}
          </article>
        ))}
      </div>
    </section>
  );
}
