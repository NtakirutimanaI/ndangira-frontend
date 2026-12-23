import { Home, Car, LandPlot, Hammer } from '../components/icons';

export const TYPES = [
  { key: 'house', Icon: Home, label: 'search.house', plural: 'home.cat.houses', desc: 'home.cat.housesDesc', photo: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6' },
  { key: 'car', Icon: Car, label: 'search.car', plural: 'home.cat.cars', desc: 'home.cat.carsDesc', photo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70' },
  { key: 'plot', Icon: LandPlot, label: 'search.plot', plural: 'home.cat.plots', desc: 'home.cat.plotsDesc', photo: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef' },
  { key: 'material', Icon: Hammer, label: 'search.material', plural: 'home.cat.materials', desc: 'home.cat.materialsDesc', photo: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837' },
];

export const DISTRICTS = ['Kigali', 'Gasabo', 'Kicukiro', 'Nyarugenge', 'Bugesera', 'Burera', 'Gakenke', 'Gatsibo', 'Gicumbi', 'Gisagara', 'Huye', 'Kamonyi', 'Karongi', 'Kayonza', 'Kirehe', 'Muhanga', 'Musanze', 'Ngoma', 'Ngororero', 'Nyabihu', 'Nyagatare', 'Nyamagabe', 'Nyamasheke', 'Nyanza', 'Nyaruguru', 'Rubavu', 'Ruhango', 'Rulindo', 'Rusizi', 'Rutsiro', 'Rwamagana'];

export const typeLabel = (t, type) => {
  const found = TYPES.find((x) => x.key === type);
  return found ? t(found.label) : type;
};
export const dealLabel = (t, p) => (p.transactionType === 'sale' ? t('dash.propForSale') : t('dash.propForRent'));
export const conditionLabel = (t, p) => (p.condition === 'new' ? t('dash.propNew') : t('dash.propUsed'));
export const placeText = (p) => [p.area, p.city].filter(Boolean).join(', ');
export const priceText = (p) => (p.price != null ? `${Number(p.price).toLocaleString('en-US')} ${p.currency || 'RWF'}` : '—');
export const localized = (p, field, lang) => (lang === 'rw' && p[`${field}Rw`]) || p[field];

const has = (values, needle) => values.filter(Boolean).join(' ').toLowerCase().includes(needle.trim().toLowerCase());
export const matchesPlace = (p, place) => !place?.trim() || has([p.area, p.city, p.location, p.address], place);
export const matchesKeyword = (p, q) => !q?.trim() || has([p.title, p.titleRw, p.description, p.descriptionRw, p.area, p.city, p.address], q);

export const timeAgo = (date, lang) => {
  if (!date) return '';
  const days = Math.round((Date.now() - new Date(date)) / 86400000);
  const f = new Intl.RelativeTimeFormat(lang === 'rw' ? ['rw', 'en'] : 'en', { numeric: 'auto' });
  if (days < 30) return f.format(-days, 'day');
  if (days < 365) return f.format(-Math.round(days / 30), 'month');
  return f.format(-Math.round(days / 365), 'year');
};
export const whatsappLink = (phone, text) => {
  const digits = (phone || '').replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : '';
};
