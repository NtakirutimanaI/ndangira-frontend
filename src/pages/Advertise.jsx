import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Megaphone, ExternalLink, ArrowRight, PlayCircle, ChevronLeft, ChevronRight } from '../components/icons';
import api from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import EmptyState from '../components/EmptyState';
import { mediaUrl } from '../utils/media';
import { usePageTitle } from '../hooks/usePageTitle';
import { useLanguage } from '../context/LanguageContext';

const resolveMediaUrl = mediaUrl;

const toEmbedUrl = (url) => {
  if (!url) return '';
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = u.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : '';
    }
    if (host.includes('youtube.com')) {
      const id = u.searchParams.get('v');
      if (id) return `https://www.youtube.com/embed/${id}`;
      if (u.pathname.startsWith('/embed/')) return url;
      if (u.pathname.startsWith('/shorts/')) return `https://www.youtube.com/embed/${u.pathname.split('/')[2] || ''}`;
    }
    if (host.includes('linkedin.com')) {
      return '';
    }
    if (host.includes('tiktok.com')) {
      const parts = u.pathname.split('/').filter(Boolean);
      const vidIdx = parts.indexOf('video');
      if (vidIdx >= 0 && parts[vidIdx + 1]) return `https://www.tiktok.com/embed/v2/${parts[vidIdx + 1]}`;
      return '';
    }
    if (host.includes('instagram.com')) {
      const m = u.pathname.match(/\/(p|reel|tv)\/([^/]+)/);
      if (m) return `https://www.instagram.com/${m[1]}/${m[2]}/embed`;
      return '';
    }
  } catch (_) {}
  return '';
};

const getYoutubeId = (src) => {
  if (!src) return '';
  const m = src.match(/\/embed\/([^?]+)/);
  return m ? m[1] : '';
};

