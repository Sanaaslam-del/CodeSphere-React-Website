import { useState } from 'react'
import { Mail, Send, Target, HeartHandshake, BookOpen } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta'
import { postJson } from '../utils/api'

export function About() {
  usePageMeta('About CodeSphere | Learn, Build & Grow', 'Learn about CodeSphere, a practical learning space for frontend development and modern web technology.')
  return <div className="page-wrap"><div className="container narrow">
    <div className="page-heading"><span className="eyebrow">OUR STORY</span><h1>Making web development easier to learn.</h1><p>CodeSphere is a learning space for people who want to understand how the modern web is built.</p></div>
    <div className="prose-card">
      <h2>Why CodeSphere exists</h2>
      <p>Learning to code can feel overwhelming when concepts are scattered across many resources. CodeSphere brings beginner-friendly explanations, practical examples and project inspiration together in one place.</p>
      <h2>What you’ll find here</h2>
      <p>Our focus is frontend development: HTML, CSS, JavaScript, React and modern styling tools. We also explore useful technology topics and ways to practice your skills.</p>
      <h2>How to use the tutorials</h2>
      <p>Start with a concept, try the example in a small project, then change one part and observe the result. Many guides include links to official documentation so you can check details against the source material.</p>
      <p>Examples are learning aids, not complete production systems. Review accessibility, security, error handling and current documentation before adapting them for a real project.</p>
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
  usePageMeta('Contact CodeSphere | Get in Touch', 'Contact CodeSphere with a question, suggestion or tutorial idea.')
  const [form, setForm] = useState(initialForm)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState({})
  const [feedback, setFeedback] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const update = event => {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: undefined }))
    setFeedback(null)
  }

  const submit = async event => {
    event.preventDefault()
    const nextErrors = validateContactForm(form)
    setErrors(nextErrors)
    setFeedback(null)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }
    const trimmedForm = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, value.trim()]),
    )
    const submission = { ...trimmedForm, website: honeypot.trim() }
    setForm(trimmedForm)
    setIsSubmitting(true)
    try {
      const result = await postJson('/api/contact', submission)
      setFeedback({ type: 'success', message: result.message })
      setForm(initialForm)
      setHoneypot('')
    } catch (error) {
      setFeedback({ type: 'error', message: error.message })
    } finally {
      setIsSubmitting(false)
    }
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
        <p className="demo-note">Your message is saved by the CodeSphere backend. Email notification depends on the site’s email configuration.</p>
      </aside>
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input id="contact-website" name="website" value={honeypot} onChange={event => setHoneypot(event.target.value)} tabIndex="-1" autoComplete="off" />
        </div>
        <div className="form-row">
          <label htmlFor="contact-name">Your name
            <input {...fieldProps('name')} autoComplete="name" maxLength="100" placeholder="Enter your name" />
            {errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}
          </label>
          <label htmlFor="contact-email">Email address
            <input {...fieldProps('email')} type="email" autoComplete="email" maxLength="254" placeholder="you@example.com" />
            {errors.email && <span className="field-error" id="contact-email-error">{errors.email}</span>}
          </label>
        </div>
        <label htmlFor="contact-subject">Subject
          <input {...fieldProps('subject')} maxLength="150" placeholder="What is this about?" />
          {errors.subject && <span className="field-error" id="contact-subject-error">{errors.subject}</span>}
        </label>
        <label htmlFor="contact-message">Message
          <textarea {...fieldProps('message')} rows="6" maxLength="5000" placeholder="Write your message..." />
          {errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}
        </label>
        <button className="button button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send message'} <Send size={17} /></button>
        {feedback && <p className={feedback.type === 'success' ? 'success-message' : 'error-message'} role={feedback.type === 'success' ? 'status' : 'alert'}>{feedback.message}</p>}
      </form>
    </div>
  </div></div>
}

