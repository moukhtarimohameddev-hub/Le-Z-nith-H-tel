import type { Locale } from '../i18n/config';

export type MediaCategory = 'hotel' | 'rooms' | 'dining' | 'spa' | 'meetings';

export interface HotelImageSlot {
  id: string;
  category: MediaCategory;
  /**
   * Path or verified URL to the official Le Zénith photograph.
   * Keep `null` until an official photograph is supplied by the hotel.
   * Recommended local replacement path is documented in `suggestedFile`.
   */
  src: string | null;
  suggestedFile: string;
  aspect: '16/9' | '4/3' | '3/4' | '16/10' | '1/1';
  tone: 'navy' | 'ivory' | 'charcoal';
  alt: Record<Locale, string>;
  label: Record<Locale, string>;
}

/**
 * Centralized asset registry for Le Zénith Hôtel & Spa — Casablanca.
 * Replace `src: null` with the official hotel asset path (e.g. '/images/hotel/facade.jpg')
 * once photographs supplied by the hotel are placed in `public/images/`.
 */
export const HOTEL_IMAGES = {
  heroMain: {
    id: 'hotel-hero',
    category: 'hotel',
    src: '/assets/aistudio/facade-hero_4e6ff150.jpg',
    suggestedFile: '/images/hotel/facade-hero.jpg',
    aspect: '16/9',
    tone: 'navy',
    alt: {
      fr: 'Façade illuminée du Le Zénith Hôtel & Spa à Casablanca au crépuscule',
      en: 'Illuminated exterior facade of Le Zénith Hôtel & Spa in Casablanca at dusk',
      ar: 'الواجهة المضيئة لفندق لو زينيت آند سبا بالدار البيضاء عند الغسق',
    },
    label: {
      fr: 'Façade & arrivée',
      en: 'Exterior & arrival',
      ar: 'الواجهة والاستقبال',
    },
  },
  hotelLobby: {
    id: 'hotel-lobby',
    category: 'hotel',
    src: '/assets/aistudio/lobby_38958ebe.jpg',
    suggestedFile: '/images/hotel/lobby.jpg',
    aspect: '4/3',
    tone: 'ivory',
    alt: {
      fr: 'Hall et réception en marbre du Le Zénith Hôtel & Spa à Casablanca',
      en: 'Marble lobby and reception desk at Le Zénith Hôtel & Spa in Casablanca',
      ar: 'بهو الاستقبال الرخامي في فندق لو زينيت آند سبا بالدار البيضاء',
    },
    label: {
      fr: 'Hall & réception',
      en: 'Lobby & reception',
      ar: 'البهو والاستقبال',
    },
  },
  roomsHero: {
    id: 'rooms-hero',
    category: 'rooms',
    src: '/assets/aistudio/hero_2e48e5c6.jpg',
    suggestedFile: '/images/rooms/hero.jpg',
    aspect: '16/9',
    tone: 'navy',
    alt: {
      fr: 'Chambre spacieuse aux tons bleu canard et or du Le Zénith Hôtel & Spa',
      en: 'Spacious teal and gold bedroom at Le Zénith Hôtel & Spa',
      ar: 'غرفة واسعة بألوان الأزرق والذهبي في فندق لو زينيت آند سبا',
    },
    label: {
      fr: 'Chambres & suites',
      en: 'Rooms & suites',
      ar: 'الغرف والأجنحة',
    },
  },
  roomSlotA: {
    id: 'room-slot-a',
    category: 'rooms',
    src: '/assets/aistudio/category-1_09944511.jpg',
    suggestedFile: '/images/rooms/category-1.jpg',
    aspect: '4/3',
    tone: 'ivory',
    alt: {
      fr: 'Chambre double lumineuse avec rideaux dorés au Le Zénith Hôtel & Spa',
      en: 'Bright double room with gold drapery at Le Zénith Hôtel & Spa',
      ar: 'غرفة مزدوجة مشرقة بستائر ذهبية في فندق لو زينيت آند سبا',
    },
    label: {
      fr: 'Chambre double',
      en: 'Double room',
      ar: 'غرفة مزدوجة',
    },
  },
  roomSlotB: {
    id: 'room-slot-b',
    category: 'rooms',
    src: '/assets/aistudio/category-2_fed4d101.jpg',
    suggestedFile: '/images/rooms/category-2.jpg',
    aspect: '4/3',
    tone: 'charcoal',
    alt: {
      fr: 'Chambre twin avec deux lits simples et espace bureau au Le Zénith Hôtel & Spa',
      en: 'Twin room with two single beds and work desk at Le Zénith Hôtel & Spa',
      ar: 'غرفة بسريرين منفصلين ومكتب للعمل في فندق لو زينيت آند سبا',
    },
    label: {
      fr: 'Chambre twin',
      en: 'Twin room',
      ar: 'غرفة بسريرين',
    },
  },
  roomSlotC: {
    id: 'room-slot-c',
    category: 'rooms',
    src: '/assets/aistudio/category-3_f822bfa2.jpg',
    suggestedFile: '/images/rooms/category-3.jpg',
    aspect: '4/3',
    tone: 'navy',
    alt: {
      fr: 'Suite spacieuse avec lit king size et salon rouge velours au Le Zénith Hôtel & Spa',
      en: 'Spacious suite with king bed and crimson velvet lounge at Le Zénith Hôtel & Spa',
      ar: 'جناح واسع مع سرير كبير وصالون مخملي أحمر في فندق لو زينيت آند سبا',
    },
    label: {
      fr: 'Suite & salon',
      en: 'Suite & lounge',
      ar: 'جناح وصالون',
    },
  },
  diningHero: {
    id: 'dining-hero',
    category: 'dining',
    src: '/assets/aistudio/hero_8d61fb87.jpg',
    suggestedFile: '/images/dining/hero.jpg',
    aspect: '16/9',
    tone: 'navy',
    alt: {
      fr: 'Salle principale de restaurant du Le Zénith Hôtel & Spa à Casablanca',
      en: 'Main restaurant dining room at Le Zénith Hôtel & Spa in Casablanca',
      ar: 'قاعة المطعم الرئيسية في فندق لو زينيت آند سبا بالدار البيضاء',
    },
    label: {
      fr: 'Salle de restaurant',
      en: 'Restaurant dining room',
      ar: 'قاعة المطعم',
    },
  },
  diningDetail: {
    id: 'dining-detail',
    category: 'dining',
    src: '/assets/aistudio/table_5e1f6ab2.jpg',
    suggestedFile: '/images/dining/table.jpg',
    aspect: '4/3',
    tone: 'ivory',
    alt: {
      fr: 'Bar boisé en marbre vert et service au Le Zénith Hôtel & Spa à Casablanca',
      en: 'Wood-paneled green marble bar and guest service at Le Zénith Hôtel & Spa in Casablanca',
      ar: 'بار خشبي برخام أخضر وخدمة الضيافة في فندق لو زينيت آند سبا بالدار البيضاء',
    },
    label: {
      fr: 'Bar & service',
      en: 'Bar & service',
      ar: 'البار والخدمة',
    },
  },
  spaHero: {
    id: 'spa-hero',
    category: 'spa',
    src: '/assets/aistudio/pool-heated_dd77dfda.jpg',
    suggestedFile: '/images/spa/pool-heated.jpg',
    aspect: '16/9',
    tone: 'navy',
    alt: {
      fr: 'Piscine intérieure chauffée du Le Zénith Hôtel & Spa à Casablanca',
      en: 'Indoor heated swimming pool at Le Zénith Hôtel & Spa in Casablanca',
      ar: 'المسبح الداخلي المُدفّأ في فندق لو زينيت آند سبا بالدار البيضاء',
    },
    label: {
      fr: 'Piscine intérieure chauffée',
      en: 'Indoor heated pool',
      ar: 'المسبح الداخلي المُدفّأ',
    },
  },
  spaDetail: {
    id: 'spa-detail',
    category: 'spa',
    src: '/assets/aistudio/wellness-space_6de17a71.jpg',
    suggestedFile: '/images/spa/wellness-space.jpg',
    aspect: '4/3',
    tone: 'ivory',
    alt: {
      fr: 'Espace d’accueil et salon de détente du spa au Le Zénith Hôtel & Spa à Casablanca',
      en: 'Spa reception and relaxation lounge at Le Zénith Hôtel & Spa in Casablanca',
      ar: 'استقبال السبا وصالون الاسترخاء في فندق لو زينيت آند سبا بالدار البيضاء',
    },
    label: {
      fr: 'Espace spa & détente',
      en: 'Spa & relaxation',
      ar: 'فضاء السبا والاسترخاء',
    },
  },
  meetingsHero: {
    id: 'meetings-hero',
    category: 'meetings',
    src: '/assets/aistudio/conference_1732a14c.jpg',
    suggestedFile: '/images/meetings/conference.jpg',
    aspect: '16/9',
    tone: 'navy',
    alt: {
      fr: 'Grande salle de conférence en U avec écran de projection au Le Zénith Hôtel & Spa à Casablanca',
      en: 'Main U-shape conference hall with projection screen at Le Zénith Hôtel & Spa in Casablanca',
      ar: 'قاعة المؤتمرات الرئيسية بتصميم حرف U مع شاشة عرض في فندق لو زينيت آند سبا بالدار البيضاء',
    },
    label: {
      fr: 'Salle de conférence',
      en: 'Conference hall',
      ar: 'قاعة المؤتمرات',
    },
  },
  meetingsDetail: {
    id: 'meetings-detail',
    category: 'meetings',
    src: '/assets/aistudio/event-setup_7e75397a.jpg',
    suggestedFile: '/images/meetings/event-setup.jpg',
    aspect: '4/3',
    tone: 'charcoal',
    alt: {
      fr: 'Espace séminaire et podium avec mobilier de réunion au Le Zénith Hôtel & Spa à Casablanca',
      en: 'Seminar and podium event setup at Le Zénith Hôtel & Spa in Casablanca',
      ar: 'فضاء الندوات والمنصة للفعاليات المهنية في فندق لو زينيت آند سبا بالدار البيضاء',
    },
    label: {
      fr: 'Séminaires & réceptions',
      en: 'Seminars & receptions',
      ar: 'الندوات والاستقبالات',
    },
  },
} satisfies Record<string, HotelImageSlot>;

export const GALLERY_ITEMS: HotelImageSlot[] = [
  HOTEL_IMAGES.heroMain,
  HOTEL_IMAGES.hotelLobby,
  HOTEL_IMAGES.roomsHero,
  HOTEL_IMAGES.roomSlotA,
  HOTEL_IMAGES.roomSlotB,
  HOTEL_IMAGES.roomSlotC,
  HOTEL_IMAGES.diningHero,
  HOTEL_IMAGES.diningDetail,
  HOTEL_IMAGES.spaHero,
  HOTEL_IMAGES.spaDetail,
  HOTEL_IMAGES.meetingsHero,
  HOTEL_IMAGES.meetingsDetail,
];
