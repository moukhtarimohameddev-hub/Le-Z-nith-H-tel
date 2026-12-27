import { PhoneIcon, EnvelopeIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import { HOTEL_CONFIG } from '../config/hotel';
import { HOTEL_IMAGES } from '../config/images';
import { useTranslations } from '../i18n/I18nContext';
import { PageHero } from '../components/ui/PageHero';
import { ReservationForm } from '../components/forms/ReservationForm';
import { SeoHead } from '../components/ui/SeoHead';

export function ReservationPage() {
  const t = useTranslations('reservation');
  const tCommon = useTranslations('common');

  return (
    <>
      <SeoHead page="reservation" />

      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        subtitle={t('subtitle')}
        mediaSlot={HOTEL_IMAGES.heroMain}
      />

      <section className="section-space bg-ivory">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ReservationForm />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-navy text-white p-8">
                <h2 className="font-serif text-2xl text-white mb-3">{t('quickHelp.title')}</h2>
                <div className="editorial-divider mb-5" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-white/75 mb-7">
                  {t('quickHelp.description')}
                </p>

                <div className="space-y-4 text-sm">
                  <a
                    href={HOTEL_CONFIG.contact.phoneHref}
                    dir="ltr"
                    className="flex items-center gap-3 text-white hover:text-gold-soft transition-colors tabular-nums"
                  >
                    <PhoneIcon className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
                    <span>{HOTEL_CONFIG.contact.phoneDisplay}</span>
                  </a>

                  <a
                    href={HOTEL_CONFIG.contact.emailHref}
                    dir="ltr"
                    className="flex items-center gap-3 text-white hover:text-gold-soft transition-colors break-all"
                  >
                    <EnvelopeIcon className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
                    <span>{HOTEL_CONFIG.contact.email}</span>
                  </a>

                  <a
                    href={HOTEL_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-white hover:text-gold-soft transition-colors"
                  >
                    <ChatBubbleLeftRightIcon className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
                    <span>{tCommon('whatsapp')}</span>
                  </a>
                </div>
              </div>

              <div className="bg-white border border-hairline p-8 text-sm text-muted leading-relaxed">
                <p className="font-medium text-navy mb-2">{HOTEL_CONFIG.brandName}</p>
                <p>
                  {HOTEL_CONFIG.address.street}
                  <br />
                  {HOTEL_CONFIG.address.city}, {HOTEL_CONFIG.address.country}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
