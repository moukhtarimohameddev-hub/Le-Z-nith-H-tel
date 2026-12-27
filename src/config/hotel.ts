export const HOTEL_CONFIG = {
  brandName: 'Le Zénith Hôtel & Spa',
  shortName: 'Le Zénith',
  city: 'Casablanca',
  country: 'Maroc',
  countryEn: 'Morocco',
  countryAr: 'المغرب',
  address: {
    street: 'Route d’El Jadida, Angle 1077, Lissasfa',
    city: 'Casablanca',
    country: 'Maroc',
    full: 'Route d’El Jadida, Angle 1077, Lissasfa, Casablanca, Maroc',
  },
  contact: {
    phoneDisplay: '+212 522 89 49 49',
    phoneHref: 'tel:+212522894949',
    whatsappNumber: '212522894949',
    whatsappHref: 'https://wa.me/212522894949',
    email: 'reservation@lezenithhotel.com',
    emailHref: 'mailto:reservation@lezenithhotel.com',
  },
  maps: {
    embedUrl:
      'https://maps.google.com/maps?q=Route+d%27El+Jadida,+Angle+1077,+Lissasfa,+Casablanca,+Morocco&t=&z=15&ie=UTF8&iwloc=&output=embed',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Le+Z%C3%A9nith+H%C3%B4tel+%26+Spa+Route+d%27El+Jadida+Lissasfa+Casablanca',
  },
  /**
   * Production domain used for canonical URLs and sitemap generation.
   * Leave empty until the official domain is confirmed.
   */
  productionUrl: '' as string,
  /**
   * Verified hotel highlights only. Do not add unconfirmed ratings, prices, or awards.
   */
  verifiedFacilities: {
    indoorHeatedPool: true,
    spa: true,
    dining: true,
    meetings: true,
    accommodation: true,
  },
} as const;
