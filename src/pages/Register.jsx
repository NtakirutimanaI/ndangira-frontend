import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Alert } from '../components/Alert';
import { Mail, Phone, Eye, EyeOff, Lock, User } from '../components/icons';
import AuthLayout, { AuthField } from '../components/AuthLayout';
import { usePageTitle } from '../hooks/usePageTitle';
import { useLanguage } from '../context/LanguageContext';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'owner' });
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  usePageTitle(t('register.title'));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.post('/auth/register', form);
      login(res.data.token, res.data.data);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || t('register.failed'));
    }
  };

  return (
    <AuthLayout title={t('register.joinTitle')} text={t('register.heroText')} points={[[t('register.verified'), t('register.verifiedDesc')], [t('register.forWho'), t('register.forWhoDesc')], [t('register.simple'), t('register.simpleDesc')]]}>
      <h1 className="h-page">{t('register.createAccount')}</h1>
      <p className="mb-7 mt-2 text-sm text-gray-600">{t('register.subtitle')}</p>
      {error && <Alert message={error} />}
      <form onSubmit={handleSubmit} className="space-y-4">
        <fieldset>
          <legend className="label">{t('register.role')}</legend>
          <div className="grid grid-cols-2 gap-2">
            {['owner', 'client'].map((role) => (
              <label key={role} className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-sm font-medium ${form.role === role ? 'border-green-700 bg-green-50 text-green-800' : 'border-gray-300 text-gray-700'}`}>
                <input type="radio" name="role" value={role} checked={form.role === role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="accent-green-700" />{t(`register.${role}`)}
              </label>
            ))}
          </div>
        </fieldset>
        <AuthField id="name" label={t('register.fullName')} Icon={User} autoComplete="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t('register.fullNamePlaceholder')} />
        <AuthField id="email" label={t('auth.email')} Icon={Mail} type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={t('auth.emailPlaceholder')} />
        <AuthField id="phone" label={t('register.phone')} Icon={Phone} type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder={t('register.phonePlaceholder')} />
        <AuthField id="password" label={t('auth.password')} Icon={Lock} type={showPassword ? 'text' : 'password'} autoComplete="new-password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder={t('register.createPassword')} trailing={<button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-gray-500 hover:text-green-700" aria-label={showPassword ? t('auth.hidePassword') : t('auth.showPassword')}>{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>} />
        <button type="submit" className="btn btn-primary w-full">{t('register.submit')}</button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600">{t('register.haveAccount')}{' '}<Link to="/login" className="font-semibold text-green-700 hover:underline">{t('register.signIn')}</Link></p>
    </AuthLayout>
  );
};

export default Register;
