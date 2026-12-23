import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { ArrowRight, MapPin, Phone, HandCoins, Megaphone, Building2, Star, Sparkles, Check, SearchX } from '../components/icons';
import SearchFilters from '../components/SearchFilters';
import PropertyCard from '../components/PropertyCard';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';
import EmptyState from '../components/EmptyState';
import { CardSkeletons } from '../components/LoadingSpinner';
import { CleanMedia, CLEAN_POINTS, findCleanAd } from '../components/KigaliClean';
import SkylineHero from '../components/skyline/SkylineHero';
import SkylineIntro from '../components/skyline/SkylineIntro';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { sizedImage } from '../utils/media';
import { TYPES } from '../utils/listing';

const slides = [
  { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9' },
  { src: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6' },
  { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef' },
  { src: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837' },
  { video: true, src: 'https://videos.pexels.com/video-files/2103099/2103099-hd_1920_1080_30fps.mp4' },
];

const Hero = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState([0]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setTimeout(() => setCurrent((c) => (c + 1) % slides.length), 8000);
    return () => clearTimeout(id);
  }, [current]);
  // Slides are only downloaded once they are first shown.
  useEffect(() => { setSeen((s) => (s.includes(current) ? s : [...s, current])); }, [current]);

  const search = (f) => {
    const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v.trim()));
    navigate(`/search?${q}`);
  };

  return (
    <section className="relative pt-28">
      <div className="absolute inset-x-0 top-0 h-[70%] bg-green-700" />
      <div className="relative mx-auto max-w-[1360px] px-3 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] bg-green-900 sm:rounded-[40px]">
          {slides.map((s, i) => seen.includes(i) && (
            <div key={s.src} aria-hidden="true" className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}>
              {s.video ? <video src={s.src} autoPlay muted loop playsInline className="h-full w-full object-cover" /> : <img src={sizedImage(s.src, 1600)} alt="" className="h-full w-full object-cover" />}
            </div>
          ))}
          <div className="absolute inset-0 bg-green-950/60" />
          <div className="absolute left-1/2 top-0 hidden -translate-x-1/2 rounded-b-3xl bg-green-700 px-3 pb-3 sm:block">
            <Link to="/keep-kigali-clean" className="flex items-center gap-2 rounded-full bg-ivory py-1 pl-1 pr-3 text-xs font-medium text-gray-900 hover:bg-white">
              <span className="rounded-full bg-green-700 px-2.5 py-1 text-white">{t('home.chip')}</span>{t('nav.clean')}<ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 pb-28 pt-16 text-center text-white sm:pb-32 sm:pt-24">
            <h1 className="text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]">{t('home.heroTitle')}</h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/90 sm:text-lg">{t('home.heroSubtitle')}</p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link to="/listings" className="btn btn-gold px-7">{t('home.browseListings')}</Link>
              <Link to="/register" className="btn btn-ghost-light px-7">{t('home.joinAsOwner')}</Link>
            </div>
            <div className="mt-6 flex">
              {slides.map((s, i) => (
                <button key={s.src} type="button" onClick={() => setCurrent(i)} aria-label={t('home.slide', { n: i + 1 })} aria-current={i === current} className="grid h-8 w-8 place-items-center"><span className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-gold-500' : 'w-2 bg-white/60'}`} /></button>
              ))}
            </div>
          </div>
        </div>
        <div className="relative mx-auto -mt-20 max-w-5xl px-2 sm:-mt-16 sm:px-6"><SearchFilters compact onSearch={search} /></div>
      </div>
    </section>
  );
};

const Heading = ({ title, sub, children }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div><h2 className="h-section">{title}</h2>{sub && <p className="mt-2 max-w-2xl text-gray-600">{sub}</p>}</div>
    {children}
  </div>
);

