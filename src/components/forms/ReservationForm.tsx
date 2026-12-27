import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { HOTEL_CONFIG } from '../../config/hotel';
import { useLocale, useTranslations } from '../../i18n/I18nContext';
import { submitReservationRequest, type SubmissionResult } from '../../services/inquiryService';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ReservationForm() {
  const t = useTranslations('reservation');
  const { locale } = useLocale();
  const [searchParams] = useSearchParams();

  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') ?? '');
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') ?? '');
  const [adults, setAdults] = useState(Number(searchParams.get('adults') ?? 2));
  const [children, setChildren] = useState(Number(searchParams.get('children') ?? 0));
  const [roomPreference, setRoomPreference] = useState('toConfirm');
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!guestName.trim() || !email.trim() || !phone.trim() || !checkIn || !checkOut) {
      setError(t('validation.required'));
      return;
    }

    if (checkOut <= checkIn) {
      setError(t('validation.dates'));
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setError(t('validation.email'));
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitReservationRequest({
        checkIn,
        checkOut,
        adults,
        children,
        roomPreference,
        guestName: guestName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
        locale,
      });
      setResult(response);
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const mailSubject = encodeURIComponent(
      `Demande de réservation ${result.referenceCode} — ${guestName}`
    );
    const mailBody = encodeURIComponent(
      [
        `Référence : ${result.referenceCode}`,
        `Nom : ${guestName}`,
        `E-mail : ${email}`,
        `Téléphone : ${phone}`,
        `Arrivée : ${checkIn}`,
        `Départ : ${checkOut}`,
        `Adultes : ${adults}`,
        `Enfants : ${children}`,
        `Préférence : ${t(`fields.roomOptions.${roomPreference}`)}`,
        message ? `Message : ${message}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );

    return (
      <div className="bg-white border border-hairline p-8 md:p-10">
        <div className="flex items-start gap-4 mb-6">
          <CheckCircleIcon className="w-7 h-7 text-navy shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-serif text-3xl text-navy mb-2">{t('success.title')}</h2>
            <p className="text-sm text-gold-dark font-medium tabular-nums">
              {t('success.reference')} · {result.referenceCode}
            </p>
          </div>
        </div>

        <p className="text-sm md:text-base leading-relaxed text-muted mb-8">
          {t('success.body')}
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href={`mailto:${HOTEL_CONFIG.contact.email}?subject=${mailSubject}&body=${mailBody}`}
            className="btn-primary"
          >
            {t('success.mailtoCta')}
          </a>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="btn-outline-navy"
          >
            {t('success.newRequest')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="bg-white border border-hairline p-8 md:p-10">
      <div className="mb-8 p-5 bg-ivory border border-hairline">
        <p className="text-sm font-medium text-navy mb-1">{t('disclaimerTitle')}</p>
        <p className="text-sm text-muted leading-relaxed">{t('disclaimerBody')}</p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 p-4 bg-ivory border border-navy/30 text-sm text-navy"
        >
          <ExclamationTriangleIcon className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="res-checkin" className="form-label">
            {t('fields.checkIn')} *
          </label>
          <input
            id="res-checkin"
            type="date"
            required
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="form-control"
          />
        </div>

        <div>
          <label htmlFor="res-checkout" className="form-label">
            {t('fields.checkOut')} *
          </label>
          <input
            id="res-checkout"
            type="date"
            required
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="form-control"
          />
        </div>

        <div>
          <label htmlFor="res-adults" className="form-label">
            {t('fields.adults')}
          </label>
          <select
            id="res-adults"
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
            className="form-control"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="res-children" className="form-label">
            {t('fields.children')}
          </label>
          <select
            id="res-children"
            value={children}
            onChange={(e) => setChildren(Number(e.target.value))}
            className="form-control"
          >
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="res-room" className="form-label">
            {t('fields.roomPreference')}
          </label>
          <select
            id="res-room"
            value={roomPreference}
            onChange={(e) => setRoomPreference(e.target.value)}
            className="form-control"
          >
            {(['toConfirm', 'business', 'couple', 'family', 'suite'] as const).map((key) => (
              <option key={key} value={key}>
                {t(`fields.roomOptions.${key}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="res-name" className="form-label">
            {t('fields.guestName')} *
          </label>
          <input
            id="res-name"
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder={t('fields.guestNamePlaceholder')}
            className="form-control"
          />
        </div>

        <div>
          <label htmlFor="res-email" className="form-label">
            {t('fields.email')} *
          </label>
          <input
            id="res-email"
            type="email"
            required
            dir="ltr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('fields.emailPlaceholder')}
            className="form-control"
          />
        </div>

        <div>
          <label htmlFor="res-phone" className="form-label">
            {t('fields.phone')} *
          </label>
          <input
            id="res-phone"
            type="tel"
            required
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t('fields.phonePlaceholder')}
            className="form-control"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="res-message" className="form-label">
            {t('fields.message')}
          </label>
          <textarea
            id="res-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t('fields.messagePlaceholder')}
            className="form-control resize-none"
          />
        </div>
      </div>

      <div className="mt-8">
        <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto disabled:opacity-60">
          {submitting ? t('submitting') : t('submit')}
        </button>
      </div>
    </form>
  );
}
