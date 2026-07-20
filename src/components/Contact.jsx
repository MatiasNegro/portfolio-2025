import { useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="section" id="contatti" aria-labelledby="contatti-title">
      <div className="section-head" data-reveal>
        <span className="section-num">{c.num}</span>
        <h2 id="contatti-title">{c.title}</h2>
        <span className="section-tag">{c.tag}</span>
      </div>

      <div className="contact-grid">
        <div data-reveal>
          <h3 className="contact-sub">{c.directTitle}</h3>
          <ul className="direct-list">
            {c.direct.map((item) => (
              <li key={item.id}>
                <span className="direct-label">{item.label}</span>
                <a
                  className="u-link direct-value"
                  href={item.href}
                  target={item.id === 'email' ? undefined : '_blank'}
                  rel={item.id === 'email' ? undefined : 'noreferrer'}
                >
                  {item.value}
                  {item.id !== 'email' && <ArrowUpRight size={15} aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} data-reveal>
          <h3 className="contact-sub">{c.formTitle}</h3>

          <div className="form-field">
            <label htmlFor="cf-name">{c.form.name}</label>
            <input
              id="cf-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="cf-email">{c.form.email}</label>
            <input
              id="cf-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-field">
            <label htmlFor="cf-message">{c.form.message}</label>
            <textarea
              id="cf-message"
              name="message"
              rows="5"
              required
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <button className="submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? c.form.sending : c.form.submit}
            <Send size={14} aria-hidden="true" />
          </button>

          {status === 'success' && (
            <p className="form-status is-success" role="status">
              {c.form.success}
            </p>
          )}
          {status === 'error' && (
            <p className="form-status is-error" role="alert">
              {c.form.error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