const VideoThumb = ({ slide, active }) => {
  const ytId = slide.type === 'embed' ? getYoutubeId(slide.src) : '';
  const thumb = ytId ? `https://img.youtube.com/vi/${ytId}/mqdefault.jpg` : '';
  const title = slide.ad?.title || 'Video';
  const company = slide.ad?.companyName || '';

  return (
    <div className={`w-full flex gap-2 p-1.5 rounded-lg transition text-left ${active ? 'bg-green-50' : 'hover:bg-gray-50'}`}>
      <div className="relative w-28 sm:w-32 aspect-video bg-gray-800 rounded overflow-hidden shrink-0">
        {thumb ? (
          <img src={thumb} alt="" className="w-full h-full object-cover" />
        ) : slide.type === 'file' ? (
          <video src={slide.src} className="w-full h-full object-cover" muted preload="metadata" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-800">
            <PlayCircle className="h-6 w-6 text-amber-400" />
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <PlayCircle className="h-5 w-5 text-white drop-shadow" />
        </div>
      </div>
      <div className="min-w-0 flex-1 py-0.5">
        <p className={`text-xs sm:text-sm font-medium leading-snug line-clamp-2 ${active ? 'text-green-700' : 'text-gray-900'}`}>{title}</p>
        <p className="text-xs text-gray-600 mt-0.5 truncate">{company}</p>
      </div>
    </div>
  );
};

const Advertise = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  const { t } = useLanguage();
  usePageTitle(t('nav.advertise'));

  useEffect(() => {
    (async () => {
      setLoading(true);
      try { const res = await api.get('/ads'); setAds(res.data?.data || []); }
      catch { setError(t('ads.failed')); }
      finally { setLoading(false); }
    })();
  }, [t]);

  const slides = useMemo(() => {
    const out = [];
    ads.forEach((ad) => {
      (ad.videos || []).forEach((v, i) => out.push({ type: 'file', src: resolveMediaUrl(v), ad, key: `${ad._id}-vf${i}` }));
      (ad.videoLinks || []).forEach((link, i) => {
        const embed = toEmbedUrl(link);
        if (embed) out.push({ type: 'embed', src: embed, ad, key: `${ad._id}-ve${i}` });
        else out.push({ type: 'link', src: link, ad, key: `${ad._id}-vl${i}` });
      });
    });
    return out;
  }, [ads]);

  useEffect(() => { setIdx(0); }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const cur = slides[idx % slides.length];
    const delay = cur?.type === 'file' ? 15000 : 10000;
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % slides.length);
        setVisible(true);
      }, 350);
    }, delay);
    return () => clearInterval(id);
  }, [slides.length, idx]);

  const go = (dir) => {
    if (slides.length <= 1) return;
    setVisible(false);
    setTimeout(() => {
      setIdx((i) => (i + dir + slides.length) % slides.length);
      setVisible(true);
    }, 250);
  };

  const select = (i) => {
    if (i === idx) return;
    setVisible(false);
    setTimeout(() => { setIdx(i); setVisible(true); }, 200);
  };

  const current = slides[idx % (slides.length || 1)];

  return (
    <div className="page">
      <div className="shell">
        <section className="mb-14 grid overflow-hidden rounded-3xl bg-green-700 text-white lg:grid-cols-[1.5fr_1fr]">
          <div className="p-7 sm:p-10">
            <h1 className="h-page text-white">{t('home.adTitle')}</h1>
            <p className="mt-3 max-w-xl text-white/85">{t('home.adSub')}</p>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {[1, 2, 3, 4].map((n) => <div key={n}><h2 className="font-sans font-semibold text-gold-400">{t(`home.ad${n}`)}</h2><p className="mt-0.5 text-sm text-white/85">{t(`home.ad${n}d`)}</p></div>)}
            </div>
          </div>
          <div className="bg-green-800 p-7 sm:p-10">
            <p className="text-sm text-white/80">{t('home.adFrom')}</p>
            <p className="font-display text-4xl font-semibold text-gold-500">5,000 RWF</p>
            <div className="mt-3 flex flex-wrap gap-2">{['monthly', 'yearly', 'custom'].map((k) => <span key={k} className="pill border border-white/30">{t(`home.${k}`)}</span>)}</div>
            <h2 className="mt-7 font-sans text-sm font-semibold">{t('ads.how')}</h2>
            <ol className="mt-2 list-inside list-decimal space-y-1.5 text-sm text-white/85">{[1, 2, 3].map((n) => <li key={n}>{t(`ads.step${n}`)}</li>)}</ol>
            <Link to="/dashboard" className="btn btn-gold mt-7">{t('home.adCta')}<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
        <h2 className="h-section">{t('ads.featured')}</h2>
        <p className="mb-6 mt-2 text-gray-600">{t('ads.subtitle')}</p>

        {error && <Alert message={error} />}

        {loading ? (
          <div className="py-20 flex justify-center"><LoadingSpinner /></div>
        ) : slides.length === 0 ? (
          <EmptyState Icon={Megaphone} text={`${t('ads.none')} ${t('ads.noneHint')}`} />
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 min-w-0">
              <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-card">
                <div className={`absolute inset-0 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>
                  {current?.type === 'file' ? (
                    <video key={current.key} src={current.src} className="w-full h-full object-contain bg-black" controls autoPlay muted playsInline />
                  ) : current?.type === 'embed' ? (
                    <iframe key={current.key} src={current.src} title={current.ad?.title || 'Ad video'} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                  ) : current?.type === 'link' ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 text-center p-6">
                      <PlayCircle className="h-14 w-14 text-amber-400 mb-3" />
                      <p className="text-white font-semibold mb-3">{current.ad?.title || 'Video'}</p>
                      <a href={current.src} target="_blank" rel="noreferrer" className="btn btn-gold">{t('ads.openVideo')} <ExternalLink className="h-4 w-4" /></a>
                    </div>
                  ) : null}
                </div>
                {slides.length > 1 && (
                  <>
                    <button onClick={() => go(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/90 hover:bg-white text-gray-900 flex items-center justify-center shadow" aria-label="Previous"><ChevronLeft className="h-4 w-4" /></button>
                    <button onClick={() => go(1)} className="absolute right-2 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/90 hover:bg-white text-gray-900 flex items-center justify-center shadow" aria-label="Next"><ChevronRight className="h-4 w-4" /></button>
                  </>
                )}
              </div>

              <div className="mt-4">
                <h2 className="text-2xl font-semibold">{current?.ad?.title}</h2>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  {current?.ad?.targetUrl && (
                    <a href={current.ad.targetUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                      {t('ads.visit')} <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <aside className="w-full lg:w-80 xl:w-96 shrink-0">
              <div className="card overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                  <h3 className="text-sm font-semibold">{t('ads.videos')}</h3>
                  <span className="text-xs tabular-nums text-gray-600">{idx + 1}/{slides.length}</span>
                </div>
                <div className="max-h-[70vh] overflow-y-auto p-1.5 space-y-1">
                  {slides.map((s, i) => (
                    <button key={s.key} type="button" onClick={() => select(i)} className="w-full">
                      <VideoThumb slide={s} active={i === idx} />
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};

export default Advertise;
