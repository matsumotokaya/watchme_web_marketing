'use client';

import { ui } from '@/lib/ui';
import { Locale, pathFor } from '@/lib/site';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';

const EMPTY = { name: '', email: '', message: '', website: '' };

export default function ContactForm({ lang }: { lang: Locale }) {
  return <Suspense fallback={null}><ContactFields lang={lang} /></Suspense>;
}

function ContactFields({ lang }: { lang: Locale }) {
  const purpose = useSearchParams().get('purpose');
  const materials = purpose === 'materials';
  const topic = materials ? ui.materials[lang] : purpose === 'business' ? ui.contact[lang] : '';
  const prefix = topic ? `【${ui.business[lang]} · ${topic}】\n` : '';
  const [formData, setFormData] = useState({ ...EMPTY, message: materials ? ui.requestText[lang] : '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) || !e.currentTarget.checkValidity()) {
      setSubmitError(ui.invalid[lang]);
      return;
    }
    setIsSubmitting(true);
    setSubmitError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, message: prefix + formData.message }),
      });
      if (!response.ok) throw new Error(`status ${response.status}`);
      setIsSent(true);
      setFormData(EMPTY);
    } catch {
      setSubmitError(ui.failed[lang]);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSent) {
    return (
      <p className="policy-intro" role="status">
        {ui.sent[lang]}
      </p>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="contact-form">
      {topic && <h2>{ui.business[lang]} · {topic}</h2>}
      <div className="form-group">
        <label htmlFor="name">{ui.name[lang]}</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required maxLength={100} className="form-input" />
      </div>

      <div className="form-group">
        <label htmlFor="email">{ui.email[lang]}</label>
        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="form-input" />
      </div>

      <div className="form-group">
        <label htmlFor="message">{ui.message[lang]}</label>
        <textarea id="message" name="message" value={formData.message} onChange={handleChange} required maxLength={5000 - prefix.length} rows={8} className="form-input form-textarea" />
      </div>

      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input type="text" id="website" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
      </div>

      <p className="form-note">
        {ui.beforePolicy[lang]}<a href={pathFor(lang, 'privacy')}>{ui.privacy[lang]}</a>{ui.afterPolicy[lang]}
      </p>

      {submitError && (
        <p className="form-error" role="alert">{submitError}</p>
      )}

      <button type="submit" className="btn-submit" disabled={isSubmitting}>
        {isSubmitting ? (ui.sending[lang]) : (ui.send[lang])}
      </button>
    </form>
  );
}
