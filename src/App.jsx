import { useState, useEffect, useRef } from 'react'
import './App.css'

// Navigation Component
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__container">
        <div className="nav__logo" onClick={() => scrollToSection('hero')}>
          <div className="nav__logo-icon">
            <svg viewBox="0 0 40 40" fill="none">
              <path d="M8 14 L20 8 L32 14 L32 17 L8 17 Z" fill="currentColor"/>
              <rect x="10" y="19" width="5" height="14" fill="currentColor" opacity="0.7"/>
              <rect x="17.5" y="19" width="5" height="14" fill="currentColor" opacity="0.7"/>
              <rect x="25" y="19" width="5" height="14" fill="currentColor" opacity="0.7"/>
              <rect x="8" y="34" width="24" height="2" fill="#B45309"/>
            </svg>
          </div>
          <span className="nav__logo-text">Tailored<br/>Construction</span>
        </div>

        <button
          className={`nav__mobile-toggle ${mobileMenuOpen ? 'active' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav__links ${mobileMenuOpen ? 'nav__links--open' : ''}`}>
          <li><button onClick={() => scrollToSection('about')}>About</button></li>
          <li><button onClick={() => scrollToSection('services')}>Services</button></li>
          <li><button onClick={() => scrollToSection('process')}>Process</button></li>
          <li><button onClick={() => scrollToSection('projects')}>Projects</button></li>
          <li><button onClick={() => scrollToSection('contact')} className="nav__cta">Get in Touch</button></li>
        </ul>
      </div>
    </nav>
  )
}

// Hero Section
function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__grid-bg"></div>
      <div className="hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            Construction Consultancy Excellence
          </div>
          <h1 className="hero__title">
            Precision Planning.<br/>
            <span className="hero__title-accent">Measured Results.</span>
          </h1>
          <p className="hero__subtitle">
            Bespoke construction consultancy services in Gloucestershire.
            From quantity surveying to project management, we bring your
            projects in on time and within budget.
          </p>
          <div className="hero__ctas">
            <button className="btn btn--primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Discuss Your Project
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="btn btn--secondary" onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
              Our Services
            </button>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">20+</span>
              <span className="hero__stat-label">Years Experience</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">100%</span>
              <span className="hero__stat-label">Bespoke Approach</span>
            </div>
            <div className="hero__stat-divider"></div>
            <div className="hero__stat">
              <span className="hero__stat-number">On Time</span>
              <span className="hero__stat-label">& Within Budget</span>
            </div>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__visual-frame">
            <div className="hero__visual-inner">
              <div className="hero__blueprint">
                <div className="hero__blueprint-grid"></div>
                <div className="hero__blueprint-element hero__blueprint-element--1"></div>
                <div className="hero__blueprint-element hero__blueprint-element--2"></div>
                <div className="hero__blueprint-element hero__blueprint-element--3"></div>
                <div className="hero__blueprint-marker hero__blueprint-marker--1">
                  <span>QS</span>
                </div>
                <div className="hero__blueprint-marker hero__blueprint-marker--2">
                  <span>PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hero__scroll-indicator">
        <span>Scroll to explore</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  )
}

