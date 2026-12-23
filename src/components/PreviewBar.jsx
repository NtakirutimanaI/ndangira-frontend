import { useTheme } from '../context/ThemeContext';
import { THEMES } from '../theme/themes';
import { X } from './icons';

const PreviewBar = () => {
  const { preview, exitPreview } = useTheme();
  if (!preview) return null;
  return (
    <div role="status" className="fixed bottom-4 left-1/2 z-[60] -translate-x-1/2 whitespace-nowrap flex items-center gap-2 rounded-full bg-gray-900 py-1 pl-4 pr-1 text-xs text-white shadow-lift">
      Previewing {THEMES.find((t) => t.id === preview)?.name}
      <button type="button" onClick={exitPreview} className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-white/15 px-3 font-semibold hover:bg-white/25">Exit<X className="h-3.5 w-3.5" /></button>
    </div>
  );
};
export default PreviewBar;
