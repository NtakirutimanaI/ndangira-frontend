import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone, ChevronDown, FileText } from '../components/icons';
import EmptyState from '../components/EmptyState';
import { useLanguage } from '../context/LanguageContext';
import { usePageTitle } from '../hooks/usePageTitle';

const FAQ = [
  ['How do I contact an owner?', 'Open a listing and use the phone, WhatsApp, email or UPI details shown in the contact panel.'],
  ['What does it cost to buy or rent through ISANGE?', 'Searching is free. ISANGE charges 10% commission only after a successful sale or rental, according to the applicable agreement.'],
  ['How do I publish a property?', 'Create an owner account, open your dashboard and choose Submit Property. Add at least three photos, the price and the location. An administrator reviews it before it appears publicly.'],
  ['What does "Admin-verified" mean?', 'An ISANGE administrator reviewed and approved the listing before it was published. Always view the property and check its documents yourself before you pay.'],
  ['How is advertising charged?', 'Advertising is a separate subscription, billed for the period you choose. It is not connected to the property commission.'],
  ['How do I apply for a job?', 'Open the job and use the employer website or email address shown. Employers handle applications themselves.'],
  ['Where are my saved listings?', 'On the Listings page, choose Saved. They are stored in this browser, so they will not appear on another device.'],
];

const PAGES = {
  about: {
    title: 'footer.about', lead: 'ISANGE is a Rwandan marketplace for homes, vehicles, plots and materials. Our name says what we do: aho ibyo ukeneye bihurira, where everything you need comes together.',
    sections: [
      ['What we do', 'We give owners a simple place to publish what they are selling or renting, and we give buyers and renters a direct way to reach them.'],
      ['How we keep listings reliable', 'Every property, job and advertisement is reviewed by an administrator before it is published.'],
      ['Who runs ISANGE', 'ISANGE is operated by MAKE IT SOLUTIONS Ltd from Nyarugenge, Kigali, and serves all of Rwanda.'],
    ], cta: ['/listings', 'home.browseListings'],
  },
  'how-it-works': {
    title: 'footer.howItWorks', lead: 'Search, talk to the owner, and only pay commission when a deal closes.',
    sections: [
      ['If you are looking', 'Search by category, location and transaction type. Open a listing to see photos, price and contact details, then call or message about it.'],
      ['If you own a property', 'Create an owner account and submit your property with at least three photos. Once an administrator approves it, it appears in listings and search.'],
      ['Property commission', 'There is no upfront commission. ISANGE charges 10% only after a successful sale or rental, according to the applicable agreement.'],
      ['Advertising fees', 'Business advertising is a separate subscription, paid for the period you choose. It has nothing to do with property commission.'],
    ], cta: ['/register', 'home.joinAsOwner'],
  },
  help: {
    title: 'footer.help', lead: 'Quick answers for the most common tasks. If you are still stuck, message us on WhatsApp.',
    sections: [
      ['I cannot sign in', 'Check your email address and password. After several failed attempts sign-in pauses for up to 15 minutes. If you no longer know your password, contact support.'],
      ['My listing is not visible', 'New and edited listings wait for administrator approval. Your dashboard shows the current status.'],
      ['I need to change a listing', 'Open your dashboard, choose My Properties and select Edit.'],
      ['Something looks wrong with a listing', 'Do not send any money. Tell us the listing title and we will look into it.'],
    ], cta: ['/contact', 'footer.contactUs'],
  },
  privacy: {
    title: 'footer.privacy', lead: 'This page explains what information ISANGE handles and why.',
    sections: [
      ['Information you give us', 'Your name, email address, phone number and account role when you register, and the details, photos and videos you submit with properties, jobs and advertisements. If you subscribe to updates, we keep your email address.'],
      ['How we use it', 'To run your account, review and publish what you submit, connect interested people with listings, and contact you about your activity.'],
      ['What is public', 'Approved listings, jobs and advertisements are visible to everyone, including the media and contact details published with them.'],
      ['Services we rely on', 'We use hosting, media storage, email and SMS providers to operate the platform. They process information on our behalf.'],
      ['Stored in your browser', 'Your sign-in session, language and saved listings are kept in your browser. Clearing site data removes them.'],
      ['Your choices', 'You can ask to see, correct or delete your information by writing to info@isange.com.'],
    ],
  },
  terms: {
    title: 'footer.terms', lead: 'By using ISANGE you agree to these terms.',
    sections: [
      ['Your account', 'Give accurate information and keep your password private. You are responsible for activity on your account.'],
      ['Listings and advertisements', 'Only submit property, jobs or advertisements you have the right to offer. We may decline or remove submissions that are inaccurate, misleading or unlawful.'],
      ['Commission', 'Properties are listed without upfront commission. A 10% commission is due after a successful sale or rental, according to the applicable agreement.'],
      ['Advertising', 'Advertisements are paid for the selected period and published after review.'],
      ['Before you pay', 'ISANGE connects buyers, renters and owners. View the property and confirm ownership and documents before making any payment.'],
      ['Contact', 'Questions about these terms can be sent to info@isange.com.'],
    ],
  },
};

