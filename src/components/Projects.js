import React, { useEffect, useRef } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    name: 'INDIVISTA',
    subtitle: 'Tourist Places of India',
    description:
      'An interactive web application showcasing popular tourist destinations across India. Built with a responsive and visually appealing interface, featuring stunning imagery and detailed information about each destination.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
    github: 'https://github.com/lohithaalekhyakollu/indivista',
    gradient: 'linear-gradient(135deg, #7c6aff 0%, #a855f7 100%)',
    icon: '🗺️',
    highlights: ['Responsive UI', 'Interactive Maps', 'Multi-destination'],
  },
  {
    id: 2,
    name: 'CODEDELIGHT',
    subtitle: 'Gamified Learning Platform',
    description:
      'A coding platform offering courses, quizzes, and gamified learning experiences. Implemented login functionality using browser local storage, and developed coding-themed games for the Funzone to boost user engagement.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'LocalStorage'],
    github: 'https://github.com/lohithaalekhyakollu/CodeDelight',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    icon: '🎮',
    highlights: ['Gamification', 'Quiz Engine', 'User Auth'],
  },
  {
    id: 3,
    name: 'Smart Exam Evaluator',
    subtitle: 'AI-Powered Exam Evaluation System',
    description:
      'An intelligent system that automatically evaluates exam answers using AI and NLP techniques. Reduces manual grading effort, provides consistent and unbiased scoring, and delivers instant feedback to students.',
    tags: ['Python', 'AI/ML', 'NLP', 'Flask', 'MongoDB'],
    github: 'https://github.com/Ashritagogula/smart-exam-evaluator',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    icon: '🤖',
    highlights: ['AI Grading', 'NLP Engine', 'Instant Feedback'],
  },
  {
    id: 4,
    name: 'Portfolio Website',
    subtitle: 'Personal Developer Portfolio',
    description:
      'This very portfolio — built with React, featuring smooth animations, particle effects, custom cursor, responsive design, and a clean modern aesthetic. Deployed on Vercel.',
    tags: ['React', 'CSS3', 'Animations', 'Vercel'],
    github: 'https://github.com/kollulohithaalekhya/portfolio',
    gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    icon: '✨',
    highlights: ['React', 'Animations', 'Deployed'],
  },
];

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.project-card').forEach((el, i) => {
              setTimeout(() => el.classList.add('project-card--visible'), i * 150);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects" ref={sectionRef}>
      <div className="container">
        <div className="projects__header">
          <div className="section-tag">Projects</div>
          <h2 className="section-title">What I've Built</h2>
          <p className="section-subtitle">
            A selection of projects that showcase my skills in web development, UI design,
            and creative problem-solving.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-card__header" style={{ background: project.gradient }}>
                <span className="project-card__icon">{project.icon}</span>
                <div className="project-card__number">0{project.id}</div>
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <h3 className="project-card__name">{project.name}</h3>
                  <p className="project-card__subtitle">{project.subtitle}</p>
                </div>

                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__highlights">
                  {project.highlights.map(h => (
                    <span key={h} className="project-card__highlight">✓ {h}</span>
                  ))}
                </div>

                <div className="project-card__tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-card__tag">{tag}</span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects__more">
          <p>More projects on GitHub →</p>
          <a
            href="https://github.com/kollulohithaalekhya"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            View All Repositories
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
