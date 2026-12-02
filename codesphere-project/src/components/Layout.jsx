import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Code2, Github, Linkedin, Mail } from 'lucide-react'

const navItems = [
  ['Home', '/'], ['Tutorials', '/tutorials'], ['Projects', '/projects'], ['About', '/about'], ['Contact', '/contact'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Code2 size={21} /></span>
          <span>Code<span>Sphere</span><small>LEARN · BUILD · GROW</small></span>
        </Link>
        <nav id="site-navigation" className={`main-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
          <Link className="nav-cta" to="/tutorials" onClick={() => setOpen(false)}>Explore tutorials <span>↗</span></Link>
        </nav>
        <button type="button" className="mobile-toggle" aria-label="Toggle navigation" aria-controls="site-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Code2 size={21} /></span><span>Code<span>Sphere</span><small>LEARN · BUILD · GROW</small></span></Link><p className="footer-about">Practical guides and project ideas to help you grow as a web developer.</p><div className="socials"><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="mailto:hello@codesphere.example" aria-label="Email"><Mail /></a></div></div>
        <div><h4>Explore</h4><Link to="/tutorials">All tutorials</Link><Link to="/category/react">React</Link><Link to="/category/javascript">JavaScript</Link><Link to="/projects">Projects</Link></div>
        <div><h4>CodeSphere</h4><Link to="/about">About us</Link><Link to="/contact">Contact</Link><Link to="/privacy-policy">Privacy policy</Link><Link to="/terms">Terms & conditions</Link><Link to="/disclaimer">Disclaimer</Link></div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} CodeSphere. Built for curious minds.</div>
    </footer>
  )
}

export function PageShell({ children }) {
  return <><Header /><main>{children}</main><Footer /></>
}