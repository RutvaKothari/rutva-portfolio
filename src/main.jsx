import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  Download,
  ExternalLink
} from 'lucide-react';

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom';
import profilePhoto from './assets/Rutva Kothari Avtar.png';
import QuoraProject from './pages/QuoraProject';
import GameOfThronesProject from './pages/GameOfThronesProject';
import AccommodationProject from './pages/AccommodationProject';
import HospitalAutomationProject from './pages/HospitalAutomationProject';
import UnivariateAnalysisProject from './pages/UnivariateAnalysisProject';
import OllamaFunctionCallingProject from './pages/OllamaFunctionCallingProject';
import './styles.css';

// Add verified links and project details here when they are ready.
const profile = {
  email: 'rutvahkothari@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rutvakothari/',
  github: 'https://github.com/RutvaKothari',
  resume: '/Rutva Kothari Resume.pdf',
};

const skillGroups = [
  { title: 'Programming', items: ['Python', 'C', 'PHP', 'SQL'] },
  { title: 'AI & machine learning', items: ['Machine Learning fundamentals', 'Computer Vision', 'Deep Learning fundamentals', 'NLP', 'LLM fundamentals'] },
  { title: 'AI automation', items: ['n8n', 'AI agents', 'Workflow automation'] },
  { title: 'Development & integration', items: ['REST APIs', 'FastAPI', 'API integration'] },
  { title: 'Data & tools', items: ['Data processing', 'Data analysis', 'LangChain'] },
];

const interests = ['Agentic AI', 'LLM applications', 'Retrieval-Augmented Generation', 'NLP applications', 'Intelligent automation', 'Machine Learning applications'];

function SocialLink({ href, label, children }) {
  if (!href) return null;
  return <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];
  return <header className="site-header">
    <a className="wordmark" href="#home" aria-label="Rutva Kothari home">RK<span>.</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open}>{open ? <X size={21} /> : <Menu size={21} />}</button>
    <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let's connect <ArrowUpRight size={14} /></a>
    </nav>
  </header>;
}

function Hero() {
  return <section className="hero section-wrap" id="home">
    <div className="hero-copy">
      <p className="eyebrow"><span className="eyebrow-line" /> COMPUTER ENGINEERING · AI / ML</p>
      <h1>Curious by nature.<br /><em>Building with purpose.</em></h1>
      <p className="hero-name">I'm <strong>Rutva Kothari</strong>.</p>
      <p className="hero-role">Computer Engineering Student <span>·</span> Aspiring AI/ML Engineer</p>
      <p className="hero-description">Exploring Artificial Intelligence, Machine Learning and intelligent automation — and turning what I learn into practical, thoughtful projects.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a>
        <a className="text-link" href="#contact">Get in touch <ArrowDownRight size={16} /></a>
      </div>
      <div className="hero-note"><span className="note-dot" /> Currently learning, experimenting &amp; building</div>
    </div>
    <div className="hero-visual">
      <div className="photo-frame"><img src={profilePhoto} alt="Portrait of Rutva Kothari" /></div>
      <div className="photo-caption"><span>01 / A LITTLE INTRODUCTION</span><span>AHMEDABAD, INDIA</span></div>
      <div className="photo-accent" aria-hidden="true" />
    </div>
    <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={15} /></a>
  </section>;
}

function SectionHeading({ number, kicker, title, italic }) {
  return <div className="section-heading"><p className="section-index">{number} <span>—</span> {kicker}</p><h2>{title} <em>{italic}</em></h2></div>;
}

function About() {
  return <section className="about section-pad" id="about"><div className="section-wrap about-grid">
    <SectionHeading number="01" kicker="A LITTLE ABOUT ME" title="Learning with" italic="curiosity." />
    <div className="about-content">
      <p className="about-lead">I’m a Computer Engineering student at the beginning of my journey in AI and Machine Learning.</p>
      <p>I enjoy understanding how intelligent systems work, experimenting with emerging tools and building practical applications along the way. My interests span language technologies, data and automation — with a focus on learning by doing.</p>
      <p>I’m looking forward to growing through meaningful projects, collaboration and real-world problem solving.</p>
      <div className="about-foot"><span>OPEN TO LEARNING &amp; COLLABORATION</span><span className="tiny-rule" /></div>
    </div>
  </div></section>;
}

function Skills() {
  return <section className="skills section-pad" id="skills"><div className="section-wrap">
    <SectionHeading number="02" kicker="TOOLS & FOUNDATIONS" title="A growing set of" italic="skills." />
    <p className="section-intro">Technologies and concepts I have been learning and working with. This list reflects my current toolkit, not a claim of mastery.</p>
    <div className="skills-grid">{skillGroups.map((group, i) => <article className="skill-card" key={group.title}><span className="skill-number">0{i + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
  </div></section>;
}


const projects = [
  {
    number: "01",
    title: "Quora Duplicate Question Detection",
    category: "NLP · MACHINE LEARNING",
    description:
      "An end-to-end NLP pipeline designed to identify semantically duplicate questions. The project combines text preprocessing, exploratory data analysis and custom feature engineering to classify question pairs.",
    contributions: [
      "Performed text preprocessing and exploratory data analysis.",
      "Engineered 20+ custom features to capture question-pair similarities.",
      "Applied Bag-of-Words for text vectorization.",
      "Implemented Random Forest and XGBoost classifiers."
    ],
    technologies: [
      "Python", "NLP", "Bag-of-Words", "Feature Engineering",
      "Random Forest", "XGBoost"
    ],
    githubUrl: "",
    liveUrl: "",
    detailsUrl: "/projects/quora-duplicate-detection"
  },
  {
    number: "02",
    title: "Game of Thrones Character Explorer",
    category: "NLP · SIMILARITY ANALYSIS",
    description:
      "An interactive character recommendation system that finds the most similar Game of Thrones characters based on a selected character. Character information and images are retrieved through an external API.",
    contributions: [
      "Integrated an API to retrieve character details and images.",
      "Applied TF-IDF for text vectorization.",
      "Used cosine similarity to identify similar characters.",
      "Applied t-SNE for dimensionality reduction and visualisation."
    ],
    technologies: [
      "Python", "TF-IDF", "Cosine Similarity", "t-SNE", "API Integration"
    ],
    githubUrl: "",
    liveUrl: "",
    detailsUrl: "/projects/game-of-thrones",
  },
  {
    number: "03",
    title: "AI-Powered Student Accommodation Matcher",
    category: "AGENTIC AI · AUTOMATION",
    description:
      "An AI-powered accommodation discovery workflow that processes student preferences and requirements to identify and recommend suitable PGs, hostels and rental options.",
    contributions: [
      "Designed a form-based accommodation search workflow.",
      "Used an AI agent to evaluate user preferences and requirements.",
      "Integrated Google Sheets for accommodation data management.",
      "Automated the recommendation workflow using n8n."
    ],
    technologies: [
      "n8n", "AI Agents", "LLMs", "Prompt Engineering", "Google Sheets"
    ],
    githubUrl: "",
    liveUrl: "",
    detailsUrl: "/projects/accommodation"
  },
  {
    number: "04",
    title: "AI-Powered Hospital Receptionist Automation",
    category: "AGENTIC AI · WORKFLOW AUTOMATION",
    description:
      "An automated hospital enquiry and department-routing workflow that processes patient-submitted information and directs enquiries to the relevant hospital department.",
    contributions: [
      "Created a form-based patient information collection process.",
      "Used an AI agent to interpret submitted symptoms and identify the relevant department.",
      "Automated doctor notification emails.",
      "Integrated Google Sheets for backend record management."
    ],
    technologies: [
      "n8n", "AI Agents", "LLMs", "Google Sheets", "Gmail"
    ],
    githubUrl: "",
    liveUrl: "",
    detailsUrl: "/projects/hospital-automation"
  },
  {
    number: "05",
    title: "LLM-Based Function Calling with Ollama",
    category: "LLMs · PYTHON · TOOL CALLING",
    description:
      "A Python application demonstrating how an LLM can interpret natural-language requests, identify when an external function is required and invoke a Python addition function to perform mathematical operations.",
    contributions: [
      "Integrated a locally running LLM through Ollama.",
      "Implemented intent identification for user queries.",
      "Created a Python addition function as an external tool.",
      "Explored LLM-driven function selection and tool invocation."
    ],
    technologies: [
      "Python", "Ollama", "LLMs", "Function Calling", "Tool Integration"
    ],
    githubUrl: "",
    liveUrl: "",
    detailsUrl: "/projects/ollama-function-calling"
  },
  {
    number: "06",
    title: "Exploratory Data Analysis",
    subtitle: "Univariate Analysis & Automated Data Profiling",
    category: "DATA SCIENCE · DATA VISUALISATION",
    description:
      "A collection of data exploration exercises covering column-wise univariate analysis and interactive dataset exploration using D-Tale to investigate data quality, distributions and relationships.",
    contributions: [
      "Performed univariate analysis across individual dataset columns.",
      "Explored feature distributions using different graphs and plots.",
      "Examined missing values and duplicate records.",
      "Used D-Tale to explore correlation heatmaps, matrices and other visualisations."
    ],
    technologies: [
      "Python", "EDA", "Univariate Analysis", "D-Tale", "Data Visualisation"
    ],
    githubUrl: "",
    liveUrl: "",
    detailsUrl: "/projects/exploratory-data-analysis"
  }
];

function Projects() {
  return (
    <section className="projects section-pad" id="projects">
      <div className="section-wrap">

        <SectionHeading
          number="03"
          kicker="SELECTED WORK"
          title="Ideas into"
          italic="experiments."
        />

        <div className="projects-intro">
          <p>
            A collection of practical projects exploring machine learning,
            language technologies, intelligent systems and automation.
          </p>
          <span>06 SELECTED PROJECTS</span>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>

              <div className="project-number">
                {project.number}
              </div>

              <div className="project-content">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-details">
                  <h4>Key contributions</h4>

                  <ul>
                    {project.contributions.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span className="tech-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">

                  {project.detailsUrl && (
                    <a
                      href={project.detailsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Project Details <span>↗</span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub <span>↗</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo <span>↗</span>
                    </a>
                  )}

                  {!project.detailsUrl &&
                    !project.githubUrl &&
                    !project.liveUrl && (
                      <span className="project-link-pending">
                        Project details coming soon
                      </span>
                    )}

                </div>

              </div>

              <div className="project-index">
                {project.number} / 06
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}


function Exploring() {
  return <section className="exploring section-pad"><div className="section-wrap exploring-grid">
    <div><p className="section-index">04 <span>—</span> WHAT'S NEXT</p><h2>Always in the<br /><em>learning phase.</em></h2><p className="exploring-copy">A few areas I’m currently exploring, questioning and learning more about.</p></div>
    <div className="interest-list">{interests.map((item, i) => <div className="interest-row" key={item}><span>0{i + 1}</span><p>{item}</p><ArrowUpRight size={16} /></div>)}</div>
  </div></section>;
}

function Contact() {
  const hasContact = profile.email || profile.linkedin || profile.github;
  return <section className="contact section-pad" id="contact"><div className="section-wrap contact-inner">
    <p className="section-index">05 <span>—</span> SAY HELLO</p>
    <h2>Good things start<br />with a <em>conversation.</em></h2>
    <p className="contact-copy">If you’re working on something interesting, have an opportunity to share, or simply want to connect, I’d be happy to hear from you.</p>
    {profile.email ? <a className="button button-primary contact-button" href={`mailto:${profile.email}`}>Let's connect <ArrowUpRight size={16} /></a> : <span className="button button-disabled" aria-label="Email address to be added">Email coming soon</span>}
    <div className="contact-bottom">
      <div className="contact-details"><span>FIND ME ELSEWHERE</span><div className="socials"><SocialLink href={profile.linkedin} label="LinkedIn"><Linkedin size={17} /></SocialLink><SocialLink href={profile.github} label="GitHub"><Github size={17} /></SocialLink><SocialLink href={profile.email ? `mailto:${profile.email}` : ''} label="Email"><Mail size={17} /></SocialLink></div></div>
      <div className="resume-actions">
        <a
          className={`resume-link ${!profile.resume ? 'resume-muted' : ''}`}
          href={profile.resume || undefined}
          target="_blank"
          rel="noopener noreferrer"
          onClick={e => {
            if (!profile.resume) e.preventDefault();
          }}
        >
          <ExternalLink size={15} />
          {profile.resume ? 'View résumé' : 'Résumé coming soon'}
        </a>
      </div>
    </div>
    {!hasContact && <p className="setup-note">Contact links will be activated once your email and profile URLs are added.</p>}
  </div></section>;
}

function Footer() {
  return <footer className="footer"><div className="section-wrap footer-inner"><a className="wordmark" href="#home">RK<span>.</span></a><p>Designed with care · Built while learning</p><span>© {new Date().getFullYear()} Rutva Kothari</span></div></footer>;
}

function Portfolio() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Exploring />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter basename="/rutva-portfolio">
      <Routes>

        {/* Main Portfolio */}
        <Route
          path="/"
          element={<Portfolio />}
        />

        {/* Quora Project Details */}
        <Route
          path="/projects/quora-duplicate-detection"
          element={<QuoraProject />}
        />

        <Route
          path="/projects/game-of-thrones"
          element={<GameOfThronesProject />}
        />

        <Route
          path="/projects/accommodation"
          element={<AccommodationProject />}
        />

        <Route
          path="/projects/hospital-automation"
          element={<HospitalAutomationProject />}
        />

        <Route
          path="/projects/univariate-analysis"
          element={<UnivariateAnalysisProject />}
        />

        <Route
          path="/projects/ollama-function-calling"
          element={<OllamaFunctionCallingProject />}
        />

      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);