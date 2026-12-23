const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const API_ORIGIN = API_URL.replace(/\/api\/?$/, '');

// Accepts Cloudinary/remote URLs, "/uploads/x" paths, and bare filenames saved by local storage.
export const mediaUrl = (src) => {
  if (!src) return '';
  if (/^https?:\/\//.test(src)) return src;
  return src.startsWith('/') ? `${API_ORIGIN}${src}` : `${API_ORIGIN}/uploads/${src}`;
};

// Asks Unsplash/Cloudinary for a right-sized image; other hosts are returned unchanged.
export const sizedImage = (src, width) => {
  const url = mediaUrl(src);
  if (url.includes('images.unsplash.com')) {
    const u = new URL(url);
    u.searchParams.set('w', width);
    u.searchParams.set('auto', 'format');
    u.searchParams.set('fit', 'crop');
    u.searchParams.set('q', '75');
    return u.toString();
  }
  if (url.includes('res.cloudinary.com') && url.includes('/image/upload/')) {
    return url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width}/`);
  }
  return url;
};
