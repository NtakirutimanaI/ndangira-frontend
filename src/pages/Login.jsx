import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Alert } from '../components/Alert';
import { Mail, Lock, Eye, EyeOff } from '../components/icons';
import AuthLayout, { AuthField } from '../components/AuthLayout';
import { usePageTitle } from '../hooks/usePageTitle';
import { useLanguage } from '../context/LanguageContext';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  usePageTitle(t('login.title'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.post('/auth/login', form);
      login(res.data.token, res.data.data);
      if (res.data.data.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || t('login.failed'));
    }
  };

  return (
    <AuthLayout title={t('login.welcomeBack')} text={t('login.heroText')} points={[[t('login.trusted'), t('login.trustedDesc')], [t('login.allTypes'), t('login.allTypesDesc')], [t('login.direct'), t('home.owner3')]]}>
      <h1 className="h-page">{t('login.signIn')}</h1>
      <p className="mb-7 mt-2 text-sm text-gray-600">{t('login.subtitle')}</p>
      {error && <Alert message={error} />}
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField id="email" label={t('auth.email')} Icon={Mail} type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={t('auth.emailPlaceholder')} />
        <AuthField id="password" label={t('auth.password')} Icon={Lock} type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder={t('login.passwordPlaceholder')} trailing={<button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-gray-500 hover:text-green-700" aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}>{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>} />
        <button type="submit" className="btn btn-primary w-full">{t('login.submit')}</button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600">{t('login.noAccount')}{' '}<Link to="/register" className="font-semibold text-green-700 hover:underline">{t('login.createAccount')}</Link></p>
    </AuthLayout>
  );
};

export default Login;
