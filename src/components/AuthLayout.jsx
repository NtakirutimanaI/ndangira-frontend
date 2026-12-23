import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check } from './icons';
import { useLanguage } from '../context/LanguageContext';
import { sizedImage } from '../utils/media';

const AuthLayout = ({ title, text, points, children }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const close = () => (window.history.length > 2 ? navigate(-1) : navigate('/'));
  return (
    <div className="page">
      <div className="mx-auto grid max-w-5xl px-4 sm:px-6 lg:grid-cols-2">
        <div className="relative hidden overflow-hidden rounded-l-3xl bg-green-900 text-white lg:block">
          <img src={sizedImage('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9', 900)} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-green-950/70" />
          <div className="relative flex h-full flex-col justify-end p-10">
            <h2 className="text-4xl font-semibold leading-tight">{title}</h2>
            <p className="mt-3 text-white/90">{text}</p>
            <ul className="mt-7 space-y-4">
              {points.map(([a, b]) => <li key={a} className="flex gap-3 text-sm"><Check className="mt-0.5 h-4 w-4 text-gold-500" /><span><strong className="block font-semibold">{a}</strong><span className="text-white/80">{b}</span></span></li>)}
            </ul>
          </div>
        </div>
        <div className="card rounded-3xl p-6 sm:p-10 lg:rounded-l-none">
          <button type="button" onClick={close} className="mb-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-green-700"><ArrowLeft className="h-4 w-4" />{t('auth.back')}</button>
          {children}
        </div>
      </div>
    </div>
  );
};

export const AuthField = ({ id, label, Icon, trailing, ...props }) => (
  <div>
    <label htmlFor={id} className="label">{label}</label>
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
      <input id={id} className={`field pl-10 ${trailing ? 'pr-11' : ''}`} {...props} />
      {trailing}
    </div>
  </div>
);
export default AuthLayout;
