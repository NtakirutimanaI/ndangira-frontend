import { useState } from 'react';
import api from '../services/api';
import { THEMES, DEFAULT_THEME } from '../theme/themes';
import { useTheme } from '../context/ThemeContext';
import { Alert } from './Alert';
import { CheckCircle2, ExternalLink } from './icons';

const ThemePicker = ({ current, onActivated }) => {
  const { exitPreview } = useTheme();
  const [busy, setBusy] = useState(null);
  const [message, setMessage] = useState(null);
  const activeId = current || DEFAULT_THEME;

  const activate = async (theme) => {
    setBusy(theme.id);
    setMessage(null);
    try {
      const res = await api.put('/admin/settings', { theme: theme.id });
      if (res.data?.data?.theme !== theme.id) throw new Error('The server did not save the theme. Update and restart the backend, then try again.');
      exitPreview();
      onActivated(theme.id);
      window.dispatchEvent(new CustomEvent('settings-updated'));
      setMessage({ type: 'success', text: `${theme.name} is now the active theme for all visitors.` });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || err.message });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div>
      <p className="mb-4 text-sm text-gray-600">Choose the design visitors see. Listings, accounts and settings stay the same in every theme.</p>
      {message && <Alert type={message.type} message={message.text} />}
      <div className="grid gap-4 sm:grid-cols-2">
        {THEMES.map((theme) => {
          const isActive = theme.id === activeId;
          return (
            <div key={theme.id} className={`overflow-hidden rounded-2xl border-2 ${isActive ? 'border-green-700' : 'border-gray-200'}`}>
              <img src={theme.image} alt={`${theme.name} home page`} width="640" height="400" loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-gray-900">{theme.name}</h4>
                  {isActive && <span className="pill bg-green-700 text-white"><CheckCircle2 className="h-3.5 w-3.5" />Active</span>}
                </div>
                <p className="mt-1 text-sm text-gray-600">{theme.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" disabled={isActive || !!busy} onClick={() => activate(theme)} className="btn btn-primary">{busy === theme.id ? 'Activating...' : isActive ? 'In use' : 'Activate'}</button>
                  <a href={`/?theme=${theme.id}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Preview<ExternalLink className="h-4 w-4" /></a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default ThemePicker;
