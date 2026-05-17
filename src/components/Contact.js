import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate form send
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__left">
            <div className="section-tag">Contact</div>
            <h2 className="section-title">Let's work<br />together</h2>
            <p className="contact__text">
              I'm open to internships, collaborations, and project opportunities.
              Whether you have a question or just want to say hello — my inbox is always open!
            </p>

            <div className="contact__methods">
              <a href="mailto:alekhyakollu@gmail.com" className="contact__method">
                <div className="contact__method-icon">✉️</div>
                <div>
                  <div className="contact__method-label">Email</div>
                  <div className="contact__method-value">alekhyakollu@gmail.com</div>
                </div>
              </a>
              <a href="tel:+919652902359" className="contact__method">
                <div className="contact__method-icon">📱</div>
                <div>
                  <div className="contact__method-label">Phone</div>
                  <div className="contact__method-value">+91 9652902359</div>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/lohitha-alekhya-kollu" target="_blank" rel="noopener noreferrer" className="contact__method">
                <div className="contact__method-icon">💼</div>
                <div>
                  <div className="contact__method-label">LinkedIn</div>
                  <div className="contact__method-value">Lohitha Alekhya K</div>
                </div>
              </a>
              <a href="https://github.com/kollulohithaalekhya" target="_blank" rel="noopener noreferrer" className="contact__method">
                <div className="contact__method-icon">🐙</div>
                <div>
                  <div className="contact__method-label">GitHub</div>
                  <div className="contact__method-value">kollulohithaalekhya</div>
                </div>
              </a>
            </div>
          </div>

          <div className="contact__right">
            {status === 'success' ? (
              <div className="contact__success">
                <div className="contact__success-icon">🎉</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. I'll get back to you soon!</p>
                <button className="btn btn-outline" onClick={() => setStatus('idle')}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__form-group">
                  <label className="contact__label">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="contact__input"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="contact__form-group">
                  <label className="contact__label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="contact__input"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div className="contact__form-group">
                  <label className="contact__label">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className="contact__input contact__textarea"
                    placeholder="Tell me about your project..."
                    rows={5}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className={`btn btn-primary contact__submit ${status === 'sending' ? 'sending' : ''}`}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <span className="contact__spinner" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
