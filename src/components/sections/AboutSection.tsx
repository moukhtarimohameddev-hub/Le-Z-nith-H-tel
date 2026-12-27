import { Link } from 'react-router-dom';
import { HOTEL_IMAGES } from '../../config/images';
import { useTranslations } from '../../i18n/I18nContext';
import { HotelMedia } from '../ui/HotelMedia';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  const t = useTranslations('home.intro');

  return (
    <section id="hotel-intro" className="section-space bg-ivory">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker={t('kicker')}
              title={t('title')}
              description={t('description')}
            />
            <p className="mt-5 text-base leading-relaxed text-muted max-w-xl">
              {t('detail')}
            </p>
            <div className="mt-8">
              <Link to="/contact" className="btn-outline-navy">
                {t('cta')}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HotelMedia slot={HOTEL_IMAGES.hotelLobby} aspectClass="aspect-[4/3]" />
          </div>
        </div>
      </div>
    </section>
  );
}
