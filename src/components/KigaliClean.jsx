import { Leaf, Recycle, Globe, Users, Megaphone } from './icons';
import { mediaUrl, sizedImage } from '../utils/media';

export const CLEAN_POINTS = [[Leaf, 1], [Recycle, 2], [Globe, 3], [Users, 4], [Megaphone, 5]];

// The campaign itself is an approved advertisement, so its media is managed from the admin panel.
export const findCleanAd = (ads) => ads.find((a) => /keep kigali clean/i.test(`${a.title} ${a.companyName}`));

// Cloudinary serves a still frame of any video when the extension is changed to .jpg.
const posterFor = (src) => (src.includes('res.cloudinary.com') ? src.replace('/video/upload/', '/video/upload/so_1,w_1000/').replace(/\.\w+$/, '.jpg') : undefined);

export const CleanMedia = ({ ad }) => {
  const image = ad?.images?.[0] || ad?.imageUrl;
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-green-700">
      {ad?.videos?.[0] ? <video src={mediaUrl(ad.videos[0])} poster={posterFor(ad.videos[0])} controls muted playsInline preload="metadata" aria-label={ad.title} className="h-full w-full bg-green-950 object-contain" />
        : image ? <img src={sizedImage(image, 1000)} alt={ad.title} loading="lazy" className="h-full w-full object-cover" />
          : <div className="grid h-full place-items-center"><Leaf className="h-24 w-24 text-gold-500" /></div>}
    </div>
  );
};
