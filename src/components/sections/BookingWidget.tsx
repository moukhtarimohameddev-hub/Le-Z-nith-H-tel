import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarDaysIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { useTranslations } from '../../i18n/I18nContext';

export function BookingWidget() {
  const t = useTranslations('reservation');
  const tCommon = useTranslations('common');
  const navigate = useNavigate();

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState('2');
  const [children, setChildren] = useState('0');

  const handleContinue = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (adults) params.set('adults', adults);
    if (children) params.set('children', children);
    const query = params.toString();
    navigate(query ? `/reservation?${query}` : '/reservation');
  };

  return (
    <section className="relative z-20 -mt-8 md:-mt-10">
      <div className="container-site">
        <form
          onSubmit={handleContinue}
          aria-label={t('kicker')}
          className="bg-white border border-hairline shadow-sm p-6 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5 lg:items-end">
            <div>
              <label htmlFor="quick-checkin" className="form-label flex items-center gap-2">
                <CalendarDaysIcon className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                {t('fields.checkIn')}
              </label>
              <input
                id="quick-checkin"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="form-control"
              />
            </div>

            <div>
              <label htmlFor="quick-checkout" className="form-label flex items-center gap-2">
                <CalendarDaysIcon className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                {t('fields.checkOut')}
              </label>
              <input
                id="quick-checkout"
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="form-control"
              />
            </div>

            <div>
              <label htmlFor="quick-adults" className="form-label flex items-center gap-2">
                <UserGroupIcon className="w-4 h-4 text-gold-dark" aria-hidden="true" />
                {t('fields.adults')}
              </label>
              <select
                id="quick-adults"
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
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
              <label htmlFor="quick-children" className="form-label">
                {t('fields.children')}
              </label>
              <select
                id="quick-children"
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className="form-control"
              >
                {[0, 1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn-primary w-full py-3.5">
              {tCommon('requestStay')}
            </button>
          </div>
          <p className="mt-4 text-xs text-muted">{t('disclaimerBody')}</p>
        </form>
      </div>
    </section>
  );
}
