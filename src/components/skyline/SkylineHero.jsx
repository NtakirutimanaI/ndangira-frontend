import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Building from './Building';
import { PRICE_STEPS, priceStep } from '../SearchFilters';
import { ChevronDown, Search, ArrowRight } from '../icons';
import { useLanguage } from '../../context/LanguageContext';
import { DISTRICTS, TYPES } from '../../utils/listing';

const Field = ({ id, label, children, ...props }) => (
  <div className="min-w-0 px-1 lg:border-r lg:border-gray-300 lg:px-6 lg:first:pl-2 lg:[&:nth-child(4)]:border-r-0">
    <label htmlFor={id} className="block font-display text-lg font-medium text-gray-900">{label}</label>
    <div className="relative">
      <select id={id} className="h-9 w-full cursor-pointer appearance-none truncate rounded-md bg-transparent pr-6 text-sm text-green-600" {...props}>{children}</select>
      <ChevronDown className="pointer-events-none absolute right-0 top-2.5 h-4 w-4 text-green-600" />
    </div>
  </div>
);

const SkylineSearch = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [form, setForm] = useState({ transactionType: 'sale', area: '', type: '', maxPrice: '', q: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    navigate(`/search?${new URLSearchParams(Object.entries(form).filter(([, v]) => v.trim()))}`);
  };
  const tab = 'min-h-[44px] px-4 font-display text-base font-medium transition-colors sm:px-7 sm:text-lg';
  return (
    <form role="search" onSubmit={submit} className="mx-auto w-full max-w-5xl">
      <div className="mx-auto flex w-fit overflow-hidden rounded-t-2xl bg-gray-200">
        {[['sale', 'sky.buy'], ['rent', 'sky.rent'], ['lease', 'sky.lease']].map(([value, label]) => (
          <button key={value} type="button" aria-pressed={form.transactionType === value} onClick={() => setForm((f) => ({ ...f, transactionType: value }))} className={`${tab} ${form.transactionType === value ? 'bg-white text-gray-900' : 'text-green-600 hover:text-gray-900'}`}>{t(label)}</button>
        ))}
        <Link to="/dashboard" className={`${tab} grid place-items-center text-green-600 hover:text-gray-900`}>{t('sky.sell')}</Link>
      </div>
      <div className="grid gap-4 rounded-3xl bg-white p-5 text-left shadow-lift sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-center lg:gap-0">
        <Field id="s-area" label={t('property.location')} value={form.area} onChange={set('area')}>
          <option value="">{t('home.anyLocation')}</option>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </Field>
        <Field id="s-type" label={t('search.category')} value={form.type} onChange={set('type')}>
          <option value="">{t('search.all')}</option>{TYPES.map((x) => <option key={x.key} value={x.key}>{t(x.plural)}</option>)}
        </Field>
        <Field id="s-max" label={t('search.maxPrice')} value={form.maxPrice} onChange={set('maxPrice')}>
          <option value="">{t('search.anyPrice')}</option>{PRICE_STEPS.map((n) => <option key={n} value={n}>{priceStep(n)}</option>)}
        </Field>
        <div className="min-w-0 px-1 lg:px-6">
          <label htmlFor="s-q" className="block font-display text-lg font-medium text-gray-900">{t('home.keyword')}</label>
          <input id="s-q" type="search" value={form.q} onChange={set('q')} placeholder={t('home.keywordPlaceholder')} className="h-9 w-full rounded-md bg-transparent text-sm text-green-600 placeholder:text-green-600" />
        </div>
        <button type="submit" aria-label={t('search.button')} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-gold-500 font-semibold text-gray-900 hover:bg-gold-400 sm:col-span-2 lg:col-span-1 lg:h-16 lg:w-16"><Search className="h-6 w-6" /><span className="lg:hidden">{t('search.button')}</span></button>
      </div>
    </form>
  );
};

const SkylineHero = () => {
  const { t } = useLanguage();
  return (
    <section className="relative">
      <div className="relative overflow-hidden bg-green-800 pt-36 sm:pt-[150px]" style={{ backgroundImage: 'radial-gradient(60% 40% at 78% 52%, rgb(var(--green-600) / .8), transparent), radial-gradient(45% 30% at 15% 40%, rgb(var(--green-700)), transparent)' }}>
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-white">
          <h1 className="font-display text-5xl font-medium leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            {t('sky.h1')}<br />{t('sky.h2')}{' '}
            <span className="relative inline-block px-2">
              {t('sky.circle')}
              <svg viewBox="0 0 160 84" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute -inset-x-2 -bottom-2 top-0 h-[112%] w-[calc(100%+16px)] text-gold-500"><path d="M78 9C48 0 6 6 4 38c-2 30 40 42 82 41 40-1 71-13 70-39C155 12 100 6 58 13" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
            </span>{' '}{t('sky.h3')}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-[15px] leading-relaxed text-white/85 sm:text-base">{t('home.heroSubtitle')}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link to="/listings" className="btn btn-gold px-6">{t('home.browseListings')}<ArrowRight className="h-4 w-4" /></Link>
            <Link to="/register" className="btn btn-ghost-light px-6">{t('home.joinAsOwner')}</Link>
          </div>
        </div>
        <div className="relative -mt-2 h-[420px] sm:h-[460px] lg:-mt-6 lg:h-[clamp(420px,33vw,640px)]"><Building text={t('sky.arc')} /></div>
        <svg viewBox="0 0 1600 60" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 -bottom-px h-10 w-full text-ivory"><path fill="currentColor" d="M0 22l38 7 30-9 46 11 61-8 29 9 72-12 40 13 66-6 51-11 34 14 80-5 47 9 62-13 55 8 41-10 70 14 58-7 36 9 74-14 44 11 63-4 38-12 77 15 52-8 45 6 67-13 40 12 71-8 53 10 60-9V60H0z" /></svg>
      </div>
      <div className="relative z-20 -mt-36 px-3 sm:-mt-32 sm:px-6"><SkylineSearch /></div>
    </section>
  );
};
export default SkylineHero;