const legal = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'This policy describes the information handled when you use CodeSphere and its forms.',
    sections: [
      ['Contact form', 'When you submit the contact form, your name, email address, subject and message are sent to the backend and used to respond to your inquiry. Production storage uses the configured MongoDB database; local development can use JSON files on the server. An administrator email notification is sent only when email delivery is configured. A saved message remains stored even if its notification fails.'],
      ['Newsletter', 'If you subscribe, your email address and the time you gave consent are stored for future CodeSphere newsletter updates. The current service records signups but does not send newsletter emails.'],
      ['Storage and retention', 'Contact messages and newsletter records remain in the configured backend storage until the site operator removes them. Hosting, database and email providers may process the information needed to operate the service. For a privacy question or data request, use the Contact page.'],
      ['Cookies and analytics', 'CodeSphere does not currently use analytics, advertising cookies or user accounts. The site loads fonts from Google Fonts, so your browser may contact Google to retrieve those font files. Your browser or hosting provider may also have technical behavior outside this site’s control.'],
      ['Advertising', 'CodeSphere does not currently display advertisements. If Google AdSense or another advertising service is enabled, Google and other vendors may use cookies or similar technologies to serve and measure ads based on visits to this or other sites. Before ads are served, this policy must identify the vendors actually in use and provide required privacy controls. Where law requires it, valid consent for cookies and personalized-ad data use must be obtained, recorded and revocable before those features are enabled. Visitors can review Google’s personalization controls and an industry opt-out resource below.', [
        { label: 'Google Ads Settings', url: 'https://adssettings.google.com/' },
        { label: 'AboutAds opt-out choices', url: 'https://www.aboutads.info/choices/' },
      ]],
      ['Changes to this policy', 'This policy may be updated when CodeSphere features or data-handling practices change. Review this page periodically for the current information.'],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    intro: 'These terms apply to your use of the CodeSphere educational website.',
    sections: [
      ['Educational content', 'Tutorials and project ideas are for general learning. Examples may be incomplete, need adaptation, or change as browser and framework versions change. Check current official documentation and test code before using it in a real project.'],
      ['Use of the website', 'Use the site lawfully and do not attempt to disrupt its operation, bypass rate limits or submit malicious material. Do not send passwords, payment details or other sensitive information through the contact form.'],
      ['Submissions and privacy', 'Contact messages are used to respond to inquiries and newsletter signups record the email and consent supplied. See the Privacy Policy for storage, retention and service-provider details.'],
      ['External links', 'Links to third-party websites are provided for convenience. CodeSphere does not control their content, services or privacy practices.'],
      ['Availability and updates', 'The site and its content may change or become temporarily unavailable as the project develops. These general terms are not legal advice and should be reviewed for the operator’s location before launch.'],
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    intro: 'Please understand the limits of educational information published on CodeSphere.',
    sections: [
      ['Learning material', 'CodeSphere shares general web-development tutorials and project ideas for educational purposes. Content is not a guarantee of a particular result.'],
      ['Examples and production use', 'Code snippets are learning examples, not a complete production review. Check assumptions, accessibility, security, dependencies and error handling before adapting them for a real application.'],
      ['External services', 'The website loads fonts from Google Fonts and links to external sites. Those services are operated independently and may change without CodeSphere’s control.'],
      ['Features not provided', 'The site does not provide user accounts, analytics or advertising at this time. Newsletter signup records your email and consent, but newsletter emails are not currently sent.'],
    ],
  },
}

export function LegalPage({ type }) {
  const page = legal[type] || legal.disclaimer
  usePageMeta(`${page.title} | CodeSphere`, page.intro)
  return <div className="page-wrap"><div className="container narrow">
    <div className="page-heading"><span className="eyebrow">CODESPHERE POLICIES</span><h1>{page.title}</h1><p>{page.intro}</p></div>
    <div className="prose-card legal-content">
      <p className="legal-updated">Last updated: December 3, 2026</p>
      {page.sections.map(([heading, paragraph, links]) => <section key={heading}><h2>{heading}</h2><p>{paragraph}{links?.map(link => <span key={link.url}>{' '}<a href={link.url} target="_blank" rel="noreferrer">{link.label}</a></span>)}</p></section>)}
      <p><strong>Note:</strong> These general starter terms are not legal advice. Review them for your location and update them if the website’s actual features or data handling change.</p>
    </div>
  </div></div>
}
