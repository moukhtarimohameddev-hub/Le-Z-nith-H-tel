import { useState, type FormEvent } from 'react';
import { CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { HOTEL_CONFIG } from '../../config/hotel';
import { useLocale, useTranslations } from '../../i18n/I18nContext';
import { submitContactInquiry, type SubmissionResult } from '../../services/inquiryService';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBJECT_KEYS = ['general', 'reservation', 'spa', 'dining', 'meetings'] as const;

export function ContactForm() {
  const t = useTranslations('contact.form');
  const { locale } = useLocale();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState<string>('general');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t('errorRequired'));
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setError(t('errorEmail'));
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitContactInquiry({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject,
        message: message.trim(),
        locale,
      });
      setResult(response);
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="bg-white border border-hairline p-8 md:p-10">
        <div className="flex items-start gap-4 mb-5">
          <CheckCircleIcon className="w-6 h-6 text-navy shrink-0 mt-0.5" aria-hidden="true" />
          <h3 className="font-serif text-2xl text-navy">{t('successTitle')}</h3>
        </div>
        <p className="text-sm leading-relaxed text-muted mb-7">
          {t('successBody').replace('{ref}', result.referenceCode)}
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={`mailto:${HOTEL_CONFIG.contact.email}?subject=${encodeURIComponent(
              `${t(`subjects.${subject}`)} — ${name}`
            )}&body=${encodeURIComponent(message)}`}
            className="btn-primary"
          >
            {HOTEL_CONFIG.contact.email}
          </a>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setName('');
              setEmail('');
              setPhone('');
              setMessage('');
            }}
            className="btn-outline-navy"
          >
            {t('sendAnother')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white border border-hairline p-8 md:p-10 space-y-6">
      <div>
        <h2 className="font-serif text-3xl text-navy mb-2">{t('title')}</h2>
        <p className="text-sm text-muted">{t('subtitle')}</p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-ivory border border-navy/30 text-sm text-navy"
        >
          <ExclamationTriangleIcon className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="form-label">
            {t('name')} *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('namePlaceholder')}
            className="form-control"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="form-label">
            {t('email')} *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('emailPlaceholder')}
            className="form-control"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-phone" className="form-label">
            {t('phone')}
          </label>
          <input
            id="contact-phone"
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t('phonePlaceholder')}
            className="form-control"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="form-label">
            {t('subject')}
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="form-control"
          >
            {SUBJECT_KEYS.map((key) => (
              <option key={key} value={key}>
                {t(`subjects.${key}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="form-label">
          {t('message')} *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t('messagePlaceholder')}
          className="form-control resize-none"
        />
      </div>

      <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-60">
        {submitting ? t('submitting') : t('submit')}
      </button>
    </form>
  );
}
