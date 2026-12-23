import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import AdvertiseBanner from '../AdvertiseBanner';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useNavLinks } from '../../hooks/useNavLinks';
import { Menu, X, LogOut, Megaphone, Languages, Phone } from '../icons';

const SkylineHeader = ({ pinned, scrolled }) => {
  const { user, logout } = useAuth();
  const { lang, toggleLang, t } = useLanguage();
  const { links, account } = useNavLinks();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const close = () => setOpen(false);

  useEffect(close, [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const onDown = (e) => { if (!root.current?.contains(e.target)) close(); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onDown);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown); };
  }, [open]);

  const clear = pathname === '/' && !scrolled && !open;
  const switchLabel = lang === 'en' ? t('nav.switchToRw') : t('nav.switchToEn');
  const item = ({ isActive }) => `flex min-h-[48px] items-center gap-3 rounded-2xl px-4 text-base transition-colors ${isActive ? 'bg-gold-500 font-semibold text-gray-900' : 'text-gray-900 hover:bg-gray-100'}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ${scrolled && !pinned ? '-translate-y-10' : ''}`}>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-12 focus:z-10 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-gray-900">{t('nav.skip')}</a>
      <AdvertiseBanner />
      <nav ref={root} aria-label="Main" className={`relative text-white transition-colors duration-300 ${clear ? 'bg-transparent' : 'bg-green-800'}`}>
        <div className="shell grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="site-menu" aria-label={t('nav.toggleMenu')} className="grid h-11 w-14 place-items-center rounded-full bg-white text-gray-900 hover:bg-gold-500">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link to="/listings" className="btn hidden whitespace-nowrap bg-white text-gray-900 hover:bg-gold-500 md:inline-flex">{t('sky.all')}</Link>
          </div>

          <Link to="/" className="text-center" aria-label={`Isange, ${t('brand.tagline')}`}>
            <img src="/isange-logo-480.png" alt="" width="114" height="38" className="mx-auto h-[38px] w-auto brightness-0 invert" />
            <span className="mt-0.5 block text-[10px] leading-none text-white/80">{t('brand.tagline')}</span>
          </Link>

          <div className="flex items-center justify-end gap-1.5">
            <a href="https://wa.me/250787832490" target="_blank" rel="noopener noreferrer" className="mr-1 hidden items-center gap-1.5 whitespace-nowrap text-sm hover:text-gold-500 xl:inline-flex"><Phone className="h-4 w-4" />+250 787 832 490</a>
            <button type="button" onClick={toggleLang} title={switchLabel} aria-label={switchLabel} className="inline-flex h-11 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold uppercase hover:bg-white/10"><Languages className="h-4 w-4" />{lang}</button>
            {user ? <Link to="/dashboard" className="btn btn-gold hidden whitespace-nowrap md:inline-flex">{t('nav.dashboard')}</Link> : (
              <>
                <Link to="/login" className="hidden px-2.5 py-2 text-sm hover:text-gold-500 md:block">{t('nav.login')}</Link>
                <Link to="/register" className="btn btn-gold hidden whitespace-nowrap md:inline-flex">{t('nav.join')}</Link>
              </>
            )}
          </div>
        </div>

        {open && (
          <div className="shell absolute inset-x-0 top-full pt-2">
            <div id="site-menu" className="max-h-[calc(100dvh-130px)] overflow-y-auto rounded-3xl bg-white p-3 text-gray-900 shadow-lift md:max-w-md">
              {[...links, ...account].map(({ to, label, Icon }) => <NavLink key={to} to={to} end={to === '/'} onClick={close} className={item}><Icon className="h-5 w-5" />{label}</NavLink>)}
              <NavLink to="/contact" onClick={close} className={item}><Phone className="h-5 w-5" />{t('footer.contactUs')}</NavLink>
              {user && <button type="button" onClick={() => { logout(); close(); }} className={`${item({})} w-full`}><LogOut className="h-5 w-5" />{t('nav.logout')}</button>}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-gray-200 pt-3">
                <Link to="/advertise" onClick={close} className="btn btn-primary col-span-2"><Megaphone className="h-4 w-4" />{t('nav.advertise')}</Link>
                {!user && <Link to="/login" onClick={close} className="btn btn-outline">{t('nav.login')}</Link>}
                {!user && <Link to="/register" onClick={close} className="btn btn-gold">{t('nav.join')}</Link>}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
export default SkylineHeader;
