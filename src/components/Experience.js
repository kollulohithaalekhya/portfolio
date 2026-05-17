import React, { useEffect, useRef } from 'react';
import './Experience.css';

const timeline = [
  {
    type: 'work',
    title: 'Frontend Development Intern',
    org: 'Technical Hub',
    period: '2024',
    icon: '💼',
    color: '#7c6aff',
    desc: 'Completed a hands-on internship focused on frontend development using HTML and CSS. Strengthened knowledge of core web technologies and improved skills in creating effective digital designs.',
    tags: ['HTML', 'CSS', 'Web Design', 'Frontend'],
  },
  {
    type: 'education',
    title: 'B.Tech in Computer Science & Engineering',
    org: 'Aditya College of Engineering and Technology',
    period: '2023 – Present',
    icon: '🎓',
    color: '#06b6d4',
    desc: 'Currently in 3rd year, maintaining a CGPA of 9.29. Active in technical clubs, coding competitions, and project-based learning. Winner at Project Space 8.0.',
    tags: ['CSE', 'CGPA: 9.29', 'Surampalem, A.P'],
  },
  {
    type: 'education',
    title: 'Intermediate – MPC',
    org: 'C.B.M College for Women, Kakinada',
    period: 'Completed',
    icon: '📚',
    color: '#a855f7',
    desc: 'Completed Intermediate with a strong academic record in Mathematics, Physics, and Chemistry, scoring 942 marks.',
    tags: ['MPC', 'Marks: 942'],
  },
  {
    type: 'education',
    title: 'SSC',
    org: 'Millennium Public School, Kakinada',
    period: 'Completed',
    icon: '🏫',
    color: '#10b981',
    desc: 'Completed 10th standard with excellent academic performance, scoring 594 marks.',
    tags: ['SSC', 'Marks: 594'],
  },
];

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.timeline-item').forEach((el, i) => {
              setTimeout(() => el.classList.add('timeline-item--visible'), i * 150);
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
    <section id="experience" className="experience" ref={sectionRef}>
      <div className="container">
        <div className="exp__header">
          <div className="section-tag">Journey</div>
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle">
            My academic and professional journey — from building the foundations to 
            delivering real-world projects.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline__line" />
          {timeline.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-item__dot" style={{ background: item.color, boxShadow: `0 0 0 4px ${item.color}22` }}>
                <span>{item.icon}</span>
              </div>

              <div className="timeline-item__card" style={{ '--item-color': item.color }}>
                <div className="timeline-item__top">
                  <div>
                    <h3 className="timeline-item__title">{item.title}</h3>
                    <p className="timeline-item__org">{item.org}</p>
                  </div>
                  <span className="timeline-item__period">{item.period}</span>
                </div>
                <p className="timeline-item__desc">{item.desc}</p>
                <div className="timeline-item__tags">
                  {item.tags.map(t => (
                    <span key={t} className="timeline-item__tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement callout */}
        <div className="achievement-box reveal">
          <div className="achievement-box__icon">🏆</div>
          <div>
            <h4 className="achievement-box__title">Project Space 8.0 – WINNER</h4>
            <p className="achievement-box__desc">
              Won the Project Space 8.0 competition — an achievement shared on LinkedIn that
              received 1,577+ follower engagement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
