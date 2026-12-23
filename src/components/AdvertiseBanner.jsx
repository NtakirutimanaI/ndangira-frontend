import { useEffect, useMemo, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { mediaUrl, sizedImage } from '../utils/media';
import { useLanguage } from '../context/LanguageContext';
import { Megaphone, ArrowRight } from './icons';

const resolveMediaUrl = mediaUrl;

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const fetchBrandVideo = async () => {
  try {
    const res = await api.get('/settings');
    if (res.data?.data?.brandVideoUrl) {
      return resolveMediaUrl(res.data.data.brandVideoUrl);
    }
  } catch (_) {}
  return null;
};

const AdvertiseBanner = () => {
  const [properties, setProperties] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [ads, setAds] = useState([]);
  const [brandVideo, setBrandVideo] = useState(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const videoRef = useRef(null);
  const { t } = useLanguage();

  const loadInitialData = async () => {
    let mounted = true;
    try {
      const [pRes, jRes, aRes, sRes] = await Promise.allSettled([
        api.get('/properties'),
        api.get('/jobs'),
        api.get('/ads'),
        api.get('/settings'),
      ]);
      if (!mounted) return;
      if (pRes.status === 'fulfilled') setProperties(pRes.value.data?.data || []);
      if (jRes.status === 'fulfilled') setJobs(jRes.value.data?.data || []);
      if (aRes.status === 'fulfilled') setAds(aRes.value.data?.data || []);
      if (sRes.status === 'fulfilled' && sRes.value.data?.data?.brandVideoUrl) {
        setBrandVideo(resolveMediaUrl(sRes.value.data.data.brandVideoUrl));
      }
    } catch (_) {}
  };

  useEffect(() => {
    loadInitialData();
    
    // Listen for settings updates from AdminDashboard
    const handleSettingsUpdate = async () => {
      const videoUrl = await fetchBrandVideo();
      setBrandVideo(videoUrl);
    };
    
    window.addEventListener('settings-updated', handleSettingsUpdate);
    return () => {
      window.removeEventListener('settings-updated', handleSettingsUpdate);
    };
  }, []);

  // Build rotating images from properties/jobs/ads
  const items = useMemo(() => {
    const propItems = properties.flatMap((p) => {
      const imgs = (p.images && p.images.length ? p.images : []).map(resolveMediaUrl).filter(Boolean);
      if (imgs.length) return imgs.map((img, i) => ({ key: `p-${p._id}-${i}`, image: img, label: p.title || 'Property', type: 'image' }));
      return [];
    });
    const jobItems = jobs.flatMap((j) => {
      const imgs = (j.images && j.images.length ? j.images : []).map(resolveMediaUrl).filter(Boolean);
      if (imgs.length) return imgs.map((img, i) => ({ key: `j-${j._id}-${i}`, image: img, label: j.title || j.company || 'Job', type: 'image' }));
      return [];
    });
    const adItems = ads.flatMap((a) => {
      const imgs = (a.images && a.images.length ? a.images : (a.imageUrl ? [a.imageUrl] : [])).map(resolveMediaUrl).filter(Boolean);
      if (imgs.length) return imgs.map((img, i) => ({ key: `a-${a._id}-${i}`, image: img, label: a.title || a.companyName || 'Ad', type: 'image' }));
      return [];
    });
    const mixed = shuffle([...propItems, ...adItems, ...jobItems]);
    if (mixed.length === 0) {
      return [
        { key: 'f1', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=300&q=60', label: 'Homes', type: 'image' },
        { key: 'f2', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=300&q=60', label: 'Cars', type: 'image' },
        { key: 'f3', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=300&q=60', label: 'Plots', type: 'image' },
      ];
    }
    return mixed;
  }, [properties, jobs, ads]);

  const displayItems = useMemo(() => items.filter(item => item.image), [items]);
  const currentImage = displayItems[index % displayItems.length];

  // Rotate images every 3 seconds
  useEffect(() => {
    if (displayItems.length <= 1) return;
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % displayItems.length);
        setVisible(true);
      }, 400);
    }, 3000);
    return () => clearInterval(id);
  }, [displayItems.length]);

  // Handle brand video ended - loop it
  const handleVideoEnded = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleVideoError = () => {
    setBrandVideo(null);
  };

  const adVideo = ads.flatMap((a) => (a.videos || []).map((v) => ({ src: mediaUrl(v), title: a.title || a.companyName })))[0];
  const thumb = 'h-7 w-12 shrink-0 overflow-hidden rounded-md bg-white/10 ring-1 ring-white/20';

  return (
    <div className="h-10 bg-green-900 text-white">
      <div className="shell flex h-full items-center gap-3">
        <Link to="/advertise" className="group flex min-w-0 flex-1 items-center gap-2.5 text-xs sm:text-[13px]">
          <Megaphone className="h-4 w-4 text-gold-500" />
          <span className="whitespace-nowrap font-semibold text-gold-400">{t('nav.advertise')}</span>
          <span className="hidden truncate text-white/80 md:inline">{t('banner.text')}</span>
          <ArrowRight className="h-3.5 w-3.5 text-gold-400 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <div className="flex items-center gap-2">
          {brandVideo && (
            <div className={thumb}>
              <video ref={videoRef} src={brandVideo} className="h-full w-full object-cover" autoPlay muted playsInline preload="metadata" aria-hidden="true" onEnded={handleVideoEnded} onError={handleVideoError} />
            </div>
          )}
          {adVideo && (
            <Link to="/advertise" className={thumb} title={adVideo.title} aria-label={adVideo.title}>
              <video src={adVideo.src} className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" />
            </Link>
          )}
          {currentImage && (
            <div className={`${thumb} transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>
              <img src={sizedImage(currentImage.image, 120)} alt="" className="h-full w-full object-cover" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvertiseBanner;
