import { Link } from 'react-router-dom';
import { ArrowRight } from '../icons';
import { useLanguage } from '../../context/LanguageContext';
import { sizedImage } from '../../utils/media';

const SkylineIntro = () => {
  const { t } = useLanguage();
  return (
    <section className="shell grid items-center gap-10 pt-24 md:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
      <div className="rounded-[72px] border-[10px] border-white/70"><img src={sizedImage('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9', 760)} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-[62px] object-cover md:aspect-square" /></div>
      <div>
        <p className="text-balance font-display text-3xl font-medium leading-snug text-gray-900 sm:text-4xl sm:leading-snug"><span className="text-green-500">{t('sky.lead')}</span> {t('sky.body')}</p>
        <Link to="/about" className="btn btn-primary mt-7">{t('footer.about')}<ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
};
export default SkylineIntro;
