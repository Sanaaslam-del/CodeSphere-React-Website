// import { Link } from 'react-router-dom'
// import { ArrowRight, ArrowUpRight, BookOpen, Code2, Layers3, Sparkles, Search, Rocket, CheckCircle2 } from 'lucide-react'
// import { useState } from 'react'
// import { articles, categories } from '../data/articles'
// import ArticleCard from '../components/ArticleCard'
// import usePageMeta from '../hooks/usePageMeta'
// // ads code 
// import AdSlot from '../components/AdSlot'

// const icons = { 'HTML & CSS': Code2, JavaScript: Layers3, React: Rocket, 'Tailwind CSS': Sparkles, 'Frontend Projects': BookOpen, 'AI & Technology': Sparkles }

// export default function Home() {
//   const description = 'Practical tutorials, responsive frontend projects and thoughtful technology guides for learning modern web development.'
//   usePageMeta('CodeSphere | Learn, Build & Grow', description, {
//     structuredData: {
//       '@context': 'https://schema.org',
//       '@type': 'WebSite',
//       name: 'CodeSphere',
//       description,
//       url: window.location.origin,
//     },
//   })
//   const [query, setQuery] = useState('')
//   const filtered = articles.filter(a => `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(query.toLowerCase()))
//   return <>
//     <section className="hero">
//       <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
//       <div className="container hero-grid">
//         <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR JOURNEY INTO WEB DEVELOPMENT</div>
//           <h1>Learn to code.<br /><span>Build your future.</span></h1>
//           <p className="hero-lead">Clear tutorials, practical projects and thoughtful tech guides to help you become a confident developer.</p>
//           <div className="hero-actions"><Link className="button button-primary" to="/tutorials">Explore tutorials <ArrowRight size={18} /></Link><Link className="button button-ghost" to="/about">Discover CodeSphere</Link></div>
//           <div className="hero-proof"><span><CheckCircle2 size={16} /> Beginner friendly</span><span><CheckCircle2 size={16} /> Practical learning</span></div>
//         </div>
//         <div className="hero-visual"><div className="code-window"><div className="window-bar"><i /><i /><i /><span>your-next-project.jsx</span></div><div className="code-content"><div><b>01</b><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div><div><b>02</b>&nbsp;&nbsp; learn: <span className="code-green">'every day'</span>,</div><div><b>03</b>&nbsp;&nbsp; build: <span className="code-green">'real things'</span>,</div><div><b>04</b>&nbsp;&nbsp; grow: <span className="code-green">true</span>,</div><div><b>05</b>{'}'}</div><div className="code-space" /><div><b>06</b><span className="code-purple">export default</span> developer</div><div className="code-cursor">▌</div></div><div className="code-window-foot"><span><span className="status-dot" /> Ready to create</span><span>JavaScript · JSX</span></div></div><div className="floating-note note-top"><Sparkles size={17} /> Learn something new</div><div className="floating-note note-bottom"><Code2 size={17} /> Turn ideas into code</div></div>
//       </div>
//       <div className="container hero-stats"><div><strong>Learn</strong><span>Understand the fundamentals</span></div><div><strong>Build</strong><span>Practice with real projects</span></div><div><strong>Grow</strong><span>Keep improving every day</span></div></div>
//     </section>
//     <section className="section section-white"><div className="container"><div className="section-heading"><div><span className="eyebrow">FIND YOUR STARTING POINT</span><h2>Explore learning paths</h2><p>Pick a topic and take the next step in your development journey.</p></div><Link className="text-link" to="/tutorials">View all tutorials <ArrowUpRight size={17} /></Link></div>
//       <div className="category-grid">{categories.map(c => { const Icon = icons[c.name] || Code2; return <Link className="category-card" to={`/category/${c.slug}`} key={c.slug}><span className="category-icon"><Icon size={22} /></span><h3>{c.name}</h3><p>{c.description}</p><span className="category-arrow"><ArrowUpRight size={18} /></span></Link> })}</div>
//     </div></section>
//     <section className="section section-soft"><div className="container"><div className="section-heading"><div><span className="eyebrow">FRESH FROM THE BLOG</span><h2>Latest tutorials</h2><p>Useful explanations to help you learn by doing.</p></div><Link className="text-link" to="/tutorials">Browse the library <ArrowUpRight size={17} /></Link></div>
//       <div className="search-bar home-search"><Search size={19} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tutorials..." aria-label="Search tutorials" /></div>
//       <div className="article-grid" aria-live="polite">{filtered.slice(0, 3).map(a => <ArticleCard key={a.slug} article={a} />)}</div>
//       {filtered.length === 0 && <p className="empty-state">No tutorials found. Try another keyword.</p>}
//     </div></section>
//     <section className="section cta-section"><div className="container cta-box"><div><span className="eyebrow">SMALL STEPS. BIG PROGRESS.</span><h2>Your next idea deserves to be built.</h2><p>Explore practical project ideas and turn what you learn into something real.</p></div><Link className="button button-light" to="/projects">Explore projects <ArrowRight size={18} /></Link></div></section>
//   </>
// }

