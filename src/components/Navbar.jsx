import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useNavLinks } from '../hooks/useNavLinks';
import { LogOut, Menu, X, Megaphone, Languages } from './icons';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { lang, toggleLang, t } = useLanguage();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  useEffect(close, [pathname]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const { links, account } = useNavLinks();

  const desktop = ({ isActive }) => `whitespace-nowrap border-b-2 py-1 text-sm transition-colors ${isActive ? 'border-gold-500 font-semibold text-white' : 'border-transparent text-white/80 hover:text-white'}`;
  const mobile = ({ isActive }) => `flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[15px] ${isActive ? 'bg-white/10 font-semibold text-white' : 'text-white/85 hover:bg-white/5'}`;
  const switchLabel = lang === 'en' ? t('nav.switchToRw') : t('nav.switchToEn');
  const langButton = (
    <button type="button" onClick={toggleLang} title={switchLabel} aria-label={switchLabel} className="inline-flex h-10 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold uppercase text-white/85 hover:bg-white/10 hover:text-white">
      <Languages className="h-4 w-4" /> {lang}
    </button>
  );

  return (
    <nav aria-label="Main" className="bg-green-700 text-white">
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="shrink-0" aria-label={`Isange, ${t('brand.tagline')}`}>
          <img src="/isange-logo-480.png" alt="" width="108" height="36" className="h-9 w-auto brightness-0 invert" />
          <span className="mt-0.5 block text-[10px] leading-none text-white/80">{t('brand.tagline')}</span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={desktop}>{l.label}</NavLink>)}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          {langButton}
          {user ? (
            <>
              {account.map(({ to, label, Icon }) => (
                <NavLink key={to} to={to} title={label} aria-label={label} className={({ isActive }) => `inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-sm ${isActive ? 'bg-white/15 text-white' : 'text-white/85 hover:bg-white/10'}`}>
                  <Icon className="h-4 w-4" /><span className="hidden 2xl:inline">{label}</span>
                </NavLink>
              ))}
              <button type="button" onClick={logout} title={t('nav.logout')} aria-label={t('nav.logout')} className="grid h-10 w-10 place-items-center rounded-full text-white/85 hover:bg-white/10"><LogOut className="h-4 w-4" /></button>
              <Link to="/advertise" className="btn btn-gold whitespace-nowrap">{t('nav.advertise')}</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="px-2.5 py-2 text-sm text-white/85 hover:text-white">{t('nav.login')}</Link>
              <Link to="/advertise" className="btn whitespace-nowrap border border-gold-500 px-4 text-gold-300 hover:bg-gold-500 hover:text-gray-900">{t('nav.advertise')}</Link>
              <Link to="/register" className="btn btn-gold whitespace-nowrap">{t('nav.join')}</Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          {langButton}
          <button type="button" onClick={() => setMenuOpen((v) => !v)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={t('nav.toggleMenu')} className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10">
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-112px)] overflow-y-auto border-t border-white/10 bg-green-800 lg:hidden">
          <div className="shell space-y-1 py-4">
            {[...links, ...account].map(({ to, label, Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} onClick={close} className={mobile}><Icon className="h-5 w-5 text-gold-500" />{label}</NavLink>
            ))}
            {user && <button type="button" onClick={() => { logout(); close(); }} className={`${mobile({})} w-full`}><LogOut className="h-5 w-5 text-gold-500" />{t('nav.logout')}</button>}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Link to="/advertise" onClick={close} className="btn btn-gold col-span-2"><Megaphone className="h-4 w-4" />{t('nav.advertise')}</Link>
              {!user && <Link to="/login" onClick={close} className="btn btn-ghost-light">{t('nav.login')}</Link>}
              {!user && <Link to="/register" onClick={close} className="btn bg-white text-green-800">{t('nav.join')}</Link>}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
