import { useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Code2, Download, Github, Layers3, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { experience, profile, projects, resumes, skills, type Project, type ProjectImage } from '@/data'

const navigation = [['work', 'Work'], ['experience', 'Experience'], ['skills', 'Skills'], ['about', 'About'], ['contact', 'Contact']]
function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>
}
function ProjectMedia({ image, title }: { image?: ProjectImage; title: string }) {
  const [failed, setFailed] = useState(false)
  return image && !failed
    ? <img src={image.src} alt={image.alt} loading="lazy" decoding="async" width="1200" height="800" onError={() => setFailed(true)} />
    : <div className="media-fallback"><Code2 aria-hidden="true" size={36} /><span>{title}</span><small>{image ? 'Image unavailable' : 'Project overview'}</small></div>
}
function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return <article id={`project-${project.id}`} className={`project ${project.featured ? 'project-featured' : 'project-compact'}`}>
    {(project.featured || project.cover) && <div className="project-cover"><ProjectMedia key={project.cover?.src ?? project.id} image={project.cover} title={project.title} /></div>}
    <div className="project-body">
      <div className="project-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
      <h3>{project.title}</h3><p>{project.description}</p><Tags items={project.tech} />

      <div className="project-links">{project.internal && <span className="internal-label">Internal company project</span>}
        {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Visit application <ArrowUpRight size={16} aria-hidden="true" /></a>}
        {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">Source code <Github size={16} aria-hidden="true" /></a>}
      </div>
    </div>
      <details className="project-details">
        <summary><span>Explore project<span className="sr-only">: {project.title}</span></span><ChevronDown size={17} aria-hidden="true" /></summary>
        <div className="project-expanded"><div className="contribution-copy"><h4>My contribution</h4><p>{project.contribution}</p>
          <ul className="contribution-list">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div>
          {!!project.gallery?.length && <div className="gallery">{project.gallery.map(image => <figure key={image.src}><div className="gallery-image"><ProjectMedia key={image.src} image={image} title={image.title} /></div><figcaption><h4>{image.title}</h4><p>{image.description}</p></figcaption></figure>)}</div>}
        </div>
      </details>
  </article>
}
function SectionHeading({ number, label, title, description }: { number: string; label: string; title: string; description?: string }) {
  return <div className="section-heading"><p className="eyebrow"><span>{number}</span> / {label}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>
}
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const featured = projects.filter(project => project.featured)
  const additional = projects.filter(project => !project.featured)
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header" onKeyDown={event => { if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus() } }}>
      <div className="container header-inner"><a href="#home" className="wordmark" aria-label="Rance Rios home">rance<span className="red-dot">.</span><span className="wordmark-suffix">dev</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <a className="header-contact" href={`mailto:${profile.email}`}>Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a>
        <button ref={menuButton} className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
      <nav id="mobile-menu" className="mobile-nav container" aria-label="Mobile navigation" hidden={!menuOpen}>{navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
    </header>
    <main id="main">
      <section id="home" className="hero container">
        <div className="hero-copy"><p className="eyebrow availability"><span className="status-dot" /> Open to entry-level opportunities</p>
          <h1>Rance Kayron<br />Rios<span className="blue-dot">.</span></h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="hero-description">I build business applications, connect APIs and databases, and work on the systems that keep them running.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDown size={17} aria-hidden="true" /></a><a className="button button-outline" href="#resume"><Download size={17} aria-hidden="true" />Download resume</a></div>
          <p className="hero-location"><MapPin size={15} aria-hidden="true" />{profile.location}<span>BS IT · Class of 2027</span></p>
        </div>
        <div className="system-panel" aria-label="My focus spans interfaces, backend APIs, relational data, and container tooling">
          <div className="system-panel-top"><span className="mono">MY DEVELOPMENT TOOLKIT</span><span className="panel-marker" /></div>
          <p className="system-title">The application.<br /><span>And everything around it.</span></p>
          <div className="system-stack">{[
            ['01', 'Interface', 'Vue · React · TypeScript'], ['02', 'Application', 'Python · FastAPI · Node.js'], ['03', 'Data', 'SQL · MySQL · SQLAlchemy'], ['04', 'Environment', 'Docker · Podman'],
          ].map(([number, title, tools]) => <div className="stack-row" key={number}><span className="stack-number">{number}</span><div><strong>{title}</strong><span>{tools}</span></div><ArrowUpRight size={18} aria-hidden="true" /></div>)}</div>
          <div className="panel-footer"><span className="red-dot">●</span> Learning next: Linux & Apache Airflow</div>
        </div>
        <div className="hero-footnote"><span>Currently contributing at <strong>FMC Research Solutions Inc.</strong></span><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" />Rxnceeee <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </section>
      <section id="work" className="section work-section"><div className="container"><SectionHeading number="01" label="Selected work" title="Applications with a practical purpose." description="Business systems and academic projects, with a closer look at the parts I worked on." />
        <div className="featured-projects">{featured.map((project, index) => <ProjectEntry key={project.id} project={project} index={index} />)}</div>
        <div className="additional-heading"><h3>More from my workbench</h3><span className="mono">ACADEMIC PROJECTS</span></div>
        <div className="additional-projects">{additional.map((project, index) => <ProjectEntry key={project.id} project={project} index={index + featured.length} />)}</div>
      </div></section>
      <section id="experience" className="section container"><SectionHeading number="02" label="Experience" title="Learning through real work." />
        <div className="experience-layout"><div className="experience-company"><p className="eyebrow">MAY 2026 — PRESENT</p><h3>FMC Research<br />Solutions Inc.</h3><p>Mandaluyong City, Philippines</p><div className="timeline"><p><span />Software Developer Intern<small>May – August 2026 · Required OJT</small></p><p><span />Volunteer IT Contributor<small>Continued after completing OJT</small></p></div></div>
          <div className="experience-contributions"><h3>Software development & application support</h3><ul>{experience.map(item => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul></div>
        </div>
      </section>
      <section id="skills" className="section skills-section"><div className="container"><SectionHeading number="03" label="Technical skills" title="Tools I put to work." description="Full-stack development experience, with a growing interest in application operations." />
        <div className="skill-grid">{skills.map((group, index) => <div className="skill-group" key={group.title}><span className="skill-number">0{index + 1}</span><h3>{group.title}</h3><p>{group.note}</p><Tags items={group.items} /></div>)}</div>
        <div className="learning-grid"><div><p className="eyebrow">CONTRIBUTION-LEVEL EXPOSURE</p><h3>Observability & audit logging</h3><p>Contributed to application monitoring and audit logging using OpenTelemetry, Elasticsearch, and Kibana.</p></div><div><p className="eyebrow"><span className="red-dot">●</span> BASIC FAMILIARITY</p><h3>Linux & Apache Airflow</h3><p>Building familiarity with Linux environments and workflow orchestration as I explore DevOps.</p></div></div>
      </div></section>
      <section id="about" className="section container"><div className="about-layout"><div><SectionHeading number="04" label="About" title="Curious about the whole system." /><div className="about-copy"><p>I’m Rance Kayron L. Rios, a fourth-year Information Technology student. I enjoy understanding how APIs connect to databases, where business logic belongs, and how applications run on servers.</p><p>After completing my internship at FMC Research Solutions Inc., I stayed on as a volunteer IT contributor. My work spans application development, integration, deployment, and troubleshooting.</p><p>I’m looking for junior backend development or entry-level DevOps opportunities where I can contribute, learn from other developers, and keep growing.</p></div></div>
        <div className="education"><p className="eyebrow">EDUCATION</p><h3>BS Information Technology</h3><p>Datamex College of Saint Adeline<br />Valenzuela Branch, Metro Manila</p><span className="education-date">Expected June 2027</span><div className="secondary-education"><h4>TVL – Programming Strand</h4><p>Panghulo National High School<br />With High Honors</p></div><div className="awards"><p className="eyebrow">RECOGNITION · MARCH 2025</p><p><strong>Champion · Gold</strong><span>C++ Structured Programming League</span></p><p><strong>2nd Place</strong><span>Database using MySQL CLI</span></p></div></div>
      </div></section>
      <section id="resume" className="resume-section"><div className="container resume-layout"><div><p className="eyebrow">TAKE A COPY</p><h2>A resume for the opportunity.</h2><p>My experience, tailored to the role you’re hiring for.</p></div><div className="resume-options">{resumes.map(resume => <div className="resume-option" key={resume.label}><a href={resume.pdf} download><Download size={18} aria-hidden="true" /><span>{resume.label}<small>Download PDF</small></span><ArrowDown size={18} aria-hidden="true" /></a><a className="docx-link" href={resume.docx} download>Word version<span className="sr-only"> — {resume.label}</span></a></div>)}</div></div></section>
      <section id="contact" className="contact-section"><div className="container"><p className="eyebrow">05 / GET IN TOUCH</p><div className="contact-heading"><h2>Let’s work<br />on what’s next<span className="red-dot">.</span></h2><div><p>Open to junior backend development<br />and entry-level DevOps opportunities.</p><a className="button contact-button" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={19} aria-hidden="true" /></a></div></div><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" />{profile.email}</a><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" />GitHub <ArrowUpRight size={15} aria-hidden="true" /></a><a href={`tel:${profile.phone}`}><Phone size={17} aria-hidden="true" />0963-621-3463</a></div></div></section>
    </main>
    <footer className="site-footer"><div className="container"><a href="#home" className="wordmark">rance<span className="red-dot">.</span>dev</a><p>© {new Date().getFullYear()} {profile.name}</p><span><Layers3 size={14} aria-hidden="true" /> React + TypeScript</span></div></footer>
  </>
}
