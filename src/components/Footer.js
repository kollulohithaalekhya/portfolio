import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__logo">LAK</span>
            <p className="footer__tagline">Building the web, one line at a time.</p>
          </div>

          <div className="footer__links">
            <div className="footer__col">
              <h4>Navigate</h4>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#certifications">Certifications</a>
            </div>
            <div className="footer__col">
              <h4>Connect</h4>
              <a href="https://github.com/kollulohithaalekhya" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/lohitha-alekhya-kollu" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="mailto:alekhyakollu@gmail.com">Email</a>
              <a href="tel:+919652902359">Phone</a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Lohitha Alekhya Kollu. Built with React & ❤️</p>
          <p className="footer__location">📍 Kakinada, Andhra Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
