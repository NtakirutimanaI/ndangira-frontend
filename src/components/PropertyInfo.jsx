import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Phone, Mail, Landmark, MessageCircle, Heart, MapPin, ShieldCheck, Image } from './icons';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../hooks/useFavorites';
import { mediaUrl, sizedImage } from '../utils/media';
import { typeLabel, dealLabel, conditionLabel, placeText, priceText, localized, timeAgo, whatsappLink } from '../utils/listing';

export const Gallery = ({ property, title }) => {
  const { t } = useLanguage();
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState(false);
  const media = [
    ...(property.images || []).map((src) => ({ type: 'image', src })),
    ...(property.videos || []).map((src) => ({ type: 'video', src })),
  ];
  useEffect(() => { setIdx(0); setZoom(false); }, [property._id]);
  const go = (i) => { setIdx((i + media.length) % media.length); setZoom(false); };
  const current = media[idx];
  const arrow = 'absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-gray-900 shadow hover:bg-white';

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gray-100">
        {!current ? (
          <div className="grid h-full place-items-center text-sm text-gray-500"><span className="text-center"><Image className="mx-auto mb-2 h-8 w-8" />{t('property.noImage')}</span></div>
        ) : current.type === 'video' ? (
          <video src={mediaUrl(current.src)} controls playsInline className="h-full w-full bg-black object-contain" />
        ) : (
          <button type="button" onClick={() => setZoom((z) => !z)} aria-label={t('property.clickZoom')} className={`h-full w-full ${zoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}>
            <img src={sizedImage(current.src, 1200)} alt={title} className={`h-full w-full object-cover transition-transform duration-300 ${zoom ? 'scale-150' : ''}`} />
          </button>
        )}
        {media.length > 1 && (
          <>
            <button type="button" onClick={() => go(idx - 1)} className={`${arrow} left-3`} aria-label={t('property.prevImage')}><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" onClick={() => go(idx + 1)} className={`${arrow} right-3`} aria-label={t('property.nextImage')}><ChevronRight className="h-5 w-5" /></button>
            <span className="pill absolute right-3 top-3 bg-gray-900/75 tabular-nums text-white">{idx + 1} / {media.length}</span>
          </>
        )}
      </div>
      {current?.type === 'image' && <p className="mt-2 text-xs text-gray-600">{t('property.clickZoom')}{media.length > 1 && t('property.useArrows')}</p>}
      {media.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-0.5">
          {media.map((m, i) => (
            <button key={m.src + i} type="button" onClick={() => go(i)} aria-label={t('property.photo', { n: i + 1 })} aria-current={i === idx} className={`h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 ${i === idx ? 'border-gold-500' : 'border-transparent opacity-75 hover:opacity-100'}`}>
              {m.type === 'image' ? <img src={sizedImage(m.src, 200)} alt="" loading="lazy" className="h-full w-full object-cover" /> : <video src={mediaUrl(m.src)} muted preload="metadata" className="h-full w-full object-cover" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const Badges = ({ property }) => {
  const { t } = useLanguage();
  return (
    <div className="flex flex-wrap gap-2">
      {[typeLabel(t, property.type), dealLabel(t, property), conditionLabel(t, property)].map((x) => <span key={x} className="pill bg-green-50 text-green-700">{x}</span>)}
      {property.isPublished && <span className="pill bg-gold-100 text-gold-700"><ShieldCheck className="h-3.5 w-3.5" />{t('property.verified')}</span>}
    </div>
  );
};

export const ContactPanel = ({ property }) => {
  const { t, lang } = useLanguage();
  const { ids, toggle } = useFavorites();
  const title = localized(property, 'title', lang);
  // Owners and admins viewing their own listing receive owner* fields instead of contact*.
  const phone = property.contactPhone || property.platformPhone;
  const email = property.contactEmail || property.platformEmail;
  const upi = property.upi || property.platformUpi;
  const wa = whatsappLink(phone, t('property.enquiry', { title }));
  const saved = ids.includes(property._id);
  return (
    <div className="card self-start p-6">
      <p className="text-xs font-medium text-gray-600">{t('property.price')}</p>
      <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-green-700">{priceText(property)}</p>
      <h2 className="mt-6 font-sans text-sm font-semibold">{t('property.contactOwner')}</h2>
      <ul className="mt-3 space-y-3 text-sm text-gray-700">
        {[[Phone, t('property.phone'), phone], [Mail, t('property.email'), email], [Landmark, t('property.upi'), upi]].map(([Icon, k, v]) => (
          <li key={k} className="flex items-center gap-3"><Icon className="h-4 w-4 text-green-600" /><span className="min-w-0"><span className="block text-xs text-gray-600">{k}</span><span className="break-all font-medium text-gray-900">{v || '—'}</span></span></li>
        ))}
      </ul>
      <div className="mt-6 grid gap-2.5">
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><MessageCircle className="h-4 w-4" />WhatsApp</a>}
        {phone && <a href={`tel:${phone.replace(/\s/g, '')}`} className="btn btn-outline"><Phone className="h-4 w-4" />{t('property.call')}</a>}
        <button type="button" onClick={() => toggle(property._id)} aria-pressed={saved} className="btn text-green-700 hover:bg-green-50"><Heart className={`h-4 w-4 ${saved ? 'fill-gold-500 text-gold-600' : ''}`} />{saved ? t('property.unsave') : t('property.save')}</button>
      </div>
      <p className="mt-4 border-t border-gray-200 pt-4 text-xs leading-relaxed text-gray-600">{t('property.feeNote')}</p>
    </div>
  );
};

export const Facts = ({ property }) => {
  const { t, lang } = useLanguage();
  return (
    <>
      <h2 className="font-display text-xl font-semibold">{t('property.about')}</h2>
      <p className="mt-2 max-w-prose whitespace-pre-line leading-relaxed text-gray-700">{localized(property, 'description', lang) || t('property.noDescription')}</p>
      <h2 className="mt-8 font-display text-xl font-semibold">{t('property.details')}</h2>
      <dl className="mt-3 grid gap-x-8 text-sm sm:grid-cols-2">
        {[[t('property.location'), placeText(property)], [t('property.address'), property.address || '—'], [t('search.category'), typeLabel(t, property.type)], [t('property.listed'), timeAgo(property.createdAt, lang)]].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-gray-200 py-3"><dt className="text-gray-600">{k}</dt><dd className="text-right font-medium">{v}</dd></div>
        ))}
      </dl>
    </>
  );
};

export const Place = ({ property }) => <p className="flex items-center gap-1.5 text-sm text-gray-600"><MapPin className="h-4 w-4" />{placeText(property)}</p>;
