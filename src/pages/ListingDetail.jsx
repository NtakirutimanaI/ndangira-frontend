import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import PropertyCard from '../components/PropertyCard';
import { ArrowLeft, SearchX } from '../components/icons';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { localized } from '../utils/listing';
import { Gallery, Badges, ContactPanel, Facts, Place } from '../components/PropertyInfo';

const ListingDetail = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [status, setStatus] = useState('loading');
  const { t, lang } = useLanguage();
  const title = property ? localized(property, 'title', lang) : '';
  usePageTitle(title || t('nav.listings'));

  useEffect(() => {
    let current = true;
    setStatus('loading');
    api.get(`/properties/${id}`)
      .then((res) => {
        if (!current) return null;
        const p = res.data.data;
        setProperty(p);
        setStatus('ready');
        return api.get('/properties').then((r) => current && setSimilar((r.data?.data || []).filter((x) => x._id !== id && x.type === p.type).slice(0, 4))).catch(() => {});
      })
      .catch(() => current && setStatus('error'));
    return () => { current = false; };
  }, [id]);

  return (
    <div className="page">
      <div className="shell">
        <Link to="/listings" className="mb-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-green-700 hover:underline"><ArrowLeft className="h-4 w-4" />{t('nav.listings')}</Link>
        {status === 'loading' ? <LoadingSpinner /> : status === 'error' || !property ? (
          <EmptyState Icon={SearchX} text={t('property.notFound')}><Link to="/listings" className="btn btn-primary">{t('home.browseListings')}</Link></EmptyState>
        ) : (
          <>
            <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
              <div className="min-w-0">
                <h1 className="h-page">{title}</h1>
                <div className="mb-5 mt-3 flex flex-wrap items-center gap-x-5 gap-y-3"><Place property={property} /><Badges property={property} /></div>
                <Gallery property={property} title={title} />
                <div className="mt-8"><Facts property={property} /></div>
              </div>
              <div className="lg:sticky lg:top-24 lg:self-start"><ContactPanel property={property} /></div>
            </div>
            {similar.length > 0 && (
              <section className="mt-14">
                <h2 className="mb-5 text-2xl font-semibold">{t('property.similar')}</h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{similar.map((p) => <PropertyCard key={p._id} property={p} />)}</div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ListingDetail;
