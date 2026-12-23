import { Link } from 'react-router-dom';
import { ArrowRight, X } from './icons';
import { useLanguage } from '../context/LanguageContext';
import { useDialog } from '../hooks/useDialog';
import { localized } from '../utils/listing';
import { Gallery, Badges, ContactPanel, Facts, Place } from './PropertyInfo';

const PropertyDetailsModal = ({ property, onClose }) => {
  const { t, lang } = useLanguage();
  const ref = useDialog(onClose);
  const title = localized(property, 'title', lang);
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-gray-900/60 sm:items-center sm:p-6" onClick={onClose}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="max-h-[94dvh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-ivory outline-none sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-5 py-3">
          <Link to={`/listings/${property._id}`} className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-green-700 hover:underline">{t('property.openPage')}<ArrowRight className="h-4 w-4" /></Link>
          <button type="button" onClick={onClose} aria-label={t('property.back')} className="grid h-11 w-11 place-items-center rounded-full hover:bg-gray-100"><X className="h-5 w-5" /></button>
        </div>
        <div className="grid gap-6 p-5 lg:grid-cols-[1fr_300px] lg:p-7">
          <div className="min-w-0">
            <Gallery property={property} title={title} />
            <h1 className="mb-2 mt-5 font-display text-2xl font-semibold">{title}</h1>
            <Place property={property} />
            <div className="mb-7 mt-3"><Badges property={property} /></div>
            <Facts property={property} />
          </div>
          <ContactPanel property={property} />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailsModal;
