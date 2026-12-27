import { MapPinIcon, PhoneIcon, EnvelopeIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import { HOTEL_CONFIG } from '../config/hotel';
import { HOTEL_IMAGES } from '../config/images';
import { useTranslations } from '../i18n/I18nContext';
import { PageHero } from '../components/ui/PageHero';
import { ContactForm } from '../components/forms/ContactForm';
import { SeoHead } from '../components/ui/SeoHead';

export function ContactPage() {
  const t = useTranslations('contact');
  const tCommon = useTranslations('common');

  return (
    <>
      <SeoHead page="contact" />

      <PageHero
        kicker={t('kicker')}
        title={t('title')}
        subtitle={t('subtitle')}
        mediaSlot={HOTEL_IMAGES.hotelLobby}
      />

      <section className="section-space bg-ivory">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Official Contact Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white border border-hairline p-8">
                <h2 className="font-serif text-3xl text-navy mb-6">{t('infoTitle')}</h2>

                <dl className="space-y-6 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-navy mb-1">{t('addressLabel')}</dt>
                      <dd className="text-muted leading-relaxed">
                        {HOTEL_CONFIG.address.street}
                        <br />
                        {HOTEL_CONFIG.address.city}, {HOTEL_CONFIG.address.country}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <PhoneIcon className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-navy mb-1">{t('phoneLabel')}</dt>
                      <dd>
                        <a
                          href={HOTEL_CONFIG.contact.phoneHref}
                          dir="ltr"
                          className="text-muted hover:text-navy transition-colors tabular-nums"
                        >
                          {HOTEL_CONFIG.contact.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <EnvelopeIcon className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-navy mb-1">{t('emailLabel')}</dt>
                      <dd>
                        <a
                          href={HOTEL_CONFIG.contact.emailHref}
                          dir="ltr"
                          className="text-muted hover:text-navy transition-colors"
                        >
                          {HOTEL_CONFIG.contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ChatBubbleLeftRightIcon
                      className="w-5 h-5 text-gold-dark shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-medium text-navy mb-1">{t('whatsappLabel')}</dt>
                      <dd>
                        <a
                          href={HOTEL_CONFIG.contact.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-navy underline underline-offset-4 hover:text-gold-dark transition-colors"
                        >
                          {t('whatsappCta')}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-8 pt-6 border-t border-hairline flex flex-wrap gap-3">
                  <a
                    href={HOTEL_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold"
                  >
                    {tCommon('whatsapp')}
                  </a>
                  <a
                    href={HOTEL_CONFIG.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-navy"
                  >
                    {tCommon('viewOnMap')}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="mt-14 bg-white border border-hairline overflow-hidden">
            <iframe
              title={t('mapTitle')}
              src={HOTEL_CONFIG.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[420px] border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