const Info = ({ page }) => {
  const { t } = useLanguage();
  const data = PAGES[page];
  const title = t({ contact: 'footer.contactUs', faq: 'footer.faq', blog: 'footer.blog' }[page] || data.title);
  usePageTitle(title);

  const contact = [
    [MapPin, t('property.address'), 'Kigali, Nyarugenge, Rwanda', 'https://www.google.com/maps/search/?api=1&query=Nyarugenge%2C+Kigali'],
    [Phone, 'WhatsApp', '+250 787 832 490', 'https://wa.me/250787832490'],
    [Mail, t('property.email'), 'info@isange.com', 'mailto:info@isange.com'],
  ];

  return (
    <div className="page">
      <div className="shell">
        <div className="max-w-3xl">
          <h1 className="h-page">{title}</h1>
          {data && <p className="mt-4 text-lg leading-relaxed text-gray-600">{data.lead}</p>}
        </div>

        {data && (
          <div className="mt-10 max-w-4xl">
            {data.sections.map(([h, body]) => (
              <section key={h} className="grid gap-2 border-t border-gray-300 py-6 md:grid-cols-[240px_1fr] md:gap-10">
                <h2 className="text-xl font-semibold">{h}</h2><p className="leading-relaxed text-gray-700">{body}</p>
              </section>
            ))}
            {data.cta && <Link to={data.cta[0]} className="btn btn-primary mt-3">{t(data.cta[1])}<ArrowRight className="h-4 w-4" /></Link>}
          </div>
        )}

        {page === 'contact' && (
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {contact.map(([Icon, label, value, href]) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="card p-6 transition-shadow hover:shadow-lift">
                <Icon className="h-6 w-6 text-green-700" /><span className="mt-4 block text-sm text-gray-600">{label}</span><span className="mt-1 block font-semibold">{value}</span>
              </a>
            ))}
          </div>
        )}

        {page === 'faq' && (
          <div className="mt-8 max-w-3xl border-t border-gray-300">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-gray-300">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">{q}<ChevronDown className="h-5 w-5 text-green-700 transition-transform group-open:rotate-180" /></summary>
                <p className="pb-5 leading-relaxed text-gray-700">{a}</p>
              </details>
            ))}
          </div>
        )}

        {page === 'blog' && (
          <div className="mt-8"><EmptyState Icon={FileText} text="No articles have been published yet."><Link to="/listings" className="btn btn-primary">{t('home.browseListings')}</Link><Link to="/jobs" className="btn btn-outline">{t('nav.jobs')}</Link></EmptyState></div>
        )}
      </div>
    </div>
  );
};
export default Info;
