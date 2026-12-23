import { useEffect, useRef } from 'react';

// Escape to close, page scroll lock, and focus moved into the dialog and back.
export const useDialog = (onClose) => {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    const onKey = (e) => { if (e.key === 'Escape') closeRef.current(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    ref.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, []);
  return ref;
};
