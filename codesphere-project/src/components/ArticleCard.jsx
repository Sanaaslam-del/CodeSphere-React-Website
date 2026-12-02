import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock3 } from 'lucide-react'

export default function ArticleCard({ article }) {
  return <article className="article-card">
    <div className="article-card-top"><span className="category-pill">{article.category}</span><span className="read-time"><Clock3 size={14} />{article.read}</span></div>
    <h3><Link to={`/article/${article.slug}`}>{article.title}</Link></h3>
    <p>{article.excerpt}</p>
    <div className="article-card-bottom"><span>{article.date}</span><Link to={`/article/${article.slug}`} aria-label={`Read ${article.title}`}><ArrowUpRight size={19} /></Link></div>
  </article>
}