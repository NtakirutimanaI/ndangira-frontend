import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Home, Search, Shield, Building2, Briefcase, Leaf, LayoutDashboard } from '../components/icons';

// One source for navigation, so no theme can lose a link.
export const useNavLinks = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const links = [
    { to: '/', label: t('nav.home'), Icon: Home },
    { to: '/listings', label: t('nav.listings'), Icon: Building2 },
    { to: '/search', label: t('nav.search'), Icon: Search },
    { to: '/jobs', label: t('nav.jobs'), Icon: Briefcase },
    { to: '/keep-kigali-clean', label: t('nav.clean'), Icon: Leaf },
  ];
  const isOwnerOrAdmin = user && (user.role === 'owner' || user.role === 'admin');
  const account = user ? [
    { to: '/dashboard', label: isOwnerOrAdmin ? t('nav.myProperties') : t('nav.dashboard'), Icon: LayoutDashboard },
    ...(user.role === 'admin' ? [{ to: '/admin', label: t('nav.admin'), Icon: Shield }] : []),
  ] : [];
  return { links, account };
};
