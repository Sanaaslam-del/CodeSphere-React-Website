import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { projects } from '../data/articles'
import usePageMeta from '../hooks/usePageMeta'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  usePageMeta(
    project ? `${project.title} Project | CodeSphere` : 'Project not found | CodeSphere',
    project?.description || 'The requested CodeSphere project could not be found.',
    project ? {} : { robots: 'noindex, nofollow' },
  )

  if (!project) {
    return <div className="page-wrap"><div className="container narrow not-found">
      <span className="eyebrow">PROJECT NOT FOUND</span>
      <h1>This project is unavailable.</h1>
      <Link className="button button-primary" to="/projects">Browse projects <ArrowRight size={17} /></Link>
    </div></div>
  }

  return <div className="page-wrap">
    <article className="container narrow project-detail">
      <Link className="back-link" to="/projects"><ArrowLeft size={16} /> All projects</Link>
      <header className="page-heading">
        <span className="eyebrow">{project.type} · {project.level}</span>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </header>
      <div className="project-detail-card">
        <h2>What you’ll practice</h2>
        <ul className="project-objectives">{project.objectives.map(objective => <li key={objective}><CheckCircle2 size={18} />{objective}</li>)}</ul>
        <h2>Suggested features</h2>
        <ul>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <h2>Technologies</h2>
        <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="article-callout"><strong>Keep the scope manageable</strong><p>Start with the core flow. Add persistence, APIs or accounts only when you have chosen and configured the services they require.</p></div>
      </div>
      <Link className="button button-primary project-back-button" to="/projects"><ArrowLeft size={17} /> Back to projects</Link>
    </article>
  </div>
}
