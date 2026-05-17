import React, { useEffect, useRef } from 'react';
import './Certifications.css';
import { IconCalendar, IconExternal, IconCheck } from './Icons';

const MongoIcon = () => (
  <svg viewBox="0 0 40 40" width="36" height="36">
    <circle cx="20" cy="20" r="20" fill="#001e2b"/>
    <path fill="#00ED64" d="M20 6c-1.8 7-5 11-5 17a5 5 0 0010 0c0-6-3.2-10-5-17z"/>
    <path fill="#00684A" d="M20 6c1.8 7 5 11 5 17a5 5 0 01-5 5V6z"/>
    <path fill="#C2D6B2" d="M20 34v-8" stroke="#C2D6B2" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 40 40" width="36" height="36">
    <circle cx="20" cy="20" r="20" fill="#161b22"/>
    <path fill="#fff" d="M20 8C13.37 8 8 13.37 8 20c0 5.31 3.44 9.8 8.21 11.38.6.11.82-.26.82-.57v-2.23c-3.02.55-3.8-.74-4.04-1.41-.13-.35-.72-1.41-1.23-1.7-.42-.22-1.02-.78-.01-.79.94-.01 1.62.87 1.84 1.23 1.08 1.82 2.81 1.3 3.5.99.1-.78.42-1.3.76-1.6-2.67-.3-5.46-1.33-5.46-5.93 0-1.3.46-2.38 1.23-3.22-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.4s2.04.13 3 .4c2.29-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.63-5.48 5.92.43.38.81 1.1.81 2.22v3.3c0 .31.22.69.82.57A12.02 12.02 0 0032 20c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const RedHatIcon = () => (
  <svg viewBox="0 0 40 40" width="36" height="36">
    <circle cx="20" cy="20" r="20" fill="#EE0000"/>
    <path fill="#fff" d="M27 24c0 1.7-3.1 3-7 3s-7-1.3-7-3c0-.8.7-1.5 1.8-2.1C13.3 21.2 13 20.6 13 20c0-2.2 3.1-4 7-4s7 1.8 7 4c0 .6-.3 1.2-.8 1.9C27.3 22.5 27 23.2 27 24z"/>
    <path fill="#EE0000" d="M14 20c0 1.7 2.7 3 6 3s6-1.3 6-3-2.7-3-6-3-6 1.3-6 3z"/>
  </svg>
);

const HTMLCSSIcon = () => (
  <svg viewBox="0 0 40 40" width="36" height="36">
    <circle cx="20" cy="20" r="20" fill="#1a1a2e"/>
    <text x="8" y="26" fill="#E44D26" fontSize="13" fontWeight="bold" fontFamily="monospace">H5</text>
    <text x="22" y="26" fill="#1572B6" fontSize="13" fontWeight="bold" fontFamily="monospace">C3</text>
  </svg>
);

const certifications = [
  {
    name: 'MongoDB Associate Developer',
    issuer: 'MongoDB',
    date: 'March 15, 2026',
    Icon: MongoIcon,
    color: '#00ED64',
    verifyUrl: 'https://www.credly.com/go/EWCCvs7p',
    driveUrl: 'https://drive.google.com/file/d/1HauQn9ITiL7_Ps-6uCpP56rwFb_7ErRA/view?usp=sharing',
    description: 'Certified in MongoDB database design, querying, aggregation pipelines, and application development best practices.',
    skills: ['MongoDB', 'Aggregation', 'Indexing', 'Atlas'],
  },
  {
    name: 'GitHub Foundations',
    issuer: 'Microsoft / GitHub',
    date: 'May 15, 2026',
    Icon: GitHubIcon,
    color: '#7c6aff',
    driveUrl: 'https://drive.google.com/file/d/1Wd7DpriQXhV6dFxN2K1C16LANgDGGbA3/view?usp=sharing',
    description: 'Certified in Git version control, GitHub workflows, pull requests, collaboration, and repository management.',
    skills: ['Git', 'GitHub', 'CI/CD', 'Collaboration'],
    credentialId: '2CF1C601C4296288',
  },
  {
    name: 'Red Hat Certified System Admin',
    issuer: 'Red Hat',
    date: 'June 27, 2024',
    Icon: RedHatIcon,
    color: '#EE0000',
    driveUrl: 'https://drive.google.com/file/d/19Uu1sJU7utsRjjL5HfTsKNIM-JJTHeSM/view?usp=sharing',
    description: 'Certified in Linux system administration, file systems, user management, networking, and security hardening.',
    skills: ['Linux', 'RHEL', 'Shell', 'Networking'],
  },
  {
    name: 'HTML & CSS Fundamentals',
    issuer: 'Online Certification',
    date: 'August 9, 2024',
    Icon: HTMLCSSIcon,
    color: '#fb923c',
    driveUrl: 'https://drive.google.com/file/d/1VJ66ag9WlzqaN2d_6st6vI4ri5xh4ktq/view?usp=sharing',
    description: 'Certified in HTML5 semantic markup, CSS3 styling, flexbox, grid layouts, and responsive web design.',
    skills: ['HTML5', 'CSS3', 'Flexbox', 'Responsive'],
  },
];

