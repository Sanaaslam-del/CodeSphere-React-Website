// import { Link, useLocation, useParams } from 'react-router-dom'
// import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Clock3 } from 'lucide-react'
// import { articles } from '../data/articles'
// import ArticleCard from '../components/ArticleCard'
// import usePageMeta from '../hooks/usePageMeta'

// export default function Article() {
//   const { slug } = useParams()
//   const location = useLocation()
//   const article = articles.find(item => item.slug === slug)
//   const canonicalUrl = new URL(location.pathname, window.location.origin).href
//   usePageMeta(
//     article ? `${article.title} | CodeSphere` : 'Article not found | CodeSphere',
//     article?.excerpt || 'The requested CodeSphere tutorial could not be found.',
//     article ? {
//       type: 'article',
//       publishedTime: new Date(article.date).toISOString(),
//       structuredData: {
//         '@context': 'https://schema.org',
//         '@type': 'Article',
//         headline: article.title,
//         description: article.excerpt,
//         datePublished: new Date(article.date).toISOString(),
//         mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
//         publisher: { '@type': 'Organization', name: 'CodeSphere' },
//       },
//     } : { robots: 'noindex, nofollow' },
//   )

//   if (!article) {
//     return <div className="page-wrap"><div className="container narrow not-found">
//       <span className="eyebrow">TUTORIAL NOT FOUND</span>
//       <h1>This article is unavailable.</h1>
//       <p>It may have moved, or the link may be incorrect.</p>
//       <Link className="button button-primary" to="/tutorials">Browse tutorials <ArrowRight size={17} /></Link>
//     </div></div>
//   }

//   const related = [
//     ...articles.filter(item => item.category === article.category && item.slug !== article.slug),
//     ...articles.filter(item => item.category !== article.category),
//   ].slice(0, 3)

//   return <div className="page-wrap">
//     <article className="article-layout">
//       <Link className="back-link" to="/tutorials"><ArrowLeft size={16} /> Back to tutorials</Link>
//       <header className="article-header">
//         <span className="category-pill">{article.category}</span>
//         <h1>{article.title}</h1>
//         <p>{article.excerpt}</p>
//         <div className="article-meta">
//           <span><CalendarDays size={15} />{article.date}</span>
//           <span><Clock3 size={15} />{article.read}</span>
//           <span><BookOpen size={15} />{article.level}</span>
//         </div>
//       </header>

//       <div className="article-body">
//         {article.sections.length > 2 && <nav className="article-toc" aria-label="On this page">
//           <strong>On this page</strong>
//           <ol>{article.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
//         </nav>}
//         {article.sections.map(section => <section id={section.id} key={section.id} aria-labelledby={`${section.id}-heading`}>
//           <h2 id={`${section.id}-heading`}>{section.title}</h2>
//           {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
//           {section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
//           {section.code && <div className="code-example">
//             <div className="code-example-header"><span>{section.code.language}</span><span>Example</span></div>
//             <pre><code>{section.code.value}</code></pre>
//           </div>}
//         </section>)}
//         {article.references?.length > 0 && <aside className="article-references" aria-labelledby="references-heading">
//           <h2 id="references-heading">Official further reading</h2>
//           <ul>{article.references.map(reference => <li key={reference.url}>
//             <a href={reference.url} target="_blank" rel="noreferrer">{reference.title}</a>
//           </li>)}</ul>
//         </aside>}
//         {article.exercise && <aside className="article-practice" aria-labelledby="practice-heading">
//           <h2 id="practice-heading">Try it yourself</h2>
//           <p>{article.exercise.prompt}</p>
//           <ul>{article.exercise.checks.map(check => <li key={check}>{check}</li>)}</ul>
//         </aside>}
//         <div className="article-end">
//           <h2>Keep learning, one step at a time.</h2>
//           <p>Explore more practical guides in the CodeSphere tutorial library.</p>
//           <Link className="button button-primary" to="/tutorials">More tutorials <ArrowRight size={17} /></Link>
//         </div>
//       </div>
//     </article>
//     <section className="related-section" aria-labelledby="related-heading">
//       <div className="container">
//         <div className="section-heading">
//           <div><span className="eyebrow">KEEP EXPLORING</span><h2 id="related-heading">Related tutorials</h2></div>
//           <Link className="text-link" to="/tutorials">All tutorials <ArrowRight size={17} /></Link>
//         </div>
//         <div className="article-grid">{related.map(item => <ArticleCard key={item.slug} article={item} />)}</div>
//       </div>
//     </section>
//   </div>
// }

import { Fragment } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Clock3 } from 'lucide-react'
import { articles } from '../data/articles'
import ArticleCard from '../components/ArticleCard'
import usePageMeta from '../hooks/usePageMeta'
// ads code
import AdSlot from '../components/AdSlot'

export default function Article() {
  const { slug } = useParams()
  const location = useLocation()
  const article = articles.find(item => item.slug === slug)
  const canonicalUrl = new URL(location.pathname, window.location.origin).href
  usePageMeta(
    article ? `${article.title} | CodeSphere` : 'Article not found | CodeSphere',
    article?.excerpt || 'The requested CodeSphere tutorial could not be found.',
    article ? {
      type: 'article',
      publishedTime: new Date(article.date).toISOString(),
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.excerpt,
        datePublished: new Date(article.date).toISOString(),
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
        publisher: { '@type': 'Organization', name: 'CodeSphere' },
      },
    } : { robots: 'noindex, nofollow' },
  )

  if (!article) {
    return <div className="page-wrap"><div className="container narrow not-found">
      <span className="eyebrow">TUTORIAL NOT FOUND</span>
      <h1>This article is unavailable.</h1>
      <p>It may have moved, or the link may be incorrect.</p>
      <Link className="button button-primary" to="/tutorials">Browse tutorials <ArrowRight size={17} /></Link>
    </div></div>
  }

  const related = [
    ...articles.filter(item => item.category === article.category && item.slug !== article.slug),
    ...articles.filter(item => item.category !== article.category),
  ].slice(0, 3)

  return <div className="page-wrap">
    <article className="article-layout">
      <Link className="back-link" to="/tutorials"><ArrowLeft size={16} /> Back to tutorials</Link>
      <header className="article-header">
        <span className="category-pill">{article.category}</span>
        <h1>{article.title}</h1>
        <p>{article.excerpt}</p>
        <div className="article-meta">
          <span><CalendarDays size={15} />{article.date}</span>
          <span><Clock3 size={15} />{article.read}</span>
          <span><BookOpen size={15} />{article.level}</span>
        </div>
      </header>

      <div className="article-body">
        {article.sections.length > 2 && <nav className="article-toc" aria-label="On this page">
          <strong>On this page</strong>
          <ol>{article.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol>
        </nav>}
        {article.sections.map((section, i) => <Fragment key={section.id}><section id={section.id} aria-labelledby={`${section.id}-heading`}>
          <h2 id={`${section.id}-heading`}>{section.title}</h2>
          {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
          {section.code && <div className="code-example">
            <div className="code-example-header"><span>{section.code.language}</span><span>Example</span></div>
            <pre><code>{section.code.value}</code></pre>
          </div>}
        </section>{i === 1 && <AdSlot size="banner" title="In-article Ad" />}</Fragment>)}
        {article.references?.length > 0 && <aside className="article-references" aria-labelledby="references-heading">
          <h2 id="references-heading">Official further reading</h2>
          <ul>{article.references.map(reference => <li key={reference.url}>
            <a href={reference.url} target="_blank" rel="noreferrer">{reference.title}</a>
          </li>)}</ul>
        </aside>}
        {article.exercise && <aside className="article-practice" aria-labelledby="practice-heading">
          <h2 id="practice-heading">Try it yourself</h2>
          <p>{article.exercise.prompt}</p>
          <ul>{article.exercise.checks.map(check => <li key={check}>{check}</li>)}</ul>
        </aside>}
        <div className="article-end">
          <h2>Keep learning, one step at a time.</h2>
          <p>Explore more practical guides in the CodeSphere tutorial library.</p>
          <Link className="button button-primary" to="/tutorials">More tutorials <ArrowRight size={17} /></Link>
        </div>
      </div>
    </article>
    {/* ads code */}
    <div className="container"><AdSlot size="banner" title="Your Ad Here" /></div>
    <section className="related-section" aria-labelledby="related-heading">
      <div className="container">
        <div className="section-heading">
          <div><span className="eyebrow">KEEP EXPLORING</span><h2 id="related-heading">Related tutorials</h2></div>
          <Link className="text-link" to="/tutorials">All tutorials <ArrowRight size={17} /></Link>
        </div>
        <div className="article-grid">{related.map(item => <ArticleCard key={item.slug} article={item} />)}</div>
      </div>
    </section>
  </div>
}