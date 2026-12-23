import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from '../components/icons';
import api from '../services/api';
import SearchFilters, { EMPTY_FILTERS } from '../components/SearchFilters';
import PropertyCard from '../components/PropertyCard';
import PropertyDetailsModal from '../components/PropertyDetailsModal';
import { CardSkeletons } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import EmptyState from '../components/EmptyState';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import SidebarTopPosts from '../components/SidebarTopPosts';
import { matchesKeyword, matchesPlace } from '../utils/listing';

const Search = () => {
  const [params, setParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [status, setStatus] = useState('loading');
  const [selected, setSelected] = useState(null);
  const { t } = useLanguage();
  usePageTitle(t('nav.search'));
  const query = params.toString();
  const filters = Object.fromEntries(Object.keys(EMPTY_FILTERS).map((k) => [k, params.get(k) || '']));

  useEffect(() => {
    let current = true;
    const f = Object.fromEntries(new URLSearchParams(query));
    const request = new URLSearchParams();
    if (f.type) request.set('type', f.type);
    // The API stores sale and rent only, so leases are found among rentals.
    if (f.transactionType) request.set('transactionType', f.transactionType === 'lease' ? 'rent' : f.transactionType);
    if (f.condition) request.set('condition', f.condition);
    setStatus('loading');
    api.get(`/search/properties?${request}`)
      .then((res) => {
        if (!current) return;
        setProperties((res.data?.data || []).filter((p) => matchesPlace(p, f.area) && matchesKeyword(p, f.q) && (!Number(f.maxPrice) || p.price <= Number(f.maxPrice))));
        setStatus('ready');
      })
      .catch(() => current && setStatus('error'));
    return () => { current = false; };
  }, [query]);

  const search = (f) => setParams(Object.fromEntries(Object.entries(f).filter(([, v]) => v.trim())));

  return (
    <div className="page">
      <div className="shell">
        <h1 className="h-page">{t('search.title')}</h1>
        <p className="mb-6 mt-2 text-gray-600">{t('search.sub')}</p>
        <SearchFilters onSearch={search} initial={filters} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="min-w-0">
            <h2 className="mb-4 text-2xl font-semibold" aria-live="polite">{t('search.results')}{status === 'ready' && ` (${properties.length})`}</h2>
            {status === 'error' ? <Alert message={t('search.failed')} /> : status === 'loading' ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"><CardSkeletons count={3} /></div>
            ) : properties.length === 0 ? (
              <EmptyState Icon={SearchX} text={t('search.none')}><button type="button" onClick={() => setParams({})} className="btn btn-outline">{t('listings.clear')}</button></EmptyState>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{properties.map((p) => <PropertyCard key={p._id} property={p} onView={setSelected} />)}</div>
            )}
          </div>
          <SidebarTopPosts />
        </div>
      </div>
      {selected && <PropertyDetailsModal property={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default Search;
