import React, { useState } from 'react';
import './Skills.css';

import {
  IconCode,
  IconGlobe,
  IconServer,
  IconTool,
  LogoHTML,
  LogoCSS,
  LogoJS,
  LogoReact,
  LogoNode,
  LogoMongo,
  LogoExpress,
  LogoRedis,
  LogoRabbitMQ,
  LogoGit,
  LogoLinux,
  LogoVercel,
  LogoPython,
  LogoBootstrap,
  LogoSQL,
  LogoPostman,
  LogoDocker
} from './Icons';

const categories = [
  {
    id: 'languages',
    title: 'Languages',
    Icon: IconCode,
    color: '#a78bfa',
    skills: [
      { name: 'C', logo: null, level: 80, tag: 'strong' },
      { name: 'C++', logo: null, level: 75, tag: 'strong' },
      { name: 'Java', logo: null, level: 72, tag: 'strong' },
      { name: 'SQL', logo: <LogoSQL />, level: 70, tag: 'good' },
      { name: 'Python', logo: <LogoPython />, level: 40, tag: 'basic' },
    ],
  },

  {
    id: 'frontend',
    title: 'Frontend',
    Icon: IconGlobe,
    color: '#38bdf8',
    skills: [
      { name: 'HTML5', logo: <LogoHTML />, level: 95, tag: 'expert' },
      { name: 'CSS3', logo: <LogoCSS />, level: 92, tag: 'expert' },
      { name: 'JavaScript', logo: <LogoJS />, level: 80, tag: 'strong' },
      { name: 'React.js', logo: <LogoReact />, level: 72, tag: 'good' },
      { name: 'Bootstrap', logo: <LogoBootstrap />, level: 50, tag: 'basic' },
    ],
  },

  {
    id: 'backend',
    title: 'Backend & DB',
    Icon: IconServer,
    color: '#34d399',
    skills: [
      { name: 'Express.js', logo: <LogoExpress />, level: 75, tag: 'good' },
      { name: 'Node.js', logo: <LogoNode />, level: 72, tag: 'good' },
      { name: 'MongoDB', logo: <LogoMongo />, level: 80, tag: 'strong' },
      { name: 'Redis', logo: <LogoRedis />, level: 50, tag: 'basic' },
      { name: 'RabbitMQ', logo: <LogoRabbitMQ />, level: 50, tag: 'basic' },
    ],
  },

  {
    id: 'tools',
    title: 'Tools',
    Icon: IconTool,
    color: '#fb923c',
    skills: [
      { name: 'Git & GitHub', logo: <LogoGit />, level: 85, tag: 'strong' },
      { name: 'Docker', logo: <LogoDocker />, level: 50, tag: 'basic' },
      { name: 'Linux / RHEL', logo: <LogoLinux />, level: 72, tag: 'good' },
      { name: 'Postman', logo: <LogoPostman />, level: 65, tag: 'good' },
      { name: 'Vercel', logo: <LogoVercel />, level: 50, tag: 'basic' },
    ],
  },
];

const tagConfig = {
  expert: { label: 'Expert', color: '#a78bfa' },
  strong: { label: 'Strong', color: '#34d399' },
  good: { label: 'Good', color: '#38bdf8' },
  basic: { label: 'Basic', color: '#fb923c' },
};

const SkillPill = ({ skill, catColor }) => {
  const cfg = tagConfig[skill.tag];

  return (
    <div className="skill-pill">
      <div className="skill-pill__logo">
        {skill.logo || (
          <span
            className="skill-pill__letter"
            style={{ color: catColor }}
          >
            {skill.name[0]}
          </span>
        )}
      </div>

      <div className="skill-pill__body">
        <div className="skill-pill__top">
          <span className="skill-pill__name">{skill.name}</span>

          <span
            className="skill-pill__tag"
            style={{
              color: cfg.color,
              borderColor: cfg.color + '44',
              background: cfg.color + '14',
            }}
          >
            {cfg.label}
          </span>
        </div>

        <div className="skill-pill__track">
          <div
            className="skill-pill__fill"
            style={{
              width: skill.level + '%',
              background: `linear-gradient(90deg, ${catColor}88, ${catColor})`,
            }}
          />
        </div>

        <span className="skill-pill__pct">
          {skill.level}%
        </span>
      </div>
    </div>
  );
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('languages');

  const active =
    categories.find((c) => c.id === activeTab) || categories[0];

  return (
    <section id="skills" className="skills">

      <div
        className="skills__glow"
        style={{ background: active.color }}
      />

      <div className="container">

        <div className="skills__header">
          <div className="section-tag">Skills</div>

          <h2 className="section-title">
            Technical Arsenal
          </h2>

          <p className="section-subtitle">
            Building full-stack apps with modern tools —
            from pixel-perfect UIs to robust backends.
          </p>
        </div>

        <div className="skills__tabs">

          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`skills__tab ${
                activeTab === cat.id
                  ? 'skills__tab--active'
                  : ''
              }`}
              onClick={() => setActiveTab(cat.id)}
              style={
                activeTab === cat.id
                  ? {
                      borderColor: cat.color,
                      color: cat.color,
                      background: cat.color + '18',
                    }
                  : {}
              }
            >
              <cat.Icon size={15} />
              {cat.title}
            </button>
          ))}
        </div>

        <div className="skills__panel">

          <div
            className="skills__panel-header"
            style={{
              borderBottomColor: active.color + '30',
            }}
          >
            <div
              className="skills__panel-icon"
              style={{
                background: active.color + '18',
                color: active.color,
              }}
            >
              <active.Icon size={22} />
            </div>

            <div className="skills__panel-meta">
              <h3
                className="skills__panel-title"
                style={{ color: active.color }}
              >
                {active.title}
              </h3>

              <p className="skills__panel-sub">
                {active.skills.length} technologies
              </p>
            </div>

            <div className="skills__legend">

              {Object.entries(tagConfig).map(([k, v]) => (
                <span
                  key={k}
                  className="skills__legend-item"
                >
                  <span
                    className="skills__legend-dot"
                    style={{ background: v.color }}
                  />

                  {v.label}
                </span>
              ))}
            </div>
          </div>

          <div className="skills__pills">

            {active.skills.map((skill, index) => (
              <SkillPill
                key={index}
                skill={skill}
                catColor={active.color}
              />
            ))}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;