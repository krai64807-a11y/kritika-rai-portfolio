import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Terminal, Database, Layers3, Send, CheckCircle2 } from 'lucide-react';
import { profile, projects, skills } from './config';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ loading: false, message: '', error: false });

  const closeMenu = () => setMenuOpen(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submitContact(e) {
    e.preventDefault();
    setStatus({ loading: true, message: '', error: false });
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not send your message.');
      setForm({ name: '', email: '', message: '' });
      setStatus({ loading: false, message: 'Message sent! Thanks for reaching out.', error: false });
    } catch (err) {
      setStatus({ loading: false, message: err.message || 'Something went wrong. Please try again.', error: true });
    }
  }

  return (
    <>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">K.</span><span>kritika<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'Skills', 'Projects', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, I'M KRITIKA RAI</p>
            <h1>Building ideas<br/>into <span className="gradient-text">digital reality.</span></h1>
            <p className="hero-description">I'm a <strong>Full Stack Developer</strong> who enjoys crafting engaging interfaces and building the systems that power them.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-ghost" href="#contact">Get in touch <Mail size={16}/></a>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18}/></a>
              <span className="social-caption">LET'S CONNECT</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Decorative developer illustration">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="hero-glow" />
            <div className="code-card">
              <div className="code-top"><span/><span/><span/><small>developer.js</small></div>
              <div className="code-lines">
                <p><i>01</i> <b>const</b> <em>developer</em> = {'{'}</p>
                <p><i>02</i> &nbsp; name: <strong>'Kritika'</strong>,</p>
                <p><i>03</i> &nbsp; passion: <strong>'building'</strong>,</p>
                <p><i>04</i> &nbsp; stack: [<strong>'MERN'</strong>],</p>
                <p><i>05</i> &nbsp; curious: <b>true</b></p>
                <p><i>06</i> {'}'}</p>
                <p><i>07</i> <span className="code-comment">// always learning ✨</span></p>
              </div>
              <div className="code-footer"><span className="live-dot"/> Available for new challenges</div>
            </div>
            <div className="float-chip chip-react"><Code2 size={17}/> React</div>
            <div className="float-chip chip-node"><Terminal size={17}/> Node.js</div>
            <div className="float-chip chip-db"><Database size={17}/> MongoDB</div>
            <div className="sparkle sparkle-one">✳</div><div className="sparkle sparkle-two">✦</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        </section>

        <section className="section-wrap section-block" id="about">
          <div className="section-heading"><p className="eyebrow">01 / ABOUT ME</p><h2>Curious mind.<br/><span className="gradient-text">Builder's heart.</span></h2></div>
          <div className="about-content">
            <p className="about-lead">I love turning complex problems into simple, useful experiences.</p>
            <p className="muted">My interests span frontend development, backend engineering, databases, and AI-powered ideas. I enjoy learning by building, improving through feedback, and creating products that solve real problems.</p>
            <div className="about-note"><Sparkles size={19}/><span>Always exploring. Always creating. Always growing.</span></div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <div className="section-heading"><p className="eyebrow">02 / TOOLKIT</p><h2>Things I work <span className="gradient-text">with.</span></h2><p className="muted heading-note">A growing toolkit for building complete digital products.</p></div>
          <div className="skills-grid">
            {skills.map((skill, index) => <article className="skill-card" key={skill.group}>
              <div className={`skill-icon skill-icon-${index}`}><Layers3 size={21}/></div><h3>{skill.group}</h3>
              <div className="tag-list">{skill.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <div className="section-heading project-heading"><div><p className="eyebrow">03 / SELECTED WORK</p><h2>Ideas made <span className="gradient-text">real.</span></h2></div><span className="project-count">01 PROJECT</span></div>
          <div className="projects-grid">
            {projects.map(project => <article className={`project-card ${project.featured ? 'featured' : ''}`} key={project.name}>
              <div className="project-visual">
                <div className="project-visual-orb"/><div className="project-window">
                  <div className="window-bar"><span/><span/><span/></div>
                  <div className="window-content"><div className="window-line wide"/><div className="window-line"/><div className="window-boxes"><span/><span/><span/></div><div className="window-line short"/></div>
                </div>
                <span className="project-number">{project.number}</span>
              </div>
              <div className="project-info"><p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p className="muted">{project.description}</p>
                <div className="tag-list">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
                <div className="project-links">
                  {project.live ? <a href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a> : <span className="link-pending">Live demo link to be added</span>}
                  {project.code ? <a href={project.code} target="_blank" rel="noreferrer">Source code <Github size={15}/></a> : <span className="link-pending">GitHub link to be added</span>}
                </div>
              </div>
            </article>)}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="contact-copy"><p className="eyebrow">04 / GET IN TOUCH</p><h2>Have a project<br/>in <span className="gradient-text">mind?</span></h2><p className="muted">Have an opportunity, an idea, or just want to say hello? My inbox is open.</p>
              <a className="email-link" href={`mailto:${profile.email}`}><Mail size={18}/>{profile.email}<ArrowUpRight size={16}/></a>
              <div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a></div>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              <h3>Send a message <Send size={18}/></h3>
              <label>Your name<input name="name" value={form.name} onChange={update} placeholder="What should I call you?" required minLength="2"/></label>
              <label>Your email<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label>
              <label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell me a little about it..." required minLength="10" rows="4"/></label>
              <button className="button button-primary submit-button" disabled={status.loading}>{status.loading ? 'Sending...' : 'Send message'} <Send size={16}/></button>
              {status.message && <p className={status.error ? 'form-status error' : 'form-status'}>{!status.error && <CheckCircle2 size={16}/>} {status.message}</p>}
            </form>
          </div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">K.</span><span>kritika<span className="brand-dot">.</span></span></a><p>Designed & built with curiosity by Kritika Rai © {new Date().getFullYear()}</p><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </>
  );
}

export default App;
