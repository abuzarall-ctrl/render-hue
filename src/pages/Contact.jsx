import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Contact() {
  const root = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', service: 'Web Applications', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ct-head', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' });
      gsap.from('.ct-form', { y: 30, opacity: 0, duration: 0.8, delay: 0.15, ease: 'power3.out' });
      gsap.from('.ct-info', { y: 30, opacity: 0, duration: 0.8, delay: 0.25, ease: 'power3.out' });
    }, root);
    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Frontend validation
    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.message || 'Unable to send message');
      setStatus('sent');
    } catch (error) {
      console.error('Form submission error:', error);
      setStatus('error');
    }
  };

  return (
    <div className="contact-page" ref={root}>
      <section className="rh-section ct-hero">
        <div className="rh-container ct-head">
          <span className="rh-eyebrow">Contact</span>
          <h1 className="rh-heading ct-hero__title">
            Let's talk about<br /><span className="rh-gradient-text">your project</span>
          </h1>
          <p className="ct-hero__sub">
            Fill out the form and we'll get back to you within one business day.
          </p>
        </div>
      </section>

      <section className="ct-body">
        <div className="rh-container ct-grid">
          <form className="ct-form" onSubmit={handleSubmit} aria-busy={status === 'sending'}>
            <div className="ct-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
              />
            </div>

            <div className="ct-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
              />
            </div>

            <div className="ct-field">
              <label htmlFor="service">Service</label>
              <select id="service" name="service" value={form.service} onChange={handleChange}>
                <option>Web Applications</option>
                <option>Graphic Design</option>
                <option>AI Automation</option>
                <option>Absolute Guider</option>
                <option>Not sure yet</option>
              </select>
            </div>

            <div className="ct-field">
              <label htmlFor="message">Project details</label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us a bit about what you're building..."
              />
            </div>

            <button type="submit" className="rh-btn rh-btn-primary ct-submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>

            {status === 'sent' && (
              <p className="ct-status ct-status--ok" role="status">
                Thanks. Your message has been sent and we&apos;ll reply within one business day.
              </p>
            )}
            {status === 'error' && (
              <p className="ct-status ct-status--error" role="alert">
                We couldn&apos;t send your message. Please try again or email hello@renderhue.studio.
              </p>
            )}
          </form>

          <div className="ct-info">
            <div className="ct-info__block">
              <span className="rh-section-label">Email</span>
              <a href="mailto:hello@renderhue.studio">hello@renderhue.studio</a>
            </div>
            <div className="ct-info__block">
              <span className="rh-section-label">Response time</span>
              <p>Within 1 business day</p>
            </div>
            <div className="ct-info__block">
              <span className="rh-section-label">Based in</span>
              <p>Remote-first, working worldwide</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