const Home = () => {
  const { t } = useLanguage();
  const skyline = useTheme().theme === 'skyline';
  const [properties, setProperties] = useState(null);
  const [failed, setFailed] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [ads, setAds] = useState([]);
  const [job, setJob] = useState(null);
  usePageTitle('');

  useEffect(() => {
    api.get('/properties').then((r) => setProperties(r.data?.data || [])).catch(() => setFailed(true));
    api.get('/jobs').then((r) => setJobs(r.data?.data || [])).catch(() => {});
    api.get('/ads').then((r) => setAds(r.data?.data || [])).catch(() => {});
  }, []);

  const featured = useMemo(() => [...(properties || [])].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8), [properties]);
  const countText = (key) => {
    if (!properties) return ' ';
    const n = properties.filter((p) => p.type === key).length;
    return n === 0 ? t('home.countNone') : n === 1 ? t('home.countOne') : t('home.count', { n });
  };
  const viewAll = 'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-green-700 hover:underline';

  return (
    <div className="bg-ivory">
      {skyline ? <><SkylineHero /><SkylineIntro /></> : <Hero />}

      <section className="shell pt-20">
        <Heading title={t('home.featured')} sub={t('home.featuredSub')}><Link to="/listings" className={viewAll}>{t('home.viewAll')}<ArrowRight className="h-4 w-4" /></Link></Heading>
        {failed ? <EmptyState Icon={SearchX} text={t('listings.failed')} /> : properties && !featured.length ? <EmptyState Icon={SearchX} text={t('listings.none')} /> : (
          <div className={`grid gap-6 sm:grid-cols-2 ${featured.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'}`}>
            {properties ? featured.map((p) => <PropertyCard key={p._id} property={p} />) : <CardSkeletons count={4} />}
          </div>
        )}
      </section>

      <section className="shell pt-20">
        <Heading title={t('home.searchByCategory')} sub={t('home.chooseLookingFor')} />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {skyline ? TYPES.map(({ key, Icon, plural, desc }) => (
            <Link key={key} to={`/search?type=${key}`} className="group flex min-h-[220px] flex-col rounded-[32px] bg-white p-5 transition-colors hover:bg-gold-500 sm:p-6">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-green-800 text-gold-500"><Icon className="h-6 w-6" /></span>
              <h3 className="mt-auto pt-6 font-display text-2xl font-medium text-gray-900">{t(plural)}</h3>
              <span className="mt-1 text-sm text-gray-700 group-hover:text-gray-900">{t(desc)}</span>
              <span className="mt-2 text-xs font-semibold text-green-600 group-hover:text-gray-900">{countText(key)}</span>
            </Link>
          )) : TYPES.map(({ key, Icon, plural, desc, photo }) => (
            <Link key={key} to={`/search?type=${key}`} className="group relative flex h-60 flex-col justify-end overflow-hidden rounded-2xl p-4 text-white sm:h-72 sm:p-5">
              <img src={sizedImage(photo, 560)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/40 to-transparent" />
              <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white text-green-700"><Icon className="h-5 w-5" /></span>
              <h3 className="relative font-display text-2xl font-semibold">{t(plural)}</h3>
              <span className="relative mt-0.5 text-sm text-white/90">{t(desc)}</span>
              <span className="relative mt-2 text-xs font-semibold text-gold-400">{countText(key)}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mt-20 border-y border-gray-200 bg-white py-16">
        <div className="shell">
          <Heading title={t('home.howItWorks')} sub={t('home.howSub')} />
          <div className="grid gap-8 md:grid-cols-3">
            {[[MapPin, 'home.searchByLocation', 'home.searchByLocationDesc'], [Phone, 'home.directContact', 'home.directContactDesc'], [HandCoins, 'home.pay10percent', 'home.pay10percentDesc']].map(([Icon, a, b]) => (
              <div key={a}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-green-50 text-green-700"><Icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-semibold">{t(a)}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-gray-600">{t(b)}</p>
              </div>
            ))}
          </div>
          <p className="mt-9 rounded-xl bg-gold-50 px-4 py-3 text-sm text-gold-800">{t('home.feeNote')}</p>
        </div>
      </section>

      <section className="shell pt-20">
        <div className="grid overflow-hidden rounded-3xl bg-green-700 text-white lg:grid-cols-[1.5fr_1fr]">
          <div className="p-7 sm:p-10 lg:p-12">
            <h2 className="h-section text-white">{t('home.adTitle')}</h2>
            <p className="mt-3 max-w-xl text-white/85">{t('home.adSub')}</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[[Megaphone, 1], [Building2, 2], [Star, 3], [Sparkles, 4]].map(([Icon, n]) => (
                <div key={n} className="flex gap-3"><Icon className="mt-0.5 h-5 w-5 text-gold-500" /><div><h3 className="font-semibold">{t(`home.ad${n}`)}</h3><p className="mt-0.5 text-sm text-white/80">{t(`home.ad${n}d`)}</p></div></div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center bg-green-800 p-7 sm:p-10">
            <p className="text-sm text-white/80">{t('home.adFrom')}</p>
            <p className="font-display text-5xl font-semibold text-gold-500">5,000 <span className="text-2xl">RWF</span></p>
            <p className="mt-6 text-sm text-white/80">{t('home.adPeriods')}</p>
            <div className="mt-2 flex flex-wrap gap-2">{['monthly', 'yearly', 'custom'].map((k) => <span key={k} className="pill border border-white/30 text-white">{t(`home.${k}`)}</span>)}</div>
            <Link to="/advertise" className="btn btn-gold mt-8 self-start px-7">{t('home.adCta')}<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {jobs.length > 0 && (
        <section className="shell pt-20">
          <Heading title={t('home.jobsTitle')} sub={t('home.jobsSub')}><Link to="/jobs" className={viewAll}>{t('home.allJobs')}<ArrowRight className="h-4 w-4" /></Link></Heading>
          <div className="grid gap-6 lg:grid-cols-2">{jobs.slice(0, 4).map((j) => <JobCard key={j._id} job={j} onView={setJob} />)}</div>
        </section>
      )}

      <section className="shell pt-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <CleanMedia ad={findCleanAd(ads)} />
          <div>
            <h2 className="h-section">{t('clean.title')}</h2>
            <p className="mt-3 text-gray-600">{t('clean.sub')}</p>
            <ul className="mt-6 space-y-3">{CLEAN_POINTS.map(([Icon, n]) => <li key={n} className="flex items-center gap-3 text-[15px] font-medium"><Icon className="h-5 w-5 text-green-600" />{t(`clean.${n}`)}</li>)}</ul>
            <Link to="/keep-kigali-clean" className="btn btn-primary mt-7">{t('clean.cta')}<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gray-900">
          <img src={sizedImage(slides[1].src, 1400)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-950/80 to-green-950/30" />
          <div className="relative max-w-2xl p-7 text-white sm:p-12">
            <h2 className="h-section text-white">{t('home.ownerTitle')}</h2>
            <p className="mt-3 text-white/90">{t('home.ownerSub')}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">{[1, 2, 3, 4].map((n) => <li key={n} className="flex gap-2.5 text-sm"><Check className="mt-0.5 h-4 w-4 text-gold-500" />{t(`home.owner${n}`)}</li>)}</ul>
            <Link to="/dashboard" className="btn btn-gold mt-8 px-7">{t('footer.publishProperty')}<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      {job && <JobModal job={job} onClose={() => setJob(null)} />}
    </div>
  );
};

export default Home;
