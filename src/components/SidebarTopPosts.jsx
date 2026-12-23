import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';
import { sizedImage } from '../utils/media';
import { localized, placeText, priceText } from '../utils/listing';
import { Mail, CheckCircle2 } from './icons';

const SidebarTopPosts = () => {
  const { t, lang } = useLanguage();
  const [properties, setProperties] = useState([]);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get('/properties').then((res) => setProperties((res.data?.data || []).slice(0, 5))).catch(() => {});
  }, []);

  const onSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setError('');
    setSubmitting(true);
    try {
      await api.post('/subscribers', { email: email.trim() });
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      setError(err.response?.data?.error || t('sidebar.subFailed'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside className="space-y-5 lg:sticky lg:top-24">
      <div className="card p-5">
        <h2 className="font-display text-xl font-semibold">{t('sidebar.topPosts')}</h2>
        {properties.length === 0 ? <p className="mt-3 text-sm text-gray-600">{t('sidebar.noPosts')}</p> : (
          <ul className="mt-2 divide-y divide-gray-200">
            {properties.map((p) => (
              <li key={p._id}>
                <Link to={`/listings/${p._id}`} className="group flex items-center gap-3 py-3">
                  <span className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-gray-100">{p.images?.[0] && <img src={sizedImage(p.images[0], 160)} alt="" loading="lazy" className="h-full w-full object-cover" />}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold group-hover:text-green-700">{localized(p, 'title', lang)}</span>
                    <span className="block truncate text-xs text-gray-600">{placeText(p)}</span>
                    <span className="block text-xs font-semibold tabular-nums text-green-700">{priceText(p)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="rounded-2xl bg-green-700 p-5 text-white">
        <h2 className="font-display text-xl font-semibold">{t('sidebar.subscribe')}</h2>
        {subscribed ? <p role="status" className="mt-3 flex items-center gap-2 text-sm"><CheckCircle2 className="h-4 w-4 text-gold-500" />{t('sidebar.subscribed')}</p> : (
          <form onSubmit={onSubscribe} className="mt-4 space-y-3">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} aria-label={t('sidebar.email')} placeholder={t('sidebar.email')} className="field" />
            {error && <p role="alert" className="text-sm text-gold-200">{error}</p>}
            <button type="submit" disabled={submitting} className="btn btn-gold w-full"><Mail className="h-4 w-4" />{t('sidebar.subscribeBtn')}</button>
          </form>
        )}
      </div>
    </aside>
  );
};

export default SidebarTopPosts;
