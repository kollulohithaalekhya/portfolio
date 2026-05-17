import React, { useEffect, useRef } from 'react';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">
          <div className="about__left">
            <div className="section-tag reveal">About Me</div>
            <h2 className="section-title reveal">Crafting digital<br />experiences</h2>
            <p className="about__text reveal">
              I'm a third-year Computer Science Engineering student at Aditya College of Engineering
              and Technology, Surampalem (2023–Present), maintaining a CGPA of 9.29. I'm passionate about
              building responsive, accessible, and visually compelling web applications.
            </p>
            <p className="about__text reveal">
              As a <strong>Bamboo Coder at Technical Hub</strong>, I've gained hands-on experience
              with real-world projects. I believe in continuous learning — I'm always earning
              certifications and exploring new technologies to stay at the cutting edge.
            </p>
            <div className="about__links reveal">
              <a
                href="https://github.com/kollulohithaalekhya"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                GitHub Profile
              </a>
              <a href="mailto:alekhyakollu@gmail.com" className="btn btn-outline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                Say Hello
              </a>
            </div>
          </div>

          <div className="about__right reveal">
            <div className="about__card-grid">
              <div className="about__info-card">
                <div className="about__info-icon">🎓</div>
                <div>
                  <div className="about__info-label">Education</div>
                  <div className="about__info-value">B.Tech CSE</div>
                  <div className="about__info-sub">ACET, Surampalem</div>
                </div>
              </div>
              <div className="about__info-card">
                <div className="about__info-icon">📍</div>
                <div>
                  <div className="about__info-label">Location</div>
                  <div className="about__info-value">Kakinada</div>
                  <div className="about__info-sub">Andhra Pradesh, India</div>
                </div>
              </div>
              <div className="about__info-card">
                <div className="about__info-icon">⭐</div>
                <div>
                  <div className="about__info-label">Academic</div>
                  <div className="about__info-value">9.29 CGPA</div>
                  <div className="about__info-sub">3rd Year</div>
                </div>
              </div>
              <div className="about__info-card">
                <div className="about__info-icon">💼</div>
                <div>
                  <div className="about__info-label">Role</div>
                  <div className="about__info-value">Bamboo Coder</div>
                  <div className="about__info-sub">Technical Hub</div>
                </div>
              </div>
            </div>

            <div className="about__platforms">
              {[
                { name: 'LeetCode', href: '#', color: '#FFA116' },
                { name: 'HackerRank', href: '#', color: '#00EA64' },
                { name: 'GeeksForGeeks', href: '#', color: '#2F8D46' },
                { name: 'GitHub', href: 'https://github.com/kollulohithaalekhya', color: '#7c6aff' },
              ].map(p => (
                <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className="about__platform" style={{'--platform-color': p.color}}>
                  {p.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
