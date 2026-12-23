import { MapPin, Building2, ExternalLink, Tag, X, Mail, Globe } from './icons';
import { useLanguage } from '../context/LanguageContext';
import { useDialog } from '../hooks/useDialog';
import { sizedImage } from '../utils/media';

const JobModal = ({ job, onClose }) => {
  const { t } = useLanguage();
  const ref = useDialog(onClose);
  const mailto = job.applyEmail && `mailto:${job.applyEmail}?subject=${encodeURIComponent(`Application: ${job.title} - ${job.company}`)}`;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-gray-900/60 sm:items-center sm:p-6" onClick={onClose}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={job.title} onClick={(e) => e.stopPropagation()} className="max-h-[94dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white outline-none sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-gray-200 bg-white px-5 py-3.5">
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-xl font-semibold">{job.title}</h2>
            <p className="flex items-center gap-1.5 text-sm text-gray-600"><Building2 className="h-4 w-4" />{job.company}</p>
          </div>
          {(job.applyUrl || mailto) && <a href={job.applyUrl || mailto} target={job.applyUrl ? '_blank' : undefined} rel="noreferrer" className="btn btn-gold">{t('jobs.applyNow')}</a>}
          <button type="button" onClick={onClose} aria-label={t('jobs.close')} className="grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-gray-100"><X className="h-5 w-5" /></button>
        </div>
        <div className="space-y-6 p-5 sm:p-6">
          {job.image && <img src={sizedImage(job.image, 1000)} alt="" className="max-h-64 w-full rounded-2xl object-cover" />}
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <span className="pill bg-gold-100 text-gold-700">{job.type}</span>
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{job.location}</span>
            <span className="flex items-center gap-1"><Tag className="h-4 w-4" />{job.category || t('jobs.general')}</span>
          </div>
          <div>
            <h3 className="font-semibold">{t('dash.description')}</h3>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-700">{job.description}</p>
          </div>
          <div className="border-t border-gray-200 pt-5">
            <h3 className="font-semibold">{t('jobs.applyFor')}</h3>
            <p className="mb-4 mt-2 text-sm leading-relaxed text-gray-600">{t('jobs.handledByEmployer')}</p>
            <div className="space-y-3">
              {job.applyUrl && (
                <div className="rounded-2xl bg-ivory p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold"><Globe className="h-4 w-4 text-green-600" />{t('jobs.employerWebsite')}</p>
                  <p className="mb-3 mt-1 text-sm text-gray-600">{t('jobs.openWebsiteDesc')}</p>
                  <a href={job.applyUrl} target="_blank" rel="noreferrer" className="btn btn-primary">{t('jobs.openForm')}<ExternalLink className="h-4 w-4" /></a>
                  <p className="mt-2 break-all text-xs text-gray-600">{job.applyUrl}</p>
                </div>
              )}
              {mailto && (
                <div className="rounded-2xl bg-ivory p-4">
                  <p className="flex items-center gap-2 text-sm font-semibold"><Mail className="h-4 w-4 text-green-600" />{t('jobs.applyByEmail')}</p>
                  <p className="mb-3 mt-1 text-sm text-gray-600">{t('jobs.emailDesc')}</p>
                  <a href={mailto} className="btn btn-outline">{t('jobs.emailEmployer')}</a>
                  <p className="mt-2 break-all text-xs text-gray-600">{job.applyEmail}</p>
                </div>
              )}
              {!job.applyUrl && !mailto && <p className="rounded-2xl bg-gold-50 p-4 text-sm text-gold-800">{t('jobs.noInfo', { company: job.company })}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default JobModal;
