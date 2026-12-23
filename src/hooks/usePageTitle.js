import { useEffect } from 'react';

export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Isange` : 'Isange | Aho ibyo ukeneye bihurira';
  }, [title]);
};
