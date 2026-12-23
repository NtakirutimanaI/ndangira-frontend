import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Image, MapPin, ChevronLeft, ChevronRight, Heart, ShieldCheck } from './icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../hooks/useFavorites';
import { sizedImage } from '../utils/media';
import { typeLabel, dealLabel, conditionLabel, placeText, priceText, localized, timeAgo } from '../utils/listing';

const PropertyCard = ({ property, onView }) => {
  const { t, lang } = useLanguage();
  const skyline = useTheme().theme === 'skyline';
  const { ids, toggle } = useFavorites();
  const [index, setIndex] = useState(0);
  const [broken, setBroken] = useState(false);
  const images = property.images || [];
  const title = localized(property, 'title', lang);
  const saved = ids.includes(property._id);
  const many = images.length > 1;
  const show = (i) => { setBroken(false); setIndex((i + images.length) % images.length); };
  const corners = skyline ? 'rounded-[22px]' : 'rounded-t-2xl';
  const arrow = 'absolute top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-gray-800 opacity-100 shadow transition-opacity hover:bg-white focus-visible:opacity-100 lg:opacity-0 lg:group-hover:opacity-100';

  return (
    <article className={`card group flex h-full flex-col transition-shadow duration-300 hover:shadow-lift ${skyline ? 'rounded-[28px] border-transparent p-2' : ''}`}>
      <div className={`relative h-48 bg-gray-100 ${corners}`}>
        {images.length && !broken ? (
          <img src={sizedImage(images[index], 640)} alt={title} loading="lazy" onError={() => setBroken(true)} className={`h-full w-full object-cover ${corners}`} />
        ) : (
          <div className="grid h-full place-items-center text-gray-400"><Image className="h-8 w-8" /></div>
        )}
        <span className="pill absolute left-3 top-3 bg-green-700 text-white">{timeAgo(property.createdAt, lang)}</span>
        <button type="button" onClick={() => toggle(property._id)} aria-pressed={saved} aria-label={saved ? t('property.unsave') : t('property.save')} title={saved ? t('property.unsave') : t('property.save')} className="absolute right-2 top-2 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-green-700 shadow hover:bg-white">
          <Heart className={`h-[18px] w-[18px] ${saved ? 'fill-gold-500 text-gold-600' : ''}`} />
        </button>
        {many && (
          <>
            <button type="button" onClick={() => show(index - 1)} className={`${arrow} left-2`} aria-label={t('property.prevImage')}><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => show(index + 1)} className={`${arrow} right-2`} aria-label={t('property.nextImage')}><ChevronRight className="h-4 w-4" /></button>
            <div className="absolute inset-x-0 -bottom-4 flex justify-center gap-2">
              {images.slice(0, 3).map((img, i) => (
                <button key={img + i} type="button" onClick={() => show(i)} aria-label={t('property.photo', { n: i + 1 })} className={`h-9 w-9 overflow-hidden rounded-full border-2 bg-gray-100 ${i === index ? 'border-gold-500' : 'border-white'}`}>
                  <img src={sizedImage(img, 80)} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${skyline ? 'p-4' : 'p-5 text-center'} ${many ? 'pt-8' : ''}`}>
        <p className="text-xl font-semibold tabular-nums text-gray-900">{priceText(property)}</p>
        <h3 className="mt-1.5 line-clamp-1 text-sm font-semibold text-gray-900">{title}</h3>
        <p className={`mt-1 flex items-center gap-1 text-xs text-gray-600 ${skyline ? '' : 'justify-center'}`}><MapPin className="h-3.5 w-3.5" /><span className="truncate">{placeText(property)}</span></p>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-xs text-gray-700">
          {[[t('search.category'), typeLabel(t, property.type)], [t('search.transaction'), dealLabel(t, property)], [t('search.condition'), conditionLabel(t, property)]].map(([k, v]) => (
            <div key={k} className="flex min-h-[40px] items-center justify-center rounded-lg border border-gray-200 px-1 py-1.5 leading-tight"><dt className="sr-only">{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <div className="mt-auto pt-4">
          {onView
            ? <button type="button" onClick={() => onView(property)} className="btn btn-primary w-full">{t('property.viewDetails')}</button>
            : <Link to={`/listings/${property._id}`} className="btn btn-primary w-full">{t('property.viewDetails')}</Link>}
          {property.isPublished && <p className="mt-3 flex items-center justify-center gap-1 text-xs text-green-600"><ShieldCheck className="h-3.5 w-3.5" />{t('property.verified')}</p>}
        </div>
      </div>
    </article>
  );
};

export default PropertyCard;
