import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Code2, Mail } from 'lucide-react'
import { postJson } from '../utils/api'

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

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setFeedback(null)
    setIsSubmitting(true)
    try {
      const result = await postJson('/api/newsletter/subscribe', { email, consent })
      setFeedback({ type: 'success', message: result.message })
      setEmail('')
      setConsent(false)
    } catch (error) {
      setFeedback({ type: 'error', message: error.message })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="newsletter-form" onSubmit={submit}>
      <h4>Get CodeSphere updates</h4>
      <label className="newsletter-email-label" htmlFor="newsletter-email">Email address</label>
      <div className="newsletter-input-row">
        <input
          id="newsletter-email"
          type="email"
          name="email"
          value={email}
          onChange={event => {
            setEmail(event.target.value)
            setFeedback(null)
          }}
          autoComplete="email"
          maxLength="254"
          placeholder="you@example.com"
          required
        />
        <button className="button button-primary" type="submit" disabled={isSubmitting || !consent}>
          {isSubmitting ? 'Joining...' : 'Subscribe'}
        </button>
      </div>
      <label className="newsletter-consent">
        <input
          type="checkbox"
          checked={consent}
          onChange={event => {
            setConsent(event.target.checked)
            setFeedback(null)
          }}
          required
        />
        <span>I agree to store my email for future CodeSphere newsletter updates. Emails are not currently sent.</span>
      </label>
      {feedback && <p className={feedback.type === 'success' ? 'newsletter-feedback' : 'newsletter-feedback is-error'} role={feedback.type === 'success' ? 'status' : 'alert'}>{feedback.message}</p>}
    </form>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Code2 size={21} /></span><span>Code<span>Sphere</span><small>LEARN · BUILD · GROW</small></span></Link><p className="footer-about">Practical guides and project ideas to help you grow as a web developer.</p><div className="socials"><Link to="/contact" aria-label="Contact CodeSphere"><Mail /></Link></div><NewsletterForm /></div>
        <div><h4>Explore</h4><Link to="/tutorials">All tutorials</Link><Link to="/category/react">React</Link><Link to="/category/javascript">JavaScript</Link><Link to="/projects">Projects</Link></div>
        <div><h4>CodeSphere</h4><Link to="/about">About us</Link><Link to="/contact">Contact</Link><Link to="/privacy-policy">Privacy policy</Link><Link to="/terms">Terms & conditions</Link><Link to="/disclaimer">Disclaimer</Link></div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} CodeSphere. Built for curious minds.</div>
    </footer>
  )
}

export function PageShell({ children }) {
  return <><a className="skip-link" href="#main-content">Skip to main content</a><Header /><main id="main-content" tabIndex="-1">{children}</main><Footer /></>
}