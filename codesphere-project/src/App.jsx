import { Link, Routes, Route } from 'react-router-dom'
import { PageShell } from './components/Layout'
import Home from './pages/Home'
import Tutorials from './pages/Tutorials'
import Category from './pages/Category'
import Article from './pages/Article'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import { About, Contact, LegalPage } from './pages/InfoPages'
import usePageMeta from './hooks/usePageMeta'

function NotFound() {
  usePageMeta('Page not found | CodeSphere', 'The requested CodeSphere page could not be found.', { robots: 'noindex, nofollow' })
  return <div className="page-wrap"><div className="container narrow not-found"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>This page wandered off.</h1><p>The page may have moved or the link may be incorrect.</p><Link className="button button-primary" to="/">Go to homepage</Link></div></div>
}

export default function App() {
  return <PageShell><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/tutorials" element={<Tutorials />} />
    <Route path="/category/:slug" element={<Category />} />
    <Route path="/article/:slug" element={<Article />} />
    <Route path="/projects/:slug" element={<ProjectDetail />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
    <Route path="/terms" element={<LegalPage type="terms" />} />
    <Route path="/disclaimer" element={<LegalPage type="disclaimer" />} />
    <Route path="*" element={<NotFound />} />
  </Routes></PageShell>
}