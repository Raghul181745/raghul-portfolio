import { useState, useEffect } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowDown, Menu, X, Code2, Server, Database, Brain, BarChart3, Cloud, ExternalLink, Award, GraduationCap, BookOpen, Briefcase, MapPin, CalendarDays, CheckCircle2, Cpu, Layers } from 'lucide-react'
import { links, nav, skills, projects, experience, certs } from './data.js'

const icons = { Code:Code2, Server, Database, Brain, Chart:BarChart3, Cloud }
const ext = { target:'_blank', rel:'noopener noreferrer' }

function Reveal({ children, className, delay = 0 }) {
  return <motion.div className={className} initial={{ opacity:0, y:18 }} whileInView={{ opacity:1, y:0 }}
    viewport={{ once:true, margin:'-60px' }} transition={{ duration:.55, delay, ease:'easeOut' }}>{children}</motion.div>
}
function Section({ id, title, intro, children }) {
  return <section id={id} className="section" aria-labelledby={id+'-h'}>
    <div className="wrap"><Reveal><h2 id={id+'-h'}>{title}</h2>{intro && <p className="lead">{intro}</p>}</Reveal>{children}</div></section>
}
const Tags = ({ items }) => <ul className="tags">{items.map(t => <li key={t}>{t}</li>)}</ul>

function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(window.scrollY > 20); f(); window.addEventListener('scroll', f, { passive:true }); return () => window.removeEventListener('scroll', f) }, [])
  return <header className={'nav' + (solid || open ? ' solid' : '')}>
    <div className="wrap nav-in">
      <a href="#top" className="logo" aria-label="Raghul G – back to top" onClick={() => setOpen(false)}>Raghul<span>.</span></a>
      <nav aria-label="Primary" className={'links' + (open ? ' open' : '')}>
        {nav.map(([id, l]) => <a key={id} href={'#'+id} onClick={() => setOpen(false)}>{l}</a>)}
      </nav>
      <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
    </div></header>
}

function Hero() {
  const chips = [[Code2,'Software Development'],[Cloud,'Cloud Computing'],[Brain,'AI & Machine Learning']]
  const up = i => ({ initial:{ opacity:0, y:22 }, animate:{ opacity:1, y:0 }, transition:{ duration:.7, delay:.12*i, ease:'easeOut' } })
  return <section id="top" className="hero">
    <div className="grid-bg" aria-hidden="true"/><div className="glow g1" aria-hidden="true"/><div className="glow g2" aria-hidden="true"/>
    <div className="wrap hero-in">
      <motion.p className="hello" {...up(0)}>Hello, I'm</motion.p>
      <motion.h1 {...up(1)}>Raghul G</motion.h1>
      <motion.p className="title" {...up(2)}>Software Developer | Cloud Computing | AI &amp; ML Enthusiast</motion.p>
      <motion.p className="intro" {...up(3)}>I'm a Computer Science graduate passionate about building practical software applications, backend systems, and intelligent solutions. I enjoy working with Python, REST APIs, cloud technologies, and machine learning to solve real-world problems.</motion.p>
      <motion.ul className="chips" {...up(4)}>{chips.map(([I, t]) => <li key={t}><I size={16}/>{t}</li>)}</motion.ul>
      <motion.div className="cta" {...up(5)}>
        <a className="btn primary" href="#projects"><ArrowDown size={18}/>Explore My Work</a>
        <a className="btn ghost" href="/Raghul_G_Resume.pdf" download="Raghul_G_Resume.pdf"><Download size={18}/>Download Resume</a>
      </motion.div>
      <motion.div className="social" {...up(6)}>
        <a href={links.github} aria-label="GitHub profile" {...ext}><Github size={20}/></a>
        <a href={links.linkedin} aria-label="LinkedIn profile" {...ext}><Linkedin size={20}/></a>
        <a href={'mailto:'+links.email} aria-label="Send an email"><Mail size={20}/></a>
      </motion.div>
    </div></section>
}

const About = () => <Section id="about" title="About me">
  <div className="about">
    <Reveal><p>I'm a 2026 B.E. Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning, with a CGPA of 8.99/10. I'm an entry-level developer who learns by building, and I've backed my coursework with three internships and hands-on projects.</p>
    <p>My internships cover Python backend development with FastAPI, MySQL and REST APIs, plus machine learning and data analytics work using Pandas, Matplotlib and scikit-learn. Outside of work experience, I've built projects ranging from an IPL analytics lab to a role-based ERP platform.</p>
    <p>I'm especially drawn to cloud computing and software engineering, and I'm looking for entry-level Graduate Trainee, Software Developer, Cloud and AI/ML roles where I can keep growing.</p></Reveal>
    <Reveal delay={.1} className="facts"><dl>
      <div><dt>Degree</dt><dd>B.E. CSE (AI &amp; ML)</dd></div><div><dt>Internships</dt><dd>3 completed</dd></div>
      <div><dt>Focus</dt><dd>Backend, Cloud, ML</dd></div><div><dt>Looking for</dt><dd>Entry-level roles</dd></div></dl></Reveal>
  </div></Section>

const Skills = () => <Section id="skills" title="Technical skills" intro="Tools and technologies I've used in internships and projects.">
  <div className="skill-grid">{skills.map(([ic, name, items], i) => { const I = icons[ic]; return <Reveal key={name} delay={i*.05} className="skill">
    <div className="skill-h"><I size={20}/><h3>{name}</h3></div><Tags items={items}/></Reveal> })}</div></Section>

function Visual({ big }) {
  return <div className={'visual' + (big ? ' big' : '')} aria-hidden="true">
    {big ? <><div className="bars">{[38,62,48,80,56,92,70].map((h,i) => <i key={i} style={{ height:h+'%', animationDelay:i*.12+'s' }}/>)}</div><span className="vl l1"/><span className="vl l2"/></>
    : <Layers size={26}/>}
  </div>
}
function Project({ p, i }) {
  return <Reveal delay={(i % 2) * .08} className={'project' + (p.featured ? ' featured' : '')}>
    <Visual big={p.featured}/>
    <div className="p-body">
      <div className="p-top">{p.featured && <span className="badge"><Cpu size={14}/>Main AI/ML project</span>}{p.year && <span className="yr">{p.year}</span>}</div>
      <h3>{p.name}</h3><p className="desc">{p.desc}</p>
      {p.tech.length > 0 && <Tags items={p.tech}/>}
      <ul className="feat">{p.features.map(f => <li key={f}><CheckCircle2 size={15}/>{f}</li>)}</ul>
      <a className="repo" href={p.repo} aria-label={`${p.name} on GitHub`} {...ext}><Github size={16}/>View on GitHub<ExternalLink size={14}/></a>
    </div></Reveal>
}
const Projects = () => <Section id="projects" title="Featured projects" intro="Academic and personal projects across analytics, machine learning and cloud-based backend development.">
  <div className="projects">{projects.map((p, i) => <Project key={p.name} p={p} i={i}/>)}</div></Section>

const Experience = () => <Section id="experience" title="Experience & internships" intro="Three internships across backend development, data science and machine learning.">
  <ol className="timeline">{experience.map((e, i) => <Reveal key={e.org} delay={i*.06}><li className="t-item">
    <span className="dot" aria-hidden="true"/>
    <div className="t-head"><div><h3>{e.role}</h3><p className="org"><Briefcase size={15}/>{e.org}</p></div>
      <p className="meta"><span><CalendarDays size={14}/>{e.date}</span><span><MapPin size={14}/>{e.loc}</span></p></div>
    <ul>{e.pts.map(p => <li key={p}>{p}</li>)}</ul></li></Reveal>)}</ol></Section>

const Research = () => <Section id="research" title="Research & publications">
  <Reveal><article className="pub"><BookOpen size={26}/><div>
    <span className="badge">Published Research Paper · Scopus Indexed Journal, 2026</span>
    <h3>ERP Management System Implementation in Educational Institutions</h3>
    <p>Cloud-based ERP Management System for Educational Institutions integrating Firebase and AWS to improve academic administration, attendance, timetable management, and secure role-based access.</p></div></article></Reveal></Section>

const Certs = () => <Section id="certifications" title="Certifications">
  <div className="cert-grid">{certs.map(([g, items], i) => <Reveal key={g} delay={i*.08} className="cert-group"><h3><Award size={18}/>{g}</h3>
    <ul>{items.map(c => <li key={c}>{c}</li>)}</ul></Reveal>)}</div></Section>

const Education = () => <Section id="education" title="Education">
  <Reveal><article className="edu"><GraduationCap size={28}/><div><h3>Bachelor of Engineering – Computer Science Engineering (AI &amp; ML)</h3>
    <p className="org">Academy of Maritime Education and Training (AMET), Chennai</p>
    <p className="meta"><span><CalendarDays size={14}/>August 2022 – June 2026</span></p></div>
    <div className="cgpa"><strong>8.99</strong><span>CGPA / 10</span></div></article></Reveal></Section>

const Contact = () => <Section id="contact" title="Let's connect">
  <Reveal><div className="contact"><p>I'm open to entry-level Graduate Trainee, Software Developer, Cloud and AI/ML opportunities. If you're a recruiter, hiring manager or fellow developer, I'd love to hear from you.</p>
    <a className="btn primary" href={'mailto:'+links.email}><Mail size={18}/>Email me</a>
    <ul className="c-links">
      <li><a href={'mailto:'+links.email}><Mail size={18}/>{links.email}</a></li>
      <li><a href={links.github} {...ext}><Github size={18}/>github.com/Raghul181745</a></li>
      <li><a href={links.linkedin} {...ext}><Linkedin size={18}/>LinkedIn profile</a></li></ul></div></Reveal></Section>

export default function App() {
  return <MotionConfig reducedMotion="user"><Header/><main><Hero/><About/><Skills/><Projects/><Experience/><Research/><Certs/><Education/><Contact/></main>
    <footer className="footer"><div className="wrap">Designed &amp; Built by Raghul G</div></footer></MotionConfig>
}
