import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUp, BriefcaseBusiness, Check, Code2, Download,
  GraduationCap, Layers3, Mail, MapPin, Menu, Moon, Send,
  Sun, X,
} from 'lucide-react'
import { learning, profile, projects, skills } from './data/portfolio'

const navItems = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Certifications', 'Contact']

function GitHubLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

function LinkedInLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.47-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function App() {
  const reduceMotion = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [activeSection, setActiveSection] = useState('home')
  const [projectIndex, setProjectIndex] = useState<number | null>(null)
  const [showTop, setShowTop] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600)
      let current = 'home'
      navItems.forEach((item) => {
        const element = document.getElementById(item.toLowerCase())
        if (element && element.getBoundingClientRect().top <= 180) current = item.toLowerCase()
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
    setMenuOpen(false)
  }

  const downloadResume = () => {
    if (profile.resumeUrl) {
      const anchor = document.createElement('a')
      anchor.href = profile.resumeUrl
      anchor.download = 'Anjana-Magadum-Resume.pdf'
      anchor.click()
    } else {
      setFormStatus('Resume upload is pending. Add your PDF to resumeUrl in src/data/portfolio.ts.')
      scrollTo('contact')
    }
  }

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const subject = String(data.get('subject') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || !email || !subject || !message) {
      setFormStatus('Please complete every field.')
      return
    }
    if (!profile.email) {
      setFormStatus('Email service is not configured yet. The email address will be added when available.')
      return
    }
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`
    setFormStatus('Opening your email application.')
  }

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reduceMotion ? 0 : 0.65 },
  }

  return (
    <main>
      <nav className="navbar" aria-label="Primary navigation">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
          ANJANA<span>.DEV</span>
        </button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <button key={item} className={activeSection === item.toLowerCase() ? 'active' : ''} onClick={() => scrollTo(item.toLowerCase())}>
              {item}
            </button>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <button className="resume-button" onClick={downloadResume}><Download /> Resume</button>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="grid-overlay" />
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.8 }}>
          <div className="availability"><span /> Available for opportunities</div>
          <p className="eyebrow">Hello, I’m</p>
          <h1>Hi, I’m <span>{profile.name}</span></h1>
          <h2>{profile.headline}</h2>
          <p className="hero-description">
            I build responsive web applications, develop backend solutions, work with databases and APIs, and continuously explore new technologies to solve real-world problems.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => scrollTo('projects')}>Explore Projects <ArrowRight /></button>
            <button className="secondary-button" onClick={downloadResume}><Download /> Download Resume</button>
            <button className="text-button" onClick={() => scrollTo('contact')}>Let’s Connect</button>
          </div>
          <div className="social-row">
            {profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInLogo /></a> : <span aria-label="LinkedIn link pending"><LinkedInLogo /></span>}
            {profile.github ? <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubLogo /></a> : <span aria-label="GitHub link pending"><GitHubLogo /></span>}
            {profile.email ? <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a> : <span aria-label="Email pending"><Mail /></span>}
          </div>
        </motion.div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.9, delay: 0.15 }}>
          <div className="hero-portrait">
            <img src={profile.profilePhotoUrl} alt={`Profile portrait of ${profile.name}`} />
          </div>
          <div className="floating-card card-a"><Code2 /><div><b>Python</b><small>Programming</small></div></div>
          <div className="floating-card card-b"><Layers3 /><div><b>Full-Stack</b><small>Development</small></div></div>
        </motion.div>

        <button className="scroll-indicator" onClick={() => scrollTo('about')} aria-label="Scroll to about section">
          <span>SCROLL</span><ArrowDown />
        </button>
      </section>

      <section id="about" className="section">
        <motion.div className="section-heading" {...reveal}>
          <p>01 / About</p><h2>Building with purpose,<br /><span>learning without limits.</span></h2>
        </motion.div>
        <div className="about-grid">
          <motion.div className="about-card glass-card" {...reveal}>
            <p>{profile.introduction}</p>
            <p>I am interested in creating complete web applications, from interactive frontend interfaces to backend services and database management.</p>
            <button className="secondary-button" onClick={downloadResume}><Download /> Download Resume</button>
          </motion.div>
          <div className="highlight-grid">
            {[
              ['Full-Stack Development', 'Frontend to backend'],
              ['Python Programming', 'Practical software solutions'],
              ['Problem Solving', 'Data structures and logic'],
              ['Continuous Learning', 'Always exploring'],
            ].map(([title, text], index) => (
              <motion.div className="highlight-card glass-card" {...reveal} key={title} transition={{ duration: reduceMotion ? 0 : 0.55, delay: index * 0.08 }}>
                <span>0{index + 1}</span><h3>{title}</h3><p>{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <motion.div className="section-heading" {...reveal}>
          <p>02 / Skills</p><h2>My technical <span>toolkit.</span></h2>
        </motion.div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.article className="skill-card glass-card" {...reveal} key={skill.category} transition={{ duration: reduceMotion ? 0 : 0.55, delay: index * 0.05 }}>
              <div className="skill-top"><span>{String(index + 1).padStart(2, '0')}</span><small>{skill.level}</small></div>
              <h3>{skill.category}</h3>
              <div className="tag-list">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="experience" className="section">
        <motion.div className="section-heading" {...reveal}>
          <p>03 / Experience</p><h2>Learning through <span>real practice.</span></h2>
        </motion.div>
        <motion.div className="timeline glass-card" {...reveal}>
          <div className="timeline-marker"><BriefcaseBusiness /></div>
          <div className="timeline-content">
            <div className="timeline-meta"><span>Internship</span><small>Duration to be added</small></div>
            <h3>Intern / Full-Stack Development Learner</h3>
            <h4>Nighan2 Labs Pvt. Ltd.</h4>
            <p>During my internship journey, I have been developing my technical knowledge through practical programming exercises, full-stack development concepts, DSA practice, technical discussions, and real-world problem-solving activities.</p>
            <div className="tag-list"><span>Python</span><span>Full-Stack</span><span>DSA</span><span>Problem Solving</span></div>
          </div>
        </motion.div>
      </section>

      <section id="projects" className="section">
        <motion.div className="section-heading" {...reveal}>
          <p>04 / Projects</p><h2>Selected <span>work.</span></h2>
        </motion.div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article className="project-card glass-card" {...reveal} key={project.title} transition={{ duration: reduceMotion ? 0 : 0.55, delay: (index % 2) * 0.08 }}>
              <div className={`project-preview ${project.accent}`}>
                <div className="preview-browser"><i /><i /><i /></div>
                <div className="preview-code"><span /><span /><span /><span /></div>
                <small>0{index + 1}</small>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.technologies.slice(0, 4).map((tech) => <span key={tech}>{tech}</span>)}</div>
                <div className="project-actions">
                  <button onClick={() => setProjectIndex(index)}>View Details <ArrowRight /></button>
                  <span className="link-placeholder">GitHub pending</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="education" className="section">
        <motion.div className="section-heading" {...reveal}>
          <p>05 / Education</p><h2>Academic <span>foundation.</span></h2>
        </motion.div>
        <motion.div className="education-card glass-card" {...reveal}>
          <div className="education-icon"><GraduationCap /></div>
          <div><small>Currently pursuing · 5th Semester</small><h3>Bachelor of Computer Applications</h3><h4>{profile.college}</h4><p>Relevant subjects and academic achievements can be added here.</p></div>
          <span className="education-status">BCA</span>
        </motion.div>
      </section>

      <section id="certifications" className="section">
        <motion.div className="section-heading" {...reveal}>
          <p>06 / Certifications</p><h2>Continuous <span>growth.</span></h2>
        </motion.div>
        <motion.article className="certificate-card glass-card" {...reveal}>
          <div className="certificate-art"><span>AI</span><div className="certificate-ring" /></div>
          <div className="certificate-copy">
            <small>Certificate · Institution verified source pending</small>
            <h3>Python Machine Learning and AI Certification Course</h3>
            <p>{profile.college}</p>
            <div className="tag-list"><span>Python</span><span>AI & ML</span><span>Data Preprocessing</span><span>Regression</span><span>Clustering</span><span>Model Evaluation</span></div>
            <button className="secondary-button" disabled>Certificate pending upload</button>
          </div>
        </motion.article>
      </section>

      <section className="section coding-section">
        <motion.div className="section-heading" {...reveal}>
          <p>07 / Coding Journey</p><h2>Practice. Debug. <span>Improve.</span></h2>
        </motion.div>
        <div className="coding-grid">
          <motion.div className="terminal-card glass-card" {...reveal}>
            <div className="window-bar"><i /><i /><i /><span>dsa.py</span></div>
            <pre><code><span className="purple">def</span> two_sum(nums, target):
  seen = {'{}'}
  <span className="purple">for</span> i, value <span className="purple">in</span> enumerate(nums):
    need = target - value
    <span className="purple">if</span> need <span className="purple">in</span> seen:
      <span className="purple">return</span> [seen[need], i]
    seen[value] = i</code></pre>
          </motion.div>
          <motion.div className="practice-card glass-card" {...reveal}>
            <h3>Practice areas</h3>
            {['Arrays', 'Linked Lists', 'Two Sum', 'Add Two Numbers', 'Palindrome problems'].map((item) => (
              <div key={item}><Check /> <span>{item}</span><small>Practice</small></div>
            ))}
            <span className="link-placeholder">LeetCode profile pending</span>
          </motion.div>
        </div>
      </section>

      <section className="section learning-section">
        <motion.div className="section-heading" {...reveal}>
          <p>08 / Now Learning</p><h2>What I’m <span>exploring now.</span></h2>
        </motion.div>
        <div className="learning-grid">
          {learning.map((item, index) => (
            <motion.div className="learning-card glass-card" {...reveal} key={item} transition={{ duration: reduceMotion ? 0 : 0.5, delay: index * 0.04 }}>
              <span>0{(index % 9) + 1}</span><h3>{item}</h3><small>{index < 3 ? 'Currently Learning' : 'Exploring'}</small>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <motion.div className="section-heading" {...reveal}>
          <p>09 / Contact</p><h2>Let’s build something <span>amazing together.</span></h2>
        </motion.div>
        <div className="contact-grid">
          <motion.div className="contact-info" {...reveal}>
            <p>I’m always interested in connecting with developers, recruiters, and technology enthusiasts. Feel free to reach out for opportunities, collaboration, or technical discussions.</p>
            <div className="contact-detail"><MapPin /><div><small>Location</small><b>{profile.location}</b></div></div>
            <div className="contact-detail"><Mail /><div><small>Email</small><b>{profile.email || 'Not provided yet'}</b></div></div>
          </motion.div>
          <motion.form className="contact-form glass-card" onSubmit={submitContact} {...reveal} noValidate>
            <div className="form-row"><label>Full Name<input name="name" type="text" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@example.com" /></label></div>
            <label>Subject<input name="subject" type="text" required placeholder="What would you like to discuss?" /></label>
            <label>Message<textarea name="message" required rows={5} placeholder="Tell me about your project or opportunity..." /></label>
            <button className="primary-button" type="submit"><Send /> Send Message</button>
            {formStatus && <p className="form-status" role="status">{formStatus}</p>}
          </motion.form>
        </div>
      </section>

      <footer>
        <div className="footer-brand"><button className="brand" onClick={() => scrollTo('home')}>ANJANA<span>.DEV</span></button><p>Full-Stack Developer focused on responsive applications, practical solutions, and continuous learning.</p></div>
        <div><h3>Navigate</h3>{navItems.slice(0, 4).map((item) => <button key={item} onClick={() => scrollTo(item.toLowerCase())}>{item}</button>)}</div>
        <div><h3>Connect</h3>{profile.linkedin ? <a className="footer-social-link" href={profile.linkedin}><LinkedInLogo /> LinkedIn</a> : <span>LinkedIn pending</span>}{profile.github ? <a className="footer-social-link" href={profile.github}><GitHubLogo /> GitHub</a> : <span>GitHub pending</span>}{profile.email ? <a href={`mailto:${profile.email}`}>Email</a> : <span>Email pending</span>}</div>
        <div className="footer-bottom"><p>© {new Date().getFullYear()} Anjana Magadum</p><p>Designed and developed with passion, creativity, and code.</p></div>
      </footer>

      <AnimatePresence>
        {projectIndex !== null && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setProjectIndex(null)}>
            <motion.div className="project-modal glass-card" role="dialog" aria-modal="true" aria-label={projects[projectIndex].title} initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.96 }} onMouseDown={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setProjectIndex(null)} aria-label="Close project details"><X /></button>
              <small>Project 0{projectIndex + 1}</small><h2>{projects[projectIndex].title}</h2><p>{projects[projectIndex].description}</p>
              <h3>Problem</h3><p>A practical software challenge is addressed through a structured, maintainable application.</p>
              <h3>Solution</h3><p>This project organizes the required workflows and data into an accessible, responsive interface and backend.</p>
              <h3>Architecture & Technology</h3><div className="tag-list">{projects[projectIndex].technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <h3>Key Features</h3><ul>{projects[projectIndex].features.map((feature) => <li key={feature}><Check /> {feature}</li>)}</ul>
              <div className="modal-actions"><span className="link-placeholder">GitHub repository pending</span><span className="link-placeholder">Live demo pending</span></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTop && <motion.button className="back-to-top" onClick={() => scrollTo('home')} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} aria-label="Back to top"><ArrowUp /></motion.button>}
      </AnimatePresence>
    </main>
  )
}

export default App
