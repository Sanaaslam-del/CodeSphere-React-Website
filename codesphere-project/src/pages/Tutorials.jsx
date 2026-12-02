import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { articles, categories } from '../data/articles'
import ArticleCard from '../components/ArticleCard'
import usePageMeta from '../hooks/usePageMeta'

export default function Tutorials() {
  usePageMeta('Frontend Tutorials | CodeSphere', 'Search practical HTML, CSS, JavaScript, React, Tailwind CSS and technology tutorials.')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const list = useMemo(() => articles.filter(a => (category === 'All' || a.category === category) && `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(query.toLowerCase())), [query, category])
  return <div className="page-wrap"><div className="container"><div className="page-heading"><span className="eyebrow">THE LEARNING LIBRARY</span><h1>Explore tutorials</h1><p>Step-by-step guides for the skills behind modern websites.</p></div>
    <div className="tutorial-toolbar"><label className="search-bar"><Search size={19} aria-hidden="true" /><input aria-label="Search tutorials" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by topic or keyword..." /></label><label className="filter-select"><SlidersHorizontal size={17} aria-hidden="true" /><select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}><option>All</option>{categories.map(c => <option key={c.slug}>{c.name}</option>)}</select></label></div>
    <p className="result-count" role="status">Showing {list.length} {list.length === 1 ? 'tutorial' : 'tutorials'}</p>
    <div className="article-grid">{list.map(a => <ArticleCard key={a.slug} article={a} />)}</div>
    {list.length === 0 && <div className="empty-state">No tutorials match your search. Try a different keyword or category.</div>}
  </div></div>
}