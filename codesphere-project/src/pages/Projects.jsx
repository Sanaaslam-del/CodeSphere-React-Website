import { Lightbulb } from 'lucide-react'
import { projects } from '../data/articles'
import ProjectCard from '../components/ProjectCard'
import usePageMeta from '../hooks/usePageMeta'

export default function Projects() {
  usePageMeta('Frontend Projects | CodeSphere', 'Practice React, JavaScript and responsive design with guided frontend project ideas.')
  return <div className="page-wrap"><div className="container">
    <div className="page-heading"><span className="eyebrow">LEARN BY BUILDING</span><h1>Projects that grow your skills</h1><p>Start small, practice consistently and create work you can proudly explain.</p></div>
    <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
    <div className="info-banner"><Lightbulb aria-hidden="true" /><div><strong>Project tip</strong><p>Build the core feature first. Then improve accessibility, responsive behavior and visual polish.</p></div></div>
  </div></div>
}