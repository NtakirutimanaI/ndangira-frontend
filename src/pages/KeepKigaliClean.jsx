import { useEffect, useState } from 'react';
import api from '../services/api';
import { ExternalLink, MessageCircle } from '../components/icons';
import { CleanMedia, CLEAN_POINTS, findCleanAd } from '../components/KigaliClean';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';

const KeepKigaliClean = () => {
  const { t } = useLanguage();
  const [ad, setAd] = useState(null);
  usePageTitle(t('nav.clean'));
  useEffect(() => { api.get('/ads').then((r) => setAd(findCleanAd(r.data?.data || []) || null)).catch(() => {}); }, []);
  return (
    <div className="page">
      <div className="shell">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="h-page">{t('clean.title')}</h1>
            <p className="mt-4 max-w-lg text-lg text-gray-600">{t('clean.sub')}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="https://wa.me/250787832490?text=Keep%20Kigali%20Clean" target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle className="h-4 w-4" />{t('clean.contact')}</a>
              {ad?.targetUrl && <a href={ad.targetUrl} target="_blank" rel="noreferrer" className="btn btn-outline">{t('ads.visit')}<ExternalLink className="h-4 w-4" /></a>}
              {(ad?.videoLinks || []).map((v) => <a key={v} href={v} target="_blank" rel="noreferrer" className="btn btn-outline">{t('clean.watch')}<ExternalLink className="h-4 w-4" /></a>)}
            </div>
          </div>
          <CleanMedia ad={ad} />
        </div>
        <ul className="mt-14 grid gap-x-10 border-t border-gray-300 md:grid-cols-2">
          {CLEAN_POINTS.map(([Icon, n]) => (
            <li key={n} className="flex gap-4 border-b border-gray-300 py-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green-700 text-white"><Icon className="h-5 w-5" /></span>
              <div><h2 className="font-sans text-lg font-semibold">{t(`clean.${n}`)}</h2><p className="mt-1 text-gray-600">{t(`clean.${n}d`)}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default KeepKigaliClean;