const Certifications = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.cert-card').forEach((el, i) => {
              setTimeout(() => el.classList.add('cert-card--visible'), i * 120);
            });
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('revealed'), i * 100);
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
    <section id="certifications" className="certifications" ref={sectionRef}>
      <div className="container">
        <div className="certs__header reveal">
          <div className="section-tag">Certifications</div>
          <h2 className="section-title">Credentials & Achievements</h2>
          <p className="section-subtitle">
            Industry-recognized certifications across databases, cloud platforms,
            Linux administration, and web technologies.
          </p>
        </div>

        <div className="certs__count-bar reveal">
          <div className="certs__count-item">
            <span className="certs__count-num">4</span>
            <span className="certs__count-label">Certifications</span>
          </div>
          <div className="certs__count-div" />
          <div className="certs__count-item">
            <span className="certs__count-num">2026</span>
            <span className="certs__count-label">Latest Year</span>
          </div>
          <div className="certs__count-div" />
          <div className="certs__count-item">
            <span className="certs__count-num">3+</span>
            <span className="certs__count-label">Issuers</span>
          </div>
        </div>

        <div className="certs__grid">
          {certifications.map((cert) => (
            <div key={cert.name} className="cert-card" style={{ '--cert-color': cert.color }}>
              {/* Top stripe */}
              <div className="cert-card__stripe" style={{ background: `linear-gradient(135deg, ${cert.color}22, ${cert.color}08)` }} />

              <div className="cert-card__inner">
                <div className="cert-card__top">
                  <div className="cert-card__icon-wrap" style={{ boxShadow: `0 0 0 1px ${cert.color}33, 0 8px 24px ${cert.color}22` }}>
                    <cert.Icon />
                  </div>
                  <div className="cert-card__issuer-badge" style={{ color: cert.color, background: cert.color + '14', border: `1px solid ${cert.color}33` }}>
                    {cert.issuer}
                  </div>
                </div>

                <h3 className="cert-card__name">{cert.name}</h3>
                <p className="cert-card__desc">{cert.description}</p>

                <div className="cert-card__skills">
                  {cert.skills.map(s => (
                    <span key={s} className="cert-card__skill">
                      <IconCheck size={11} />
                      {s}
                    </span>
                  ))}
                </div>

                <div className="cert-card__footer">
                  <div className="cert-card__date">
                    <IconCalendar size={12} />
                    {cert.date}
                  </div>
                  <div className="cert-card__actions">
                    {cert.driveUrl && (
                      <a href={cert.driveUrl} target="_blank" rel="noopener noreferrer" className="cert-card__btn cert-card__btn--view" style={{ color: cert.color, borderColor: cert.color + '44' }}>
                        View <IconExternal size={11} />
                      </a>
                    )}
                    {cert.verifyUrl && (
                      <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="cert-card__btn cert-card__btn--verify">
                        Verify <IconExternal size={11} />
                      </a>
                    )}
                  </div>
                </div>

                {cert.credentialId && (
                  <div className="cert-card__id">ID: {cert.credentialId}</div>
                )}
              </div>

              <div className="cert-card__glow" style={{ background: cert.color }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
