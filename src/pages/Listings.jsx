import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import PropertyCard from '../components/PropertyCard';
import PropertyDetailsModal from '../components/PropertyDetailsModal';
import { CardSkeletons } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import EmptyState from '../components/EmptyState';
import { Heart, SearchX, ChevronDown, ChevronLeft, ChevronRight } from '../components/icons';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../hooks/useFavorites';
import { usePageTitle } from '../hooks/usePageTitle';
import SidebarTopPosts from '../components/SidebarTopPosts';
import { TYPES } from '../utils/listing';

const PER_PAGE = 12;

const Listings = () => {
  const [properties, setProperties] = useState([]);
  const [status, setStatus] = useState('loading');
  const [selected, setSelected] = useState(null);
  const [params, setParams] = useSearchParams();
  const { t } = useLanguage();
  const { ids } = useFavorites();
  usePageTitle(t('nav.listings'));

  const type = params.get('type') || '';
  const deal = params.get('transactionType') || '';
  const sort = params.get('sort') || 'newest';
  const saved = params.get('saved') === '1';
  const set = (changes) => {
    const next = new URLSearchParams(params);
    next.delete('page');
    Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next, { replace: true });
  };

  const load = useCallback(() => {
    setStatus('loading');
    api.get('/properties').then((res) => { setProperties(res.data?.data || []); setStatus('ready'); }).catch(() => setStatus('error'));
  }, []);
  useEffect(load, [load]);

  const shown = useMemo(() => {
    const by = { low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt) };
    return properties.filter((p) => (!type || p.type === type) && (!deal || p.transactionType === deal) && (!saved || ids.includes(p._id))).sort(by[sort] || by.newest);
  }, [properties, type, deal, sort, saved, ids]);
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(params.get('page')) || 1));
  const goPage = (n) => { const next = new URLSearchParams(params); next.set('page', n); setParams(next); window.scrollTo(0, 0); };

  const chip = (on) => `inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-4 text-sm transition-colors ${on ? 'border-green-700 bg-green-700 text-white' : 'border-gray-300 bg-white text-gray-700 hover:border-green-700'}`;
  const select = 'h-10 appearance-none bg-transparent pl-4 pr-9 text-sm text-gray-900 focus:outline-none';

  return (
    <div className="page">
      <div className="shell">
        <h1 className="h-page">{t('listings.title')}</h1>
        <p className="mt-2 text-gray-600">{t('listings.sub')}</p>

        <div className="my-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!type && !saved} onClick={() => set({ type: '', saved: '' })} className={chip(!type && !saved)}>{t('search.all')}</button>
            {TYPES.map(({ key, Icon, plural }) => <button key={key} type="button" aria-pressed={type === key} onClick={() => set({ type: key })} className={chip(type === key)}><Icon className="h-4 w-4" />{t(plural)}</button>)}
            <button type="button" aria-pressed={saved} onClick={() => set({ saved: saved ? '' : '1' })} className={chip(saved)}><Heart className="h-4 w-4" />{t('listings.saved')} ({ids.length})</button>
          </div>
          <div className="flex divide-x divide-gray-300 rounded-full border border-gray-300 bg-white focus-within:border-green-700">
            <span className="relative"><select aria-label={t('search.transaction')} value={deal} onChange={(e) => set({ transactionType: e.target.value })} className={select}><option value="">{t('search.all')}</option><option value="sale">{t('search.forSale')}</option><option value="rent">{t('search.forRent')}</option></select><ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4" /></span>
            <span className="relative"><select aria-label={t('listings.sort')} value={sort} onChange={(e) => set({ sort: e.target.value })} className={select}><option value="newest">{t('listings.newest')}</option><option value="low">{t('listings.low')}</option><option value="high">{t('listings.high')}</option></select><ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4" /></span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="min-w-0">
            {status === 'error' ? (
              <><Alert message={t('listings.failed')} /><button type="button" onClick={load} className="btn btn-primary">{t('listings.retry')}</button></>
            ) : status === 'loading' ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"><CardSkeletons count={6} /></div>
            ) : shown.length === 0 ? (
              <EmptyState Icon={saved ? Heart : SearchX} text={saved && !ids.length ? t('listings.noSaved') : t('listings.none')}>
                <button type="button" onClick={() => setParams({}, { replace: true })} className="btn btn-outline">{t('listings.clear')}</button>
              </EmptyState>
            ) : (
              <>
                <p aria-live="polite" className="mb-4 text-sm text-gray-600">{shown.length === 1 ? t('listings.countOne') : t('listings.count', { n: shown.length })}</p>
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {shown.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((p) => <PropertyCard key={p._id} property={p} onView={setSelected} />)}
                </div>
                {pages > 1 && (
                  <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-4 text-sm">
                    <button type="button" disabled={page === 1} onClick={() => goPage(page - 1)} className="btn btn-outline"><ChevronLeft className="h-4 w-4" />{t('listings.prev')}</button>
                    <span className="tabular-nums">{t('listings.page', { a: page, b: pages })}</span>
                    <button type="button" disabled={page === pages} onClick={() => goPage(page + 1)} className="btn btn-outline">{t('listings.next')}<ChevronRight className="h-4 w-4" /></button>
                  </nav>
                )}
              </>
            )}
          </div>
          <SidebarTopPosts />
        </div>
      </div>
      {selected && <PropertyDetailsModal property={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default Listings;
