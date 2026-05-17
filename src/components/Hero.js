import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.4 + 0.4, a: Math.random() * 0.45 + 0.05,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x = (p.x + p.vx + canvas.width) % canvas.width;
        p.y = (p.y + p.vy + canvas.height) % canvas.height;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(124,106,255,${p.a})`; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(124,106,255,${0.08 * (1 - d / 130)})`; ctx.lineWidth = 0.6; ctx.stroke();
          }
        }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <section id="home" className="hero">
      <canvas ref={canvasRef} className="hero__canvas" />
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />
      <div className="hero__glow hero__glow--3" />

      <div className="hero__content">
        {/* ── Left ── */}
        <div className="hero__left">
          <div className="hero__badge animate-fade-up opacity-0">
            <span className="hero__badge-dot" />
            Available for opportunities
          </div>

          <h1 className="hero__name animate-fade-up opacity-0 delay-1">
            Lohitha<br />
            <span className="hero__name-accent">Alekhya</span>
          </h1>

          <div className="hero__role animate-fade-up opacity-0 delay-2">
            <span className="hero__role-prefix">{'<'}</span>
            <span>Full Stack Developer</span>
            <span className="hero__role-cursor">|</span>
            <span className="hero__role-prefix">{'>'}</span>
          </div>

          <p className="hero__desc animate-fade-up opacity-0 delay-3">
            CS Engineering student at ACET (2023–Present) · CGPA&nbsp;9.29 ·
            Building responsive, modern web apps with React, Node.js &amp; MongoDB.
          </p>

          <div className="hero__actions animate-fade-up opacity-0 delay-4">
            <a href="#projects" className="btn btn-primary">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 3l14 9-14 9V3z"/></svg>
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">Get in touch</a>
          </div>

          <div className="hero__stats animate-fade-up opacity-0 delay-5">
            <div className="hero__stat"><span className="hero__stat-value">9.29</span><span className="hero__stat-label">CGPA</span></div>
            <div className="hero__stat-divider" />
            <div className="hero__stat"><span className="hero__stat-value">4</span><span className="hero__stat-label">Certs</span></div>
            <div className="hero__stat-divider" />
            <div className="hero__stat"><span className="hero__stat-value">4+</span><span className="hero__stat-label">Projects</span></div>
            <div className="hero__stat-divider" />
            <div className="hero__stat"><span className="hero__stat-value">🏆</span><span className="hero__stat-label">Winner</span></div>
          </div>

          <div className="hero__socials animate-fade-up opacity-0 delay-6">
            {[
              { href:'https://github.com/kollulohithaalekhya', label:'GitHub',
                icon:<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg> },
              { href:'https://www.linkedin.com/in/lohitha-alekhya-kollu', label:'LinkedIn',
                icon:<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
              { href:'mailto:alekhyakollu@gmail.com', label:'Email',
                icon:<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> },
            ].map(s => (
              <a key={s.label} href={s.href} target={s.href.startsWith('mailto')?'_self':'_blank'} rel="noopener noreferrer" className="hero__social" aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* ── Right: Profile Card ── */}
        <div className="hero__right animate-scale-in opacity-0 delay-4">
          <div className="hero__profile-card">
            {/* Avatar */}
            <div className="hero__avatar-wrap">
              <div className="hero__avatar-ring">
                <div className="hero__avatar-ring-inner" />
              </div>
              <div className="hero__avatar-circle">
                <span className="hero__avatar-initials">LAK</span>
              </div>
              <div className="hero__avatar-online" />
            </div>

            <div>
              <div className="hero__card-name">Lohitha Alekhya Kollu</div>
              <div className="hero__card-role">B.Tech CSE · 2023–Present</div>
            </div>

            <div className="hero__card-stack">
              {['React', 'Node.js', 'MongoDB', 'Express', 'Docker', 'Git'].map(t => (
                <span key={t} className="hero__stack-chip">{t}</span>
              ))}
            </div>

            <div className="hero__card-certs">
              {[
                { icon:'🍃', label:'MongoDB Associate Dev', color:'#00ED64' },
                { icon:'🐙', label:'GitHub Foundations',    color:'#7c6aff' },
                { icon:'🎩', label:'RHCSA Certified',       color:'#EE0000' },
                { icon:'🎨', label:'HTML & CSS',            color:'#F06529' },
              ].map(c => (
                <div key={c.label} className="hero__cert-badge">
                  <span className="hero__cert-badge-icon">{c.icon}</span>
                  <span style={{color:c.color,fontWeight:600,fontSize:'11px'}}>{c.label}</span>
                  <svg style={{marginLeft:'auto',opacity:0.4}} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__float hero__float--1">⭐ CGPA 9.29</div>
          <div className="hero__float hero__float--2">🏆 Project Space 8.0</div>
        </div>
      </div>

      <div className="hero__scroll animate-fade-in opacity-0 delay-8">
        <span>scroll</span>
        <div className="hero__scroll-line"><div className="hero__scroll-dot" /></div>
      </div>
    </section>
  );
};

export default Hero;
