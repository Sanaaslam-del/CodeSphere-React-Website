import { useState } from 'react'
import { Mail, MapPin, Send, Target, HeartHandshake, BookOpen } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'

export function About() {
  usePageMeta('About CodeSphere | Learn, Build & Grow', 'Learn about CodeSphere, a practical learning space for frontend development and modern web technology.')
  return <div className="page-wrap"><div className="container narrow">
    <div className="page-heading"><span className="eyebrow">OUR STORY</span><h1>Making web development easier to learn.</h1><p>CodeSphere is a learning space for people who want to understand how the modern web is built.</p></div>
    <div className="prose-card">
      <h2>Why CodeSphere exists</h2>
      <p>Learning to code can feel overwhelming when concepts are scattered across many resources. CodeSphere brings beginner-friendly explanations, practical examples and project inspiration together in one place.</p>
      <h2>What you’ll find here</h2>
      <p>Our focus is frontend development: HTML, CSS, JavaScript, React and modern styling tools. We also explore useful technology topics and ways to practice your skills.</p>
      <div className="value-grid">
        <div><BookOpen aria-hidden="true" /><h3>Learn clearly</h3><p>Break concepts into understandable steps.</p></div>
        <div><Target aria-hidden="true" /><h3>Build with purpose</h3><p>Turn theory into practical projects.</p></div>
        <div><HeartHandshake aria-hidden="true" /><h3>Grow through practice</h3><p>Keep curiosity at the center of learning.</p></div>
      </div>
      <p><strong>Our promise:</strong> to keep learning resources useful, approachable and focused on real understanding.</p>
    </div>
  </div></div>
}

const initialForm = { name: '', email: '', subject: '', message: '' }

function validateContactForm(form) {
  const errors = {}
  const name = form.name.trim()
  const email = form.email.trim()
  const subject = form.subject.trim()
  const message = form.message.trim()

  if (name.length < 2) errors.name = 'Enter a name with at least 2 characters.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.'
  if (subject.length < 3) errors.subject = 'Enter a subject with at least 3 characters.'
  if (message.length < 10) errors.message = 'Please write at least 10 characters.'
  return errors
}

export function Contact() {
  usePageMeta('Contact CodeSphere | Get in Touch', 'Contact CodeSphere with a question, suggestion or tutorial idea. The form is a frontend-only demo.')
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const update = event => {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: undefined }))
    setSubmitted(false)
  }

  const submit = event => {
    event.preventDefault()
    const nextErrors = validateContactForm(form)
    setErrors(nextErrors)
    setSubmitted(false)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    setForm(current => ({
      name: current.name.trim(),
      email: current.email.trim(),
      subject: current.subject.trim(),
      message: current.message.trim(),
    }))
    setSubmitted(true)
  }

  const fieldProps = name => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange: update,
    required: true,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })

  return <div className="page-wrap"><div className="container">
    <div className="page-heading"><span className="eyebrow">GET IN TOUCH</span><h1>We’d love to hear from you.</h1><p>Have a question, suggestion or idea for a tutorial? Send us a message.</p></div>
    <div className="contact-grid">
      <aside className="contact-aside">
        <div className="contact-icon"><Mail aria-hidden="true" /></div>
        <h2>Let’s start a conversation</h2>
        <p>Use the form to share feedback or ask a question about CodeSphere.</p>
        <div className="contact-detail"><Mail size={18} aria-hidden="true" /><span>hello@codesphere.example</span></div>
        <div className="contact-detail"><MapPin size={18} aria-hidden="true" /><span>Online learning community</span></div>
        <p className="demo-note">Frontend demo only: this form validates your message in the browser. It does not send or save submissions.</p>
      </aside>
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="form-row">
          <label htmlFor="contact-name">Your name
            <input {...fieldProps('name')} autoComplete="name" placeholder="Enter your name" />
            {errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}
          </label>
          <label htmlFor="contact-email">Email address
            <input {...fieldProps('email')} type="email" autoComplete="email" placeholder="you@example.com" />
            {errors.email && <span className="field-error" id="contact-email-error">{errors.email}</span>}
          </label>
        </div>
        <label htmlFor="contact-subject">Subject
          <input {...fieldProps('subject')} placeholder="What is this about?" />
          {errors.subject && <span className="field-error" id="contact-subject-error">{errors.subject}</span>}
        </label>
        <label htmlFor="contact-message">Message
          <textarea {...fieldProps('message')} rows="6" placeholder="Write your message..." />
          {errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}
        </label>
        <button className="button button-primary" type="submit">Validate demo message <Send size={17} /></button>
        {submitted && <p className="success-message" role="status">Thanks, {form.name}. Your message passed the demo validation, but it was not sent or saved. Connect a backend to receive submissions.</p>}
      </form>
    </div>
  </div></div>
}

const legal = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy describes the information handled by the CodeSphere demo website.',
    sections: [
      ['Contact form', 'The contact form validates fields in your browser and displays a demo confirmation. This website does not send form submissions to a server or store them in a database. The values remain in page memory while you use the form.'],
      ['Cookies and analytics', 'The current website does not implement analytics, advertising, user accounts or intentional tracking cookies. Your browser or hosting provider may have its own technical behavior outside this site’s control.'],
      ['Fonts and external links', 'The stylesheet requests DM Sans and Manrope from Google Fonts, so your browser may contact Google to retrieve those font files. Footer links can also take you to GitHub or LinkedIn; those services have their own privacy practices.'],
      ['Changes to this policy', 'If the website later adds a backend, analytics, accounts or other data-handling features, this policy should be reviewed and updated before those features are published.'],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    intro: 'These terms apply to your use of the CodeSphere educational demo website.',
    sections: [
      ['Educational content', 'Tutorials and project ideas are provided for learning and practice. Examples may need adaptation and testing before you use them in your own application.'],
      ['Use of the website', 'Use the site lawfully and do not attempt to disrupt its operation. The contact form is a frontend demonstration and does not transmit or store messages.'],
      ['External links', 'Links to third-party websites are provided for convenience. CodeSphere does not control their content, services or privacy practices.'],
      ['Availability and updates', 'The site and its content may change as the project develops. These starter terms are general information and are not legal advice.'],
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    intro: 'Please understand the limits of educational information published on CodeSphere.',
    sections: [
      ['Learning material', 'CodeSphere shares general web-development tutorials and project ideas for educational purposes. Content is not a guarantee of a particular result.'],
      ['Examples and production use', 'Code snippets are learning examples, not a complete production review. Check assumptions, accessibility, security, dependencies and error handling before adapting them for a real application.'],
      ['External services', 'The website loads fonts from Google Fonts and links to external sites. Those services are operated independently and may change without CodeSphere’s control.'],
      ['Features not provided', 'The current demo does not include user accounts, a message-delivery backend, analytics or advertising. Do not rely on the contact form to send or retain a message.'],
    ],
  },
}

export function LegalPage({ type }) {
  const page = legal[type] || legal.disclaimer
  usePageMeta(`${page.title} | CodeSphere`, page.intro)
  return <div className="page-wrap"><div className="container narrow">
    <div className="page-heading"><span className="eyebrow">CODESPHERE POLICIES</span><h1>{page.title}</h1><p>{page.intro}</p></div>
    <div className="prose-card legal-content">
      <p className="legal-updated">Last updated: December 2, 2026</p>
      {page.sections.map(([heading, paragraph]) => <section key={heading}><h2>{heading}</h2><p>{paragraph}</p></section>)}
      <p><strong>Note:</strong> These general starter terms are not legal advice. Review them for your location and update them if the website’s actual features or data handling change.</p>
    </div>
  </div></div>
}
