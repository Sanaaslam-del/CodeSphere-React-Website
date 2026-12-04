import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { articles, categories, projects } from '../data/articles'
import ArticleCard from '../components/ArticleCard'
import ProjectCard from '../components/ProjectCard'
import usePageMeta from '../hooks/usePageMeta'

export default function Category() {
  const { slug } = useParams()
  const category = categories.find(c => c.slug === slug)
  usePageMeta(
    category ? `${category.name} Tutorials | CodeSphere` : 'Category not found | CodeSphere',
    category?.description || 'The requested CodeSphere learning category could not be found.',
    category ? {} : { robots: 'noindex, nofollow' },
  )
  if (!category) return <div className="page-wrap"><div className="container narrow not-found">
    <span className="eyebrow">CATEGORY NOT FOUND</span><h1>This learning path is unavailable.</h1>
    <Link className="button button-primary" to="/tutorials">Browse tutorials <ArrowRight size={17} /></Link>
  </div></div>
  const list = articles.filter(a => a.category === category.name)
  return <div className="page-wrap"><div className="container">
    <Link className="back-link" to="/tutorials"><ArrowLeft size={16} /> All tutorials</Link>
    <div className="page-heading"><span className="eyebrow">LEARNING PATH</span><h1>{category.name}</h1><p>{category.description}</p></div>
    {category.slug === 'projects'
      ? <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      : <><p className="result-count">Showing {list.length} {list.length === 1 ? 'tutorial' : 'tutorials'}</p><div className="article-grid">{list.map(article => <ArticleCard key={article.slug} article={article} />)}</div></>}
    {category.slug !== 'projects' && list.length === 0 && <p className="empty-state">New tutorials for this topic are coming soon.</p>}
  </div></div>
}