import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, NavLink } from 'react-router-dom';
import './App.css';

const technicalSkills = [
  { name: "MongoDB", percentage: "85%", color: "linear-gradient(90deg, #13aa52, #117d3b)" },
  { name: "Express.js", percentage: "80%", color: "linear-gradient(90deg, #6366f1, #a855f7)" },
  { name: "React.js", percentage: "90%", color: "linear-gradient(90deg, #00d2ff, #3a7bd5)" },
  { name: "Node.js", percentage: "85%", color: "linear-gradient(90deg, #38ef7d, #11998e)" },
  { name: "Python", percentage: "80%", color: "linear-gradient(90deg, #f7b733, #fc4a1a)" },
  { name: "C Language", percentage: "75%", color: "linear-gradient(90deg, #5c6bc0, #3949ab)" },
  { name: "HTML5 & CSS3", percentage: "95%", color: "linear-gradient(90deg, #ff416c, #ff4b2b)" }
];

const softSkills = ["Fluent English Communication", "Fast Learner & Adaptable", "Problem Solving", "Team Collaboration"];

const educationList = [
  { degree: "B.Tech in CSE (AI & ML)", institution: "Sasi Institute of Technology and Engineering (3rd Year)", score: "CGPA: 9.1" },
  { degree: "Intermediate (MPC)", institution: "Narayana Junior College, Rajamahendravaram", score: "94%" },
  { degree: "Secondary School Certificate (SSC)", institution: "Swarna Bharathi English Medium School, Dharmavaram", score: "94%" }
];

const initialCertifications = [
  { 
    id: 1,
    title: "Google Hackathon Participant", 
    desc: "Successfully engineered and submitted a functional AI prototype.",
    image: "googlehack.jpg" 
  },
  { 
    id: 2,
    title: "NPTEL Certification", 
    desc: "Completed coursework with successful certification.",
    image: "NPTEL Certificate.jpg"            
  },
  { 
    id: 3,
    title: "Cambridge English Certification", 
    desc: "Certified for advanced English communication skills.",
    image: "Cambridge.png" 
  },
  { 
    id: 4,
    title: "AWS Workshop Certificate", 
    desc: "Participated in hands-on cloud computing and AWS deployment architecture workshop.",
    image: "AWS.jpg" 
  },
  { 
    id: 5,
    title: "DSA Workshop Certificate", 
    desc: "Completed intensive training on Data Structures, Algorithms, and algorithmic problem-solving techniques.",
    image: "DSA.jpg" 
  }
];

function HomePage({ dbProjects }) {
  return (
    <div className="page-container">
      <div className="bento-card hero-bento" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Subtle background ambient glow */}
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '250px',
          height: '250px',
          background: 'radial-gradient(circle, rgba(0, 210, 255, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
          borderRadius: '50%'
        }}></div>

        <div className="hero-content">
          <div className="hero-text-side">
            <span className="hero-greeting" style={{ letterSpacing: '2px', fontWeight: '600' }}>HI, I'M</span>
            <h1 className="hero-name" style={{ marginTop: '5px', marginBottom: '10px' }}>Tatina Leela Purnima</h1>
            <h2 className="hero-subtitle" style={{ color: '#00d2ff', fontWeight: '500' }}>Full-Stack Web Developer | CSE (AI & ML)</h2>
            <p className="hero-desc" style={{ lineHeight: '1.6', color: '#cbd5e1', marginTop: '15px' }}>
              3rd-year CSE student specializing in AI & ML. Passionate about building web applications and exploring Generative AI solutions.
            </p>

            <div className="hero-actions" style={{ marginTop: '25px' }}>
              <a href="https://github.com/purnimatatina24-sys" target="_blank" rel="noreferrer" className="btn-primary">
                GitHub Profile ↗
              </a>
              <a href="https://www.codechef.com/users/gaggle_tree_16" target="_blank" rel="noreferrer" className="btn-secondary">
                CodeChef ↗
              </a>
            </div>
          </div>

          <div className="hero-img-side">
            <div className="glow-profile-ring">
              <img src="/profile.jpg" alt="Tatina Leela Purnima" className="profile-img-glow" />
            </div>
          </div>
        </div>

        {/* Redesigned Clean Interactive Stats Grid */}
        <div className="stats-bar" style={{ marginTop: '40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '15px' }}>
          <div className="stat-item" style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            padding: '16px',
            borderRadius: '12px',
            textAlign: 'center',
            transition: 'all 0.3s ease'
          }}>
            <span className="stat-num" style={{ color: '#00d2ff', fontSize: '1.8rem', fontWeight: 'bold' }}>
              {dbProjects.length > 0 ? `${dbProjects.length}+` : '3+'}
            </span>
            <span className="stat-label" style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px' }}>Projects</span>
          </div>

          <div className="stat-item" style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            padding: '16px',
            borderRadius: '12px',
            textAlign: 'center',
            transition: 'all 0.3s ease'
          }}>
            <span className="stat-num" style={{ color: '#a855f7', fontSize: '1.8rem', fontWeight: 'bold' }}>7+</span>
            <span className="stat-label" style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px' }}>Technologies</span>
          </div>

          <div className="stat-item" style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            padding: '16px',
            borderRadius: '12px',
            textAlign: 'center',
            transition: 'all 0.3s ease'
          }}>
            <span className="stat-num" style={{ color: '#38ef7d', fontSize: '1.8rem', fontWeight: 'bold' }}>9.1</span>
            <span className="stat-label" style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px' }}>CGPA</span>
          </div>

          <div className="stat-item" style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            padding: '16px',
            borderRadius: '12px',
            textAlign: 'center',
            transition: 'all 0.3s ease'
          }}>
            <span className="stat-num" style={{ color: '#f7b733', fontSize: '1.8rem', fontWeight: 'bold' }}>5+</span>
            <span className="stat-label" style={{ display: 'block', fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px' }}>Certifications</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="page-container">
      <div className="bento-card">
        <div className="card-header-flex">
          <h3 className="card-heading" style={{ margin: 0 }}>👤 About Me</h3>
          <span className="header-badge">CSE (AI & ML) Student</span>
        </div>

        <p className="about-text" style={{ fontSize: '1.05rem', lineHeight: '1.7', marginTop: '15px' }}>
          I am a passionate <strong>Computer Science student</strong> specializing in Artificial Intelligence and Machine Learning. I enjoy translating software engineering concepts into scalable web applications and clean user interfaces.
        </p>

        <div className="projects-grid" style={{ marginTop: '25px', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <div className="project-inner-card" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <h4 style={{ color: '#38ef7d', fontSize: '1.05rem', marginBottom: '8px' }}>⚡ Full-Stack Web Dev</h4>
            <p className="project-desc">Building full-stack web applications using JavaScript and the MERN stack (MongoDB, Express, React, Node.js).</p>
          </div>

          <div className="project-inner-card" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <h4 style={{ color: '#00d2ff', fontSize: '1.05rem', marginBottom: '8px' }}>🤖 Generative AI & Python</h4>
            <p className="project-desc">Exploring Python projects and working with Generative AI APIs to build helpful solutions.</p>
          </div>

          <div className="project-inner-card" style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <h4 style={{ color: '#f7b733', fontSize: '1.05rem', marginBottom: '8px' }}>🎯 Continuous Learning</h4>
            <p className="project-desc">Consistently growing my problem-solving skills and eager to contribute to software projects.</p>
          </div>
        </div>

        <div style={{
          marginTop: '25px',
          padding: '16px 20px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(168, 85, 247, 0.12) 100%)',
          borderLeft: '4px solid #a855f7'
        }}>
          <p style={{ margin: 0, fontStyle: 'italic', fontSize: '0.98rem', color: '#e2e8f0' }}>
            "Eager to learn, adapt, and build meaningful software projects."
          </p>
        </div>
      </div>
    </div>
  );
}

function SkillsPage() {
  return (
    <div className="page-container">
      <div className="bento-card">
        <h3 className="card-heading">⚙️ Technical & Soft Skills</h3>

        <div style={{ marginTop: '20px', marginBottom: '15px' }}>
          <span className="sub-heading">Technical Skills</span>
        </div>

        <div className="skills-bars">
          {technicalSkills.map((skill, i) => (
            <div key={i} className="skill-progress-item">
              <div className="skill-info">
                <span>{skill.name}</span>
                <span style={{ fontWeight: 'bold' }}>{skill.percentage}</span>
              </div>
              <div className="progress-bg">
                <div 
                  className="progress-fill" 
                  style={{ 
                    width: skill.percentage, 
                    background: skill.color,
                    boxShadow: '0 0 10px rgba(255,255,255,0.2)' 
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="soft-skills-wrapper" style={{ marginTop: '30px' }}>
          <span className="sub-heading">Soft Skills</span>
          <div className="chip-group" style={{ marginTop: '15px' }}>
            {softSkills.map((skill, i) => (
              <span key={i} className="soft-chip">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectsPage({ dbProjects, loadingProjects }) {
  return (
    <div className="page-container">
      <div className="bento-card">
        <div className="card-header-flex">
          <h3 className="card-heading" style={{ margin: 0 }}>💻 Featured Projects</h3>
          <span className="header-badge">Full-Stack & AI</span>
        </div>

        {loadingProjects ? (
          <p style={{ textAlign: 'center', color: '#94a3b8', marginTop: '20px' }}>Loading projects from database...</p>
        ) : (
          <div className="projects-grid">
            {dbProjects.map((p) => (
              <div key={p._id} className="project-inner-card">
                <div>
                  <div className="project-top">
                    <h4>{p.title}</h4>
                    <span className="category-pill alt-pill">
                      {p.category || 'Project'}
                    </span>
                  </div>
                  <p className="project-desc">{p.description}</p>
                  <div className="project-tech">
                    {p.techStack?.map((tech, tIdx) => (
                      <span key={tIdx} className="tech-chip">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-bottom-actions" style={{ flexWrap: 'wrap', gap: '8px' }}>
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-demo-glow">
                      Live Demo ↗
                    </a>
                  )}

                  {p.title === "Student List Application" ? (
                    <>
                      {p.frontendUrl && (
                        <a href={p.frontendUrl} target="_blank" rel="noreferrer" className="btn-code-outline">
                          Frontend Code ↗
                        </a>
                      )}
                      {p.backendUrl && (
                        <a href={p.backendUrl} target="_blank" rel="noreferrer" className="btn-code-outline">
                          Backend Code ↗
                        </a>
                      )}
                    </>
                  ) : (
                    p.githubUrl && (
                      <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn-code-outline">
                        Code ↗
                      </a>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EducationPage() {
  return (
    <div className="page-container">
      <div className="bento-card">
        <div className="card-header-flex">
          <h3 className="card-heading" style={{ margin: 0 }}>🎓 Academic Qualification</h3>
          <span className="header-badge">Education Milestone</span>
        </div>

        <div style={{ marginTop: '25px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {educationList.map((edu, i) => (
            <div 
              key={i} 
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '14px',
                padding: '22px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '15px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', maxWidth: '75%', textAlign: 'left' }}>
                <div style={{
                  background: 'linear-gradient(135deg, rgba(0, 210, 255, 0.15) 0%, rgba(58, 123, 213, 0.15) 100%)',
                  padding: '12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(0, 210, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#00d2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
                  <h4 style={{ color: '#f8fafc', fontSize: '1.2rem', margin: '0 0 6px 0', fontWeight: '600', textAlign: 'left' }}>
                    {edu.degree}
                  </h4>
                  <p style={{ color: '#cbd5e1', fontSize: '0.95rem', margin: 0, textAlign: 'left', lineHeight: '1.5' }}>
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div>
                <span style={{
                  background: 'linear-gradient(135deg, #13aa52 0%, #117d3b 100%)',
                  color: '#ffffff',
                  padding: '8px 16px',
                  borderRadius: '30px',
                  fontSize: '0.95rem',
                  fontWeight: '700',
                  boxShadow: '0 0 15px rgba(19, 170, 82, 0.3)',
                  display: 'inline-block',
                  letterSpacing: '0.5px'
                }}>
                  {edu.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CertificationsPage() {
  return (
    <div className="page-container">
      <div className="bento-card">
        <h3 className="card-heading">📜 Certifications & Achievements</h3>
        <div className="certs-grid">
          {initialCertifications.map((cert) => (
            <div key={cert.id} className="cert-card-full">
              <div className="cert-img-container">
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://via.placeholder.com/400x250/1e293b/ffffff?text=Certificate+Preview";
                  }}
                  className="cert-preview-img" 
                />
              </div>
              <div className="cert-details">
                <h4 className="cert-title">{cert.title}</h4>
                <p className="cert-desc">{cert.desc}</p>
                {cert.image && (
                  <a href={cert.image} target="_blank" rel="noreferrer" className="btn-demo-glow cert-view-btn">
                    View Full Certificate ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="page-container">
      <div className="bento-card contact-bento">
        <h3 className="card-heading">🚀 Let's Connect</h3>
        <div className="contact-grid">

          <a 
            href="mailto:leelapurnimatatina@gmail.com" 
            className="contact-card featured-email" 
            style={{ justifyContent: 'center' }}
          >
            <div className="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className="card-info" style={{ alignItems: 'center', textAlign: 'center' }}>
              <span className="card-label">Personal Email</span>
              <span className="card-value">leelapurnimatatina@gmail.com</span>
            </div>
          </a>

          <a href="tel:+919392882971" className="contact-card">
            <div className="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="card-info">
              <span className="card-label">Phone</span>
              <span className="card-value">+91 9392882971</span>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/purnima-tatina-749790385" target="_blank" rel="noreferrer" className="contact-card">
            <div className="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </div>
            <div className="card-info">
              <span className="card-label">LinkedIn</span>
              <span className="card-value">purnima-tatina</span>
            </div>
          </a>

          <a href="https://github.com/purnimatatina24-sys" target="_blank" rel="noreferrer" className="contact-card">
            <div className="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
              </svg>
            </div>
            <div className="card-info">
              <span className="card-label">GitHub</span>
              <span className="card-value">purnimatatina24-sys</span>
            </div>
          </a>

          <a href="https://www.codechef.com/users/gaggle_tree_16" target="_blank" rel="noreferrer" className="contact-card">
            <div className="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
            </div>
            <div className="card-info">
              <span className="card-label">CodeChef</span>
              <span className="card-value">gaggle_tree_16</span>
            </div>
          </a>

        </div>
      </div>
    </div>
  );
}

function App() {
  const [dbProjects, setDbProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  useEffect(() => {
    fetch('https://personal-portfolio-backend-hlcr.onrender.com/')
      .then((res) => res.json())
      .then((data) => {
        setDbProjects(data);
        setLoadingProjects(false);
      })
      .catch((err) => {
        console.error('Error fetching backend projects:', err);
        setLoadingProjects(false);
      });
  }, []);

  return (
    <div className="portfolio-wrapper">
      {/* NAVBAR */}
      <nav className="portfolio-nav">
        <Link to="/" className="nav-logo">
          <div className="logo-avatar">LP</div>
          <span className="logo-text">Tatina Leela Purnima</span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active-link' : '')}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active-link' : '')}>About</NavLink>
          <NavLink to="/skills" className={({ isActive }) => (isActive ? 'active-link' : '')}>Skills</NavLink>
          <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active-link' : '')}>Projects</NavLink>
          <NavLink to="/education" className={({ isActive }) => (isActive ? 'active-link' : '')}>Education</NavLink>
          <NavLink to="/certifications" className={({ isActive }) => (isActive ? 'active-link' : '')}>Certifications</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active-link' : '')}>Contact</NavLink>
        </div>

        <a 
          href="https://github.com/purnimatatina24-sys" 
          target="_blank" 
          rel="noreferrer" 
          className="github-nav-btn"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          GitHub Profile
        </a>
      </nav>

      {/* PAGE ROUTES */}
      <main className="bento-container">
        <Routes>
          <Route path="/" element={<HomePage dbProjects={dbProjects} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage dbProjects={dbProjects} loadingProjects={loadingProjects} />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      {/* FOOTER */}
      <footer className="portfolio-footer">
        <p>© 2026 Tatina Leela Purnima | Crafted with React & Node.js</p>
      </footer>
    </div>
  );
}

export default App;
