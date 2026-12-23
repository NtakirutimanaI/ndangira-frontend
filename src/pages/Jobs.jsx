import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Plus } from '../components/icons';
import api from '../services/api';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Alert } from '../components/Alert';
import EmptyState from '../components/EmptyState';
import JobCard from '../components/JobCard';
import JobModal from '../components/JobModal';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';
import SidebarTopPosts from '../components/SidebarTopPosts';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState(null);
  const { t } = useLanguage();
  usePageTitle(t('nav.jobs'));

  useEffect(() => {
    api.get('/jobs').then((res) => setJobs(res.data?.data || [])).catch(() => setFailed(true)).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <div className="shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="h-page">{t('jobs.openPositions')}</h1>
            <p className="mt-2 max-w-2xl text-gray-600">{t('jobs.subtitle')}</p>
          </div>
          <Link to="/dashboard" className="btn btn-primary"><Plus className="h-4 w-4" />{t('dash.createJob')}</Link>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="min-w-0">
            {loading ? <LoadingSpinner /> : failed ? <Alert message={t('jobs.failed')} /> : jobs.length === 0 ? <EmptyState Icon={Briefcase} text={t('jobs.none')} /> : (
              <div className="space-y-5">{jobs.map((job) => <JobCard key={job._id} job={job} onView={setSelected} />)}</div>
            )}
          </div>
          <SidebarTopPosts />
        </div>
      </div>
      {selected && <JobModal job={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default Jobs;