// About Section
function About() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className={`about ${isVisible ? 'about--visible' : ''}`} ref={sectionRef}>
      <div className="about__container">
        <div className="about__image">
          <div className="about__image-frame">
            <div className="about__image-placeholder">
              <svg viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="45" r="25" fill="#0D9488" opacity="0.3"/>
                <path d="M30 95 Q60 70 90 95" stroke="#0D9488" strokeWidth="3" fill="none"/>
                <rect x="20" y="20" width="80" height="80" rx="8" stroke="#1E293B" strokeWidth="2" fill="none" strokeDasharray="4 4"/>
              </svg>
              <span>Steffan Bartlett</span>
              <span className="about__image-role">Managing Director</span>
            </div>
          </div>
          <div className="about__experience-badge">
            <span className="about__experience-number">20+</span>
            <span className="about__experience-text">Years in<br/>Construction</span>
          </div>
        </div>
        <div className="about__content">
          <div className="about__label">About Us</div>
          <h2 className="about__title">
            A Bespoke Approach to<br/>
            <span>Construction Consultancy</span>
          </h2>
          <p className="about__text">
            Tailored Construction (Cheltenham) Limited provides professional and
            comprehensive construction consultancy services, offering cost control
            and project management to domestic and commercial clients throughout
            Gloucestershire and beyond.
          </p>
          <p className="about__text">
            Led by Steffan Bartlett, with over 20 years of industry experience,
            we offer guidance, advice and support on a wide range of projects—from
            small extensions through to larger commercial and residential developments.
          </p>
          <div className="about__features">
            <div className="about__feature">
              <div className="about__feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <div className="about__feature-text">
                <strong>Client Representative</strong>
                <span>Working as your Employer's Agent</span>
              </div>
            </div>
            <div className="about__feature">
              <div className="about__feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="7" height="9"/>
                  <rect x="14" y="3" width="7" height="5"/>
                  <rect x="14" y="12" width="7" height="9"/>
                  <rect x="3" y="16" width="7" height="5"/>
                </svg>
              </div>
              <div className="about__feature-text">
                <strong>Contractor Support</strong>
                <span>Commercial management for builders</span>
              </div>
            </div>
            <div className="about__feature">
              <div className="about__feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div className="about__feature-text">
                <strong>Property Owners</strong>
                <span>Direct consultancy services</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Services Section
