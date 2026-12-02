import { Link } from 'react-router-dom'
import { Layers3 } from 'lucide-react'

export default function ProjectCard({ project, index = 0 }) {
  return <Link className="project-card" to={`/projects/${project.slug}`}>
    <div className={`project-art art-${(index % 3) + 1}`} aria-hidden="true">
      <Layers3 size={42} />
      <span>PROJECT {String(index + 1).padStart(2, '0')}</span>
    </div>
    <div className="project-content">
      <span className="category-pill">{project.type}</span>
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <div className="tag-list" aria-label="Technologies">
        {project.tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <span className="project-card-link">View project <span aria-hidden="true">→</span></span>
    </div>
  </Link>
}
