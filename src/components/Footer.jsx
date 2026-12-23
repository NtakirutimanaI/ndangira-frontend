import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, Building2, ShieldCheck, HandCoins, Megaphone, Facebook, Twitter, Instagram, Linkedin } from './icons';
import { useLanguage } from '../context/LanguageContext';

const social = [
  { label: 'Facebook', href: 'https://facebook.com/isange', Icon: Facebook },
  { label: 'X (Twitter)', href: 'https://twitter.com/isange', Icon: Twitter },
  { label: 'Instagram', href: 'https://instagram.com/isange', Icon: Instagram },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/isange', Icon: Linkedin },
];
const heading = 'mb-4 text-sm font-semibold text-white';
const link = 'inline-block py-1 text-sm text-white/75 transition-colors hover:text-gold-400';

const Footer = () => {
  const { t } = useLanguage();
  const columns = [
    [t('footer.company'), [[t('footer.about'), '/about'], [t('footer.howItWorks'), '/how-it-works'], [t('footer.blog'), '/blog'], [t('nav.clean'), '/keep-kigali-clean']]],
    [t('footer.forOwners'), [[t('footer.publishProperty'), '/dashboard'], [t('footer.plans'), '/subscribe'], [t('footer.dashboard'), '/dashboard']]],
    [t('footer.forClients'), [[t('footer.search'), '/search'], [t('footer.listings'), '/listings'], [t('footer.rentHouse'), '/search?type=house&transactionType=rent']]],
    [t('footer.support'), [[t('footer.help'), '/help'], [t('footer.contact'), '/contact'], [t('footer.faq'), '/faq']]],
  ];
  const facts = [[HandCoins, 'footer.noCommission'], [ShieldCheck, 'footer.verifiedListings'], [Building2, 'footer.propertyTypes'], [Globe, 'footer.servingRwanda']];

  return (
    <footer className="bg-green-900 text-white/75">
      <div className="shell pb-8 pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-[1.6fr_repeat(4,1fr)]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <img src="/isange-logo-480.png" alt="Isange" width="132" height="44" loading="lazy" className="h-11 w-auto brightness-0 invert" />
            <p className="mt-3 text-sm font-medium text-gold-400">{t('brand.tagline')}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed">{t('footer.desc')}</p>
            <div className="mt-5 flex gap-2">
              {social.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-gray-900"><Icon className="h-4 w-4" /></a>
              ))}
            </div>
          </div>
          {columns.map(([title, items]) => (
            <div key={title}>
              <h3 className={heading}>{title}</h3>
              <ul className="space-y-1">{items.map(([label, to]) => <li key={label}><Link to={to} className={link}>{label}</Link></li>)}</ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
          <div>
            <h3 className={heading}>{t('footer.contactUs')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 text-gold-500" />Kigali, Nyarugenge, Rwanda</li>
              <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 text-gold-500" /><a className="hover:text-gold-400" href="https://wa.me/250787832490" target="_blank" rel="noopener noreferrer">+250 787 832 490 (WhatsApp)</a></li>
              <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 text-gold-500" /><a className="hover:text-gold-400" href="mailto:info@isange.com">info@isange.com</a></li>
            </ul>
          </div>
          <div>
            <h3 className={heading}>{t('footer.platformFacts')}</h3>
            <ul className="space-y-3 text-sm">{facts.map(([Icon, key]) => <li key={key} className="flex gap-2.5"><Icon className="mt-0.5 h-4 w-4 text-gold-500" />{t(key)}</li>)}</ul>
          </div>
          <div>
            <h3 className={heading}>{t('footer.subscriptionPlans')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5"><Building2 className="mt-0.5 h-4 w-4 text-gold-500" />{t('footer.planPerProperty')}</li>
              <li className="flex gap-2.5"><Megaphone className="mt-0.5 h-4 w-4 text-gold-500" />{t('footer.planUnlimited')}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 pr-16 text-sm md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} {t('footer.copyright')} {t('footer.rights')}</p>
          <div className="flex gap-5">
            <Link to="/privacy" className="hover:text-gold-400">{t('footer.privacy')}</Link>
            <Link to="/terms" className="hover:text-gold-400">{t('footer.terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
