
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './App.css'

const services = [
  {
    number: '01',
    title: 'Website Development',
    description: 'Modern, responsive websites that help your business build a powerful online presence.',
    tag: 'WEB DESIGN'
  },
  {
    number: '02',
    title: 'Web Applications',
    description: 'Smart web applications designed to simplify operations and improve productivity.',
    tag: 'WEB APPS'
  },
  {
    number: '03',
    title: 'Business Solutions',
    description: 'Digital tools, dashboards and management systems built around your business needs.',
    tag: 'DIGITAL TOOLS'
  }
]

const projects = [
  {
    type: 'FULL-STACK SHOWCASE',
    name: 'The Urban Plate',
    description: 'A responsive restaurant website with online reservation enquiries, a Spring Boot REST API, MySQL storage and a password-protected admin dashboard.',
    number: '01',
    stack: ['React', 'Spring Boot', 'Java', 'MySQL'],
    status: 'Local Demo Available',
    url: 'http://localhost:5174/'
  },
  {
    type: 'CONCEPT PROJECT',
    name: 'Business Dashboard',
    description: 'A clean dashboard concept for managing everyday business operations.',
    number: '02',
    stack: ['React', 'UI Design']
  },
  {
    type: 'CONCEPT PROJECT',
    name: 'E-commerce Store',
    description: 'A stylish online shopping experience with a customer-first design.',
    number: '03',
    stack: ['Web Design', 'Frontend']
  }
]

