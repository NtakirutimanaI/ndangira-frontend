import { useEffect, useState } from 'react';
import { Search, ChevronDown } from './icons';
import { useLanguage } from '../context/LanguageContext';
import { DISTRICTS, TYPES } from '../utils/listing';

export const EMPTY_FILTERS = { q: '', area: '', type: '', transactionType: '', condition: '', maxPrice: '' };
export const PRICE_STEPS = [100000, 500000, 1000000, 5000000, 20000000, 50000000, 100000000, 200000000];
export const priceStep = (n) => `${Number(n).toLocaleString('en-US')} RWF`;

export const Select = ({ label, id, children, ...props }) => (
  <div>
    <label htmlFor={id} className="label">{label}</label>
    <div className="relative">
      <select id={id} className="field appearance-none pr-9" {...props}>{children}</select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
    </div>
  </div>
);

// `compact` is the home hero version, which leaves out the condition field.
const SearchFilters = ({ onSearch, initial, compact }) => {
  const { t } = useLanguage();
  const [form, setForm] = useState({ ...EMPTY_FILTERS, ...initial });
  const key = JSON.stringify(initial || {});
  useEffect(() => { setForm({ ...EMPTY_FILTERS, ...JSON.parse(key) }); }, [key]);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const places = form.area && !DISTRICTS.includes(form.area) ? [form.area, ...DISTRICTS] : DISTRICTS;

  return (
    <form role="search" onSubmit={(e) => { e.preventDefault(); onSearch(form); }} className="rounded-3xl border border-gray-200 bg-white p-4 text-left shadow-lift sm:p-5">
      <div className={`grid gap-3 sm:grid-cols-2 ${compact ? 'lg:grid-cols-[1fr_1fr_1fr_1.2fr_auto]' : 'lg:grid-cols-4'} lg:items-end`}>
        {!compact && <div className="sm:col-span-2"><Keyword t={t} value={form.q} onChange={set('q')} /></div>}
        <Select id="f-type" label={t('search.category')} value={form.type} onChange={set('type')}>
          <option value="">{t('search.all')}</option>
          {TYPES.map((x) => <option key={x.key} value={x.key}>{t(x.plural)}</option>)}
        </Select>
        <Select id="f-area" label={t('property.location')} value={form.area} onChange={set('area')}>
          <option value="">{t('home.anyLocation')}</option>
          {places.map((d) => <option key={d} value={d}>{d}</option>)}
        </Select>
        <Select id="f-deal" label={t('search.transaction')} value={form.transactionType} onChange={set('transactionType')}>
          <option value="">{t('search.all')}</option>
          <option value="sale">{t('search.forSale')}</option>
          <option value="rent">{t('search.forRent')}</option>
          <option value="lease">{t('search.forLease')}</option>
        </Select>
        {!compact && (
          <Select id="f-cond" label={t('search.condition')} value={form.condition} onChange={set('condition')}>
            <option value="">{t('search.all')}</option>
            <option value="new">{t('search.new')}</option>
            <option value="used">{t('search.used')}</option>
          </Select>
        )}
        {!compact && (
          <Select id="f-max" label={t('search.maxPrice')} value={form.maxPrice} onChange={set('maxPrice')}>
            <option value="">{t('search.anyPrice')}</option>
            {PRICE_STEPS.map((n) => <option key={n} value={n}>{priceStep(n)}</option>)}
          </Select>
        )}
        {compact && <Keyword t={t} value={form.q} onChange={set('q')} />}
        <button type="submit" className="btn btn-gold sm:col-span-2 lg:col-span-1"><Search className="h-4 w-4" />{t('search.button')}</button>
      </div>
    </form>
  );
};

const Keyword = ({ t, ...props }) => (
  <div>
    <label htmlFor="f-q" className="label">{t('home.keyword')}</label>
    <input id="f-q" type="search" className="field" placeholder={t('home.keywordPlaceholder')} {...props} />
  </div>
);

export default SearchFilters;