import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, Code2, Layers3, Sparkles, Search, Rocket, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { articles, categories } from '../data/articles'
import ArticleCard from '../components/ArticleCard'
import usePageMeta from '../hooks/usePageMeta'
// ads code 
import AdSlot from '../components/AdSlot'

const icons = { 'HTML & CSS': Code2, JavaScript: Layers3, React: Rocket, 'Tailwind CSS': Sparkles, 'Frontend Projects': BookOpen, 'AI & Technology': Sparkles }

export default function Home() {
  const description = 'Practical tutorials, responsive frontend projects and thoughtful technology guides for learning modern web development.'
  usePageMeta('CodeSphere | Learn, Build & Grow', description, {
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'CodeSphere',
      description,
      url: window.location.origin,
    },
  })
  const [query, setQuery] = useState('')
  const filtered = articles.filter(a => `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(query.toLowerCase()))
  return <>
    <section className="hero">
      <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
      <div className="container hero-grid">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" /> YOUR JOURNEY INTO WEB DEVELOPMENT</div>
          <h1>Learn to code.<br /><span>Build your future.</span></h1>
          <p className="hero-lead">Clear tutorials, practical projects and thoughtful tech guides to help you become a confident developer.</p>
          <div className="hero-actions"><Link className="button button-primary" to="/tutorials">Explore tutorials <ArrowRight size={18} /></Link><Link className="button button-ghost" to="/about">Discover CodeSphere</Link></div>
          <div className="hero-proof"><span><CheckCircle2 size={16} /> Beginner friendly</span><span><CheckCircle2 size={16} /> Practical learning</span></div>
        </div>
        <div className="hero-visual"><div className="code-window"><div className="window-bar"><i /><i /><i /><span>your-next-project.jsx</span></div><div className="code-content"><div><b>01</b><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div><div><b>02</b>&nbsp;&nbsp; learn: <span className="code-green">'every day'</span>,</div><div><b>03</b>&nbsp;&nbsp; build: <span className="code-green">'real things'</span>,</div><div><b>04</b>&nbsp;&nbsp; grow: <span className="code-green">true</span>,</div><div><b>05</b>{'}'}</div><div className="code-space" /><div><b>06</b><span className="code-purple">export default</span> developer</div><div className="code-cursor">▌</div></div><div className="code-window-foot"><span><span className="status-dot" /> Ready to create</span><span>JavaScript · JSX</span></div></div><div className="floating-note note-top"><Sparkles size={17} /> Learn something new</div><div className="floating-note note-bottom"><Code2 size={17} /> Turn ideas into code</div></div>
      </div>
      <div className="container hero-stats"><div><strong>Learn</strong><span>Understand the fundamentals</span></div><div><strong>Build</strong><span>Practice with real projects</span></div><div><strong>Grow</strong><span>Keep improving every day</span></div></div>
    </section>
    <section className="section section-white"><div className="container"><div className="section-heading"><div><span className="eyebrow">FIND YOUR STARTING POINT</span><h2>Explore learning paths</h2><p>Pick a topic and take the next step in your development journey.</p></div><Link className="text-link" to="/tutorials">View all tutorials <ArrowUpRight size={17} /></Link></div>
      <div className="category-grid">{categories.map(c => { const Icon = icons[c.name] || Code2; return <Link className="category-card" to={`/category/${c.slug}`} key={c.slug}><span className="category-icon"><Icon size={22} /></span><h3>{c.name}</h3><p>{c.description}</p><span className="category-arrow"><ArrowUpRight size={18} /></span></Link> })}</div>
    </div></section>
    <section className="section section-soft"><div className="container"><div className="section-heading"><div><span className="eyebrow">FRESH FROM THE BLOG</span><h2>Latest tutorials</h2><p>Useful explanations to help you learn by doing.</p></div><Link className="text-link" to="/tutorials">Browse the library <ArrowUpRight size={17} /></Link></div>
      <div className="search-bar home-search"><Search size={19} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tutorials..." aria-label="Search tutorials" /></div>
      <div className="article-grid" aria-live="polite">{filtered.slice(0, 3).map(a => <ArticleCard key={a.slug} article={a} />)}</div>
      {filtered.length === 0 && <p className="empty-state">No tutorials found. Try another keyword.</p>}
    </div></section>

    {/* ads code */}
    <div className="container"><AdSlot size="banner" title="Your Ad Here" /></div>

    <section className="section cta-section"><div className="container cta-box"><div><span className="eyebrow">SMALL STEPS. BIG PROGRESS.</span><h2>Your next idea deserves to be built.</h2><p>Explore practical project ideas and turn what you learn into something real.</p></div><Link className="button button-light" to="/projects">Explore projects <ArrowRight size={18} /></Link></div></section>
  </>
}