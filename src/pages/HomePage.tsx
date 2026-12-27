import { Link } from 'react-router-dom';
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { HOTEL_CONFIG } from '../config/hotel';
import { GALLERY_ITEMS, HOTEL_IMAGES } from '../config/images';
import { useTranslations } from '../i18n/I18nContext';
import { Hero } from '../components/sections/Hero';
import { BookingWidget } from '../components/sections/BookingWidget';
import { AboutSection } from '../components/sections/AboutSection';
import { RoomsPreview } from '../components/sections/RoomsPreview';
import { HotelMedia } from '../components/ui/HotelMedia';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SeoHead } from '../components/ui/SeoHead';

export function HomePage() {
  const tDining = useTranslations('home.dining');
  const tWellness = useTranslations('home.wellness');
  const tMeetings = useTranslations('home.meetings');
  const tGallery = useTranslations('home.gallery');
  const tLocation = useTranslations('home.location');
  const tContact = useTranslations('contact');
  const tCommon = useTranslations('common');

  const galleryPreview = GALLERY_ITEMS.slice(0, 4);

  return (
    <>
      <SeoHead page="home" />

      <Hero />
      <BookingWidget />
      <AboutSection />
      <RoomsPreview />

      {/* Dining Preview */}
      <section className="section-space bg-ivory">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 lg:order-2">
              <SectionHeading
                kicker={tDining('kicker')}
                title={tDining('title')}
                description={tDining('description')}
              />
              <div className="mt-8">
                <Link to="/dining" className="btn-outline-navy">
                  {tDining('cta')}
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 lg:order-1">
              <HotelMedia slot={HOTEL_IMAGES.diningHero} aspectClass="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      {/* Spa & Indoor Heated Pool Spotlight */}
      <section className="section-space bg-navy text-white">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                kicker={tWellness('kicker')}
                title={tWellness('title')}
                description={tWellness('description')}
                theme="dark"
              />
              <div className="mt-8 border-t border-white/15 pt-6 grid sm:grid-cols-2 gap-4 text-sm text-white/85">
                <p>{tWellness('highlightPool')}</p>
                <p>{tWellness('highlightSpa')}</p>
              </div>
              <div className="mt-8">
                <Link to="/wellness" className="btn-gold">
                  {tWellness('cta')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HotelMedia
                slot={HOTEL_IMAGES.spaHero}
                aspectClass="aspect-[16/10]"
                className="border-white/15"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Meetings & Events Preview */}
      <section className="section-space bg-white border-b border-hairline">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                kicker={tMeetings('kicker')}
                title={tMeetings('title')}
                description={tMeetings('description')}
              />
              <div className="mt-8">
                <Link to="/meetings" className="btn-outline-navy">
                  {tMeetings('cta')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HotelMedia slot={HOTEL_IMAGES.meetingsHero} aspectClass="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section-space bg-ivory">
        <div className="container-site">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
            <SectionHeading
              kicker={tGallery('kicker')}
              title={tGallery('title')}
              description={tGallery('description')}
            />
            <Link to="/gallery" className="btn-outline-navy self-start md:self-auto">
              {tGallery('cta')}
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {galleryPreview.map((slot) => (
              <Link key={slot.id} to="/gallery" className="group block">
                <HotelMedia
                  slot={slot}
                  aspectClass="aspect-[4/3]"
                  compact
                  className="transition-opacity duration-300 group-hover:opacity-90"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Preview */}
      <section className="section-space bg-white border-t border-hairline">
        <div className="container-site">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <SectionHeading
                  kicker={tLocation('kicker')}
                  title={tLocation('title')}
                  description={tLocation('description')}
                />

                <dl className="mt-10 space-y-6 text-sm border-t border-hairline pt-8">
                  <div className="flex items-start gap-3">
                    <MapPinIcon className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-navy mb-1">{tContact('addressLabel')}</dt>
                      <dd className="text-muted">
                        {HOTEL_CONFIG.address.street}, {HOTEL_CONFIG.address.city}, {HOTEL_CONFIG.address.country}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <PhoneIcon className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="font-medium text-navy mb-1">{tContact('phoneLabel')}</dt>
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
                      <dt className="font-medium text-navy mb-1">{tContact('emailLabel')}</dt>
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
                </dl>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary">
                  {tCommon('contactUs')}
                </Link>
                <a
                  href={HOTEL_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-navy"
                >
                  {tCommon('whatsapp')}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[360px] bg-ivory border border-hairline overflow-hidden">
              <iframe
                title={tContact('mapTitle')}
                src={HOTEL_CONFIG.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[360px] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
