import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { EMAIL, LINKS } from '../i18n/translations.js';

const EMPTY = { name: '', email: '', message: '' };

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;

  const [form, setForm] = useState(EMPTY);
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
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  const direct = [
    { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
    { label: 'LinkedIn', ...LINKS.linkedin, blank: true },
    { label: 'GitHub', ...LINKS.github, blank: true },
    { label: 'CV', value: c.cv, href: LINKS.cv, blank: true },
  ];

  return (
    <section className="contact band" id="contatti" aria-labelledby="contatti-title">
      <div className="wrap">
        <div>
          <h2 id="contatti-title">{c.title}</h2>
          <p className="lead">{c.tag}</p>
          <dl>
            {direct.map((d) => (
              <div key={d.label}>
                <dt>{d.label}</dt>
                <dd>
                  <a href={d.href} {...(d.blank && { target: '_blank', rel: 'noreferrer' })}>
                    {d.value}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt>{c.area[0]}</dt>
              <dd>{c.area[1]}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="cf-name">{c.form.name}</label>
          <input id="cf-name" name="name" required autoComplete="name" value={form.name} onChange={handleChange} />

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

          <label htmlFor="cf-message">{c.form.message}</label>
          <textarea id="cf-message" name="message" rows="5" required value={form.message} onChange={handleChange} />

          <button className="button" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? c.form.sending : c.form.submit}
          </button>

          <p className="status" role="status">
            {status === 'success' && c.form.success}
            {status === 'error' && c.form.error}
          </p>
        </form>
      </div>
    </section>
  );
}
