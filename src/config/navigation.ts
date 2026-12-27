export interface NavItem {
  key: 'rooms' | 'dining' | 'wellness' | 'meetings' | 'gallery' | 'contact' | 'reservation';
  path: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { key: 'rooms', path: '/rooms' },
  { key: 'dining', path: '/dining' },
  { key: 'wellness', path: '/wellness' },
  { key: 'meetings', path: '/meetings' },
  { key: 'gallery', path: '/gallery' },
];

export const FOOTER_NAV: NavItem[] = [
  { key: 'rooms', path: '/rooms' },
  { key: 'dining', path: '/dining' },
  { key: 'wellness', path: '/wellness' },
  { key: 'meetings', path: '/meetings' },
  { key: 'gallery', path: '/gallery' },
  { key: 'contact', path: '/contact' },
  { key: 'reservation', path: '/reservation' },
];