function Services() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const services = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 7h6M9 11h6M9 15h4"/>
          <rect x="4" y="3" width="16" height="18" rx="2"/>
          <path d="M4 9h16"/>
        </svg>
      ),
      title: 'Quantity Surveying',
      description: 'Expert cost control and management throughout your project lifecycle. We ensure every pound is accounted for.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      ),
      title: 'Project Management',
      description: 'Full project oversight from inception to completion. We coordinate all parties to deliver on time and on budget.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 21h18M5 21V7l8-4 8 4v14"/>
          <path d="M9 21v-6h6v6"/>
          <path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01"/>
        </svg>
      ),
      title: 'Client Representative',
      description: 'Acting as your Employer\'s Agent, we protect your interests and ensure contractors deliver to specification.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
          <rect x="8" y="2" width="8" height="4" rx="1"/>
          <path d="M12 11v6M9 14h6"/>
        </svg>
      ),
      title: 'Cost Control',
      description: 'Rigorous budget management and forecasting. We identify savings and prevent cost overruns before they happen.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
      ),
      title: 'Health & Safety',
      description: 'Comprehensive H&S consultancy ensuring your project meets all regulatory requirements and industry standards.'
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      ),
      title: 'Commercial Management',
      description: 'Supporting main contractors and sub-contractors with commercial operations and contract administration.'
    }
  ]

  return (
    <section id="services" className={`services ${isVisible ? 'services--visible' : ''}`} ref={sectionRef}>
      <div className="services__container">
        <div className="services__header">
          <div className="services__label">Our Services</div>
          <h2 className="services__title">
            Comprehensive Construction<br/>
            <span>Consultancy Services</span>
          </h2>
          <p className="services__subtitle">
            Whether you're a property owner, main contractor, or specialist sub-contractor,
            our 20+ years of experience allows us to provide a tailored service to suit all requirements.
          </p>
        </div>
        <div className="services__grid">
          {services.map((service, index) => (
            <div className="service-card" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-card__icon">
                {service.icon}
              </div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__description">{service.description}</p>
              <div className="service-card__accent"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Process Section
function Process() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      number: '01',
      title: 'Initial Consultation',
      description: 'We meet to understand your project requirements, constraints, and objectives. Every project starts with listening.'
    },
    {
      number: '02',
      title: 'Scope & Planning',
      description: 'We define the scope of works, establish budgets, and create a detailed project plan tailored to your needs.'
    },
    {
      number: '03',
      title: 'Execution & Oversight',
      description: 'Active management throughout construction. Regular site visits, progress reports, and cost monitoring.'
    },
    {
      number: '04',
      title: 'Completion & Handover',
      description: 'Final inspections, snagging, and formal handover. We ensure everything is completed to specification.'
    }
  ]

  return (
    <section id="process" className={`process ${isVisible ? 'process--visible' : ''}`} ref={sectionRef}>
      <div className="process__container">
        <div className="process__header">
          <div className="process__label">How We Work</div>
          <h2 className="process__title">
            A Structured Approach to<br/>
            <span>Delivering Excellence</span>
          </h2>
        </div>
        <div className="process__steps">
          {steps.map((step, index) => (
            <div className="process-step" key={index} style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="process-step__number">{step.number}</div>
              <div className="process-step__content">
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__description">{step.description}</p>
              </div>
              {index < steps.length - 1 && <div className="process-step__connector"></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonial Section
function Testimonial() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`testimonial ${isVisible ? 'testimonial--visible' : ''}`} ref={sectionRef}>
      <div className="testimonial__container">
        <div className="testimonial__quote-mark">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.956.76-3.022.66-1.065 1.515-1.867 2.558-2.403L9.373 5c-.8.396-1.56.898-2.26 1.505-.71.607-1.34 1.305-1.9 2.094s-.98 1.68-1.25 2.69-.346 2.04-.217 3.1c.168 1.4.62 2.52 1.356 3.35.735.84 1.652 1.26 2.748 1.26.965 0 1.766-.29 2.4-.878.628-.576.94-1.365.94-2.368l.002.003zm9.124 0c0-.88-.23-1.618-.69-2.217-.326-.42-.77-.692-1.327-.817-.56-.124-1.074-.13-1.54-.022-.16-.94.09-1.95.75-3.02.66-1.06 1.514-1.86 2.557-2.4L18.49 5c-.8.396-1.555.898-2.26 1.505-.708.607-1.34 1.305-1.894 2.094-.556.79-.97 1.68-1.24 2.69-.273 1-.345 2.04-.217 3.1.165 1.4.615 2.52 1.35 3.35.732.833 1.646 1.25 2.742 1.25.967 0 1.768-.29 2.402-.876.627-.576.942-1.365.942-2.368v.01z"/>
          </svg>
        </div>
        <blockquote className="testimonial__text">
          It is not easy to find a cost effective and reliable quantity surveyor,
          but in Tailored Construction you get this and much more. Their attention
          to detail is faultless, communication is superb and the manner in which
          they manage the projects bringing them in on time and within budget is excellent.
        </blockquote>
        <div className="testimonial__author">
          <div className="testimonial__author-avatar">
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="15" r="8" fill="#0D9488" opacity="0.5"/>
              <path d="M8 35 Q20 25 32 35" fill="#0D9488" opacity="0.3"/>
            </svg>
          </div>
          <div className="testimonial__author-info">
            <span className="testimonial__author-name">Satisfied Client</span>
            <span className="testimonial__author-project">Gloucestershire Project</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Projects Section
function Projects() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const projectTypes = [
    {
      title: 'Residential Extensions',
      description: 'From single-storey extensions to complete home renovations',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 24L24 8L42 24V42H6V24Z"/>
          <rect x="18" y="28" width="12" height="14"/>
          <rect x="12" y="18" width="6" height="6"/>
          <rect x="30" y="18" width="6" height="6"/>
        </svg>
      )
    },
    {
      title: 'New Build Developments',
      description: 'Project management for new residential and commercial builds',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="8" y="12" width="32" height="32"/>
          <path d="M8 20H40"/>
          <path d="M8 28H40"/>
          <path d="M8 36H40"/>
          <path d="M16 12V44"/>
          <path d="M24 12V44"/>
          <path d="M32 12V44"/>
          <path d="M24 4V12"/>
        </svg>
      )
    },
    {
      title: 'Commercial Projects',
      description: 'Office fit-outs, retail spaces, and commercial refurbishments',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="6" y="16" width="16" height="28"/>
          <rect x="26" y="8" width="16" height="36"/>
          <path d="M10 22H18M10 28H18M10 34H18M10 40H18"/>
          <path d="M30 14H38M30 20H38M30 26H38M30 32H38M30 38H38"/>
        </svg>
      )
    },
    {
      title: 'Refurbishment Works',
      description: 'Breathing new life into existing properties with careful planning',
      icon: (
        <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="24" cy="24" r="18"/>
          <path d="M24 12V24L32 28"/>
          <path d="M16 8L12 4M32 8L36 4"/>
        </svg>
      )
    }
  ]

  return (
    <section id="projects" className={`projects ${isVisible ? 'projects--visible' : ''}`} ref={sectionRef}>
      <div className="projects__container">
        <div className="projects__header">
          <div className="projects__label">Project Types</div>
          <h2 className="projects__title">
            From Small Extensions to<br/>
            <span>Large Developments</span>
          </h2>
          <p className="projects__subtitle">
            Our experience spans the full spectrum of construction projects.
            Whatever the scale, we bring the same attention to detail and commitment to excellence.
          </p>
        </div>
        <div className="projects__grid">
          {projectTypes.map((project, index) => (
            <div className="project-card" key={index} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="project-card__icon">
                {project.icon}
              </div>
              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__description">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section
function Contact() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your enquiry. We will be in touch shortly.')
  }

  return (
    <section id="contact" className={`contact ${isVisible ? 'contact--visible' : ''}`} ref={sectionRef}>
      <div className="contact__container">
        <div className="contact__info">
          <div className="contact__label">Get in Touch</div>
          <h2 className="contact__title">
            Let's Discuss<br/>
            <span>Your Project</span>
          </h2>
          <p className="contact__text">
            Whether you're planning a small extension or a major development,
            we're here to help. Get in touch for a no-obligation consultation.
          </p>
          <div className="contact__methods">
            <a href="tel:+441234567890" className="contact__method">
              <div className="contact__method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div className="contact__method-text">
                <span className="contact__method-label">Call Us</span>
                <span className="contact__method-value">01234 567 890</span>
              </div>
            </a>
            <a href="mailto:info@tailoredconstruction.co.uk" className="contact__method">
              <div className="contact__method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div className="contact__method-text">
                <span className="contact__method-label">Email Us</span>
                <span className="contact__method-value">info@tailoredconstruction.co.uk</span>
              </div>
            </a>
            <div className="contact__method">
              <div className="contact__method-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div className="contact__method-text">
                <span className="contact__method-label">Location</span>
                <span className="contact__method-value">Gloucestershire, England</span>
              </div>
            </div>
          </div>
        </div>
        <div className="contact__form-wrapper">
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="projectType">Project Type</label>
              <select
                id="projectType"
                value={formData.projectType}
                onChange={(e) => setFormData({...formData, projectType: e.target.value})}
              >
                <option value="">Select a project type</option>
                <option value="residential">Residential Extension</option>
                <option value="newbuild">New Build</option>
                <option value="commercial">Commercial Project</option>
                <option value="refurbishment">Refurbishment</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Project Details</label>
              <textarea
                id="message"
                rows="4"
                placeholder="Tell us about your project..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>
            <button type="submit" className="btn btn--primary btn--full">
              Send Enquiry
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__main">
          <div className="footer__brand">
            <div className="footer__logo">
              <svg viewBox="0 0 40 40" fill="none">
                <path d="M8 14 L20 8 L32 14 L32 17 L8 17 Z" fill="currentColor"/>
                <rect x="10" y="19" width="5" height="14" fill="currentColor" opacity="0.7"/>
                <rect x="17.5" y="19" width="5" height="14" fill="currentColor" opacity="0.7"/>
                <rect x="25" y="19" width="5" height="14" fill="currentColor" opacity="0.7"/>
                <rect x="8" y="34" width="24" height="2" fill="#B45309"/>
              </svg>
              <span>Tailored Construction</span>
            </div>
            <p className="footer__tagline">
              Construction consultancy excellence.<br/>
              Precision planning. Measured results.
            </p>
          </div>
          <div className="footer__links">
            <div className="footer__column">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Quantity Surveying</a></li>
                <li><a href="#services">Project Management</a></li>
                <li><a href="#services">Cost Control</a></li>
                <li><a href="#services">Health & Safety</a></li>
              </ul>
            </div>
            <div className="footer__column">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#process">Our Process</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Tailored Construction (Cheltenham) Ltd. All rights reserved.</p>
          <p className="footer__company-number">Company No. 09635382</p>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  return (
    <div className="app">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Process />
      <Testimonial />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
