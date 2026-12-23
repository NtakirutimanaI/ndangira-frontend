import { Briefcase, MapPin, Building2, Tag, ArrowRight } from './icons';
import { useLanguage } from '../context/LanguageContext';
import { sizedImage } from '../utils/media';

const JobCard = ({ job, onView }) => {
  const { t } = useLanguage();
  return (
    <article className="card flex flex-col overflow-hidden transition-shadow hover:shadow-lift sm:flex-row">
      <div className="h-40 shrink-0 bg-green-50 sm:h-auto sm:w-44">
        {job.image ? <img src={sizedImage(job.image, 480)} alt="" loading="lazy" className="h-full w-full object-cover" /> : <div className="grid h-full place-items-center text-green-700"><Briefcase className="h-9 w-9" /></div>}
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start p-5">
        <div className="flex w-full items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold leading-tight">{job.title}</h3>
          <span className="pill shrink-0 bg-gold-100 text-gold-700">{job.type}</span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-gray-700"><Building2 className="h-4 w-4 text-green-600" />{job.company}</p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
          <span className="flex items-center gap-1"><Tag className="h-3.5 w-3.5" />{job.category || t('jobs.general')}</span>
        </p>
        <p className="mb-4 mt-3 line-clamp-2 text-sm leading-relaxed text-gray-700">{job.description}</p>
        <button type="button" onClick={() => onView(job)} className="btn btn-outline mt-auto">{t('jobs.viewJob')}<ArrowRight className="h-4 w-4" /></button>
      </div>
    </article>
  );
};
export default JobCard;