const process = [
  ['01', 'Discover', 'We understand your goals and requirements.'],
  ['02', 'Design', 'We plan a clear and thoughtful experience.'],
  ['03', 'Develop', 'We build, test and refine your solution.'],
  ['04', 'Deliver', 'We launch and support your project.']
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    business_name: '',
    service: '',
    message: ''
  })

  const [formStatus, setFormStatus] = useState('idle')
  const [formError, setFormError] = useState('')

  const closeMenu = () => setMenuOpen(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setFormError('')

    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!publicKey) {
      setFormStatus('error')
      setFormError('Email configuration is missing. Please try again later.')
      return
    }

    setFormStatus('sending')

    try {
      await emailjs.send(
        'service_2pk1hnr',
        'template_t8besdm',
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          business_name: formData.business_name,
          service: formData.service,
          message: formData.message
        },
        publicKey
      )

      setFormStatus('success')
      setFormData({
        from_name: '',
        from_email: '',
        business_name: '',
        service: '',
        message: ''
      })
    } catch (error) {
      console.error('EmailJS submission error:', error)
      setFormStatus('error')
      setFormError(
        'We could not send your enquiry. Please try again or email us directly.'
      )
    }
  }

  const openProject = (project) => {
    if (project.url) {
      window.open(project.url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon">N</span>
          <span>NextGen<span className="brand-light">.</span></span>
        </a>

        <div className={`nav-links ${menuOpen ? 'menu-open' : ''}`}>
          {[
            ['Home', '#home'],
            ['Services', '#services'],
            ['Our Work', '#work'],
            ['About', '#about']
          ].map(([label, link]) => (
            <a href={link} key={label} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-cta" onClick={closeMenu}>
          Let's Talk <span>↗</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              DIGITAL SOLUTIONS STUDIO
            </div>

            <h1>
              We build digital
              <br />
              experiences that
              <br />
              <span className="gradient-text">move businesses.</span>
            </h1>

            <p className="hero-description">
              We help ambitious businesses grow with modern websites,
              powerful web applications and thoughtful digital solutions.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="primary-button">
                Start a Project <span>↗</span>
              </a>
              <a href="#work" className="secondary-button">
                Explore Our Work <span>↓</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="status-dot"></span>
              Based in Coimbatore. Working worldwide.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="visual-card">
              <div className="visual-top">
                <span>OUR APPROACH</span>
                <span className="visual-live">● LIVE IDEAS</span>
              </div>

              <div className="visual-symbol">N.</div>
              <div className="visual-line"></div>

              <div className="visual-bottom">
                <div>
                  <span className="visual-label">CREATIVITY</span>
                  <strong>Without limits.</strong>
                </div>
                <div>
                  <span className="visual-label">TECHNOLOGY</span>
                  <strong>With purpose.</strong>
                </div>
              </div>
            </div>

            <div className="floating-card">
              <span>✳</span> Ideas into impact.
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <span>DESIGN</span>
          <span>DEVELOPMENT</span>
          <span>INNOVATION</span>
          <span>GROWTH</span>
        </section>

        <section className="section content-section" id="services">
          <div className="section-heading">
            <div>
              <div className="eyebrow">WHAT WE DO</div>
              <h2>
                Digital solutions.
                <br />
                <span className="muted-text">Real possibilities.</span>
              </h2>
            </div>
            <p>
              From your first website to powerful business tools, we turn
              ideas into practical digital experiences.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="card-top">
                  <span>{service.number}</span>
                  <span>↗</span>
                </div>
                <div className="service-tag">{service.tag}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section content-section work-section" id="work">
          <div className="section-heading">
            <div>
              <div className="eyebrow">SELECTED WORK</div>
              <h2>
                Ideas we're
                <br />
                <span className="muted-text">bringing to life.</span>
              </h2>
            </div>
            <p>
              A look at a full-stack project we have built, alongside concepts
              that show the experiences we can create for businesses.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className="project-card"
                key={project.number}
                onClick={() => openProject(project)}
                onKeyDown={(event) => {
                  if (
                    project.url &&
                    (event.key === 'Enter' || event.key === ' ')
                  ) {
                    event.preventDefault()
                    openProject(project)
                  }
                }}
                role={project.url ? 'link' : undefined}
                tabIndex={project.url ? 0 : undefined}
                aria-label={
                  project.url
                    ? `View ${project.name} website`
                    : undefined
                }
                style={
                  project.url
                    ? { cursor: 'pointer' }
                    : undefined
                }
              >
                <div className={`project-art art-${project.number}`}>
                  <span className="art-number">{project.number}</span>
                  <span className="art-symbol">N.</span>
                  <span className="art-caption">
                    {project.name === 'The Urban Plate'
                      ? 'THE URBAN PLATE'
                      : 'NEXTGEN STUDIO'}
                  </span>
                </div>

                <div className="project-info">
                  <div>
                    <span className="service-tag">{project.type}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>

                    {project.stack && (
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '7px',
                          marginTop: '14px'
                        }}
                      >
                        {project.stack.map((technology) => (
                          <span
                            key={technology}
                            style={{
                              border: '1px solid rgba(255,255,255,0.16)',
                              borderRadius: '20px',
                              padding: '5px 9px',
                              fontSize: '10px',
                              letterSpacing: '0.4px',
                              color: 'inherit'
                            }}
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    )}

                    {project.status && (
                      <p
                        style={{
                          marginTop: '12px',
                          fontSize: '11px',
                          opacity: 0.7
                        }}
                      >
                        {project.status}
                      </p>
                    )}
                  </div>
                  <span className="project-arrow" aria-hidden="true">↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section about-inner">
            <div>
              <div className="eyebrow">A LITTLE ABOUT US</div>
              <h2>
                Small team.
                <br />
                <span className="gradient-text">Big ambition.</span>
              </h2>
            </div>

            <div className="about-copy">
              <p>
                NextGen Web Studio is a growing digital solutions studio
                focused on helping businesses establish and strengthen
                their digital presence.
              </p>
              <p>
                We combine thoughtful design, modern technologies and
                a commitment to building solutions that serve real needs.
              </p>
              <a href="#contact" className="text-link">
                Let's build something together ↗
              </a>
            </div>
          </div>
        </section>

        <section className="section content-section">
          <div className="eyebrow">HOW WE WORK</div>
          <h2>
            From idea to <span className="muted-text">reality.</span>
          </h2>

          <div className="process-grid">
            {process.map(([number, title, description]) => (
              <div className="process-item" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section contact-inner">
            <div className="eyebrow">LET'S WORK TOGETHER</div>
            <h2>
              Tell us about
              <br />
              <span className="gradient-text">your project.</span>
            </h2>

            <p>
              Share your idea with us. We'll get back to you to discuss
              how we can help.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="from_name">Your Name *</label>
                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.from_name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="from_email">Email Address *</label>
                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.from_email}
                    onChange={handleChange}
                    required
                    maxLength={150}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="business_name">Business Name</label>
                <input
                  id="business_name"
                  name="business_name"
                  type="text"
                  placeholder="Your company or business name"
                  value={formData.business_name}
                  onChange={handleChange}
                  maxLength={150}
                />
              </div>

              <div className="form-group">
                <label htmlFor="service">What service do you need? *</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a service</option>
                  <option value="Website Development">Website Development</option>
                  <option value="Web Application">Web Application</option>
                  <option value="Business Management System">
                    Business Management System
                  </option>
                  <option value="Website Redesign">Website Redesign</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Tell us about your project *</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Describe your idea, requirements and goals..."
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                  maxLength={3000}
                />
              </div>

              <button
                type="submit"
                className="primary-button submit-button"
                disabled={formStatus === 'sending'}
              >
                {formStatus === 'sending'
                  ? 'Sending Enquiry...'
                  : 'Send Project Enquiry ↗'}
              </button>

              {formStatus === 'success' && (
                <p className="form-success" role="status">
                  Thank you! Your enquiry has been sent successfully.
                  We'll get back to you soon.
                </p>
              )}

              {formStatus === 'error' && (
                <p className="form-error" role="alert">
                  {formError}
                </p>
              )}
            </form>

            <span className="contact-note">
              Prefer email? Write to nextgen.webstudioteam@gmail.com
            </span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-icon">N</span>
          <span>NextGen<span className="brand-light">.</span></span>
        </a>
        <span>
          © {new Date().getFullYear()} NextGen Web Studio. Built with ambition.
        </span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
