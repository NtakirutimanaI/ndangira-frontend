import { useEffect, useState } from 'react';
import AdvertiseBanner from './AdvertiseBanner';
import Navbar from './Navbar';
import SkylineHeader from './skyline/SkylineHeader';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

// Total height is 112px (40 + 72). The advertising strip slides away on scroll to give the page more room.
const Header = ({ pinned }) => {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();
  const { theme } = useTheme();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (theme === 'skyline') return <SkylineHeader pinned={pinned} scrolled={scrolled} />;
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ${scrolled && !pinned ? '-translate-y-10 shadow-lg' : ''}`}>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-12 focus:z-10 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-gray-900">{t('nav.skip')}</a>
      <AdvertiseBanner />
      <Navbar />
    </header>
  );
};
export default Header;
