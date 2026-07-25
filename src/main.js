const services = [
  ['Enterprise Software', 'Hospital, school, university, government, HR, CRM, manufacturing, retail, hotel, and NGO platforms.'],
  ['SaaS Products', 'Subscription software designed around repeatable workflows, clean onboarding, and measurable value.'],
  ['Internal Systems', 'Custom tools for operations, approvals, finance, reporting, inventory, people, and field teams.'],
  ['AI Solutions', 'Assistants, workflow automation, document intelligence, predictive analytics, and knowledge systems.'],
  ['Cloud Infrastructure', 'Deployment, monitoring, scaling, DevOps, security, backups, and disaster recovery.'],
  ['Media & Production', 'Brand films, commercials, launch videos, motion graphics, photography, and corporate content.'],
];

const expertise = [
  'Enterprise Architecture',
  'Distributed Systems',
  'AI Integration',
  'Product Strategy',
  'User Experience',
  'Cloud Operations',
  'Security & Permissions',
  'Observability',
];

const systems = [
  ['MedCore', 'Healthcare', ['EMR', 'Billing', 'Lab', 'Pharmacy', 'AI Summaries']],
  ['EduCore', 'Education', ['Admissions', 'LMS', 'Finance', 'Exams', 'Parent Portal']],
  ['PeopleCore', 'HR', ['Payroll', 'Recruitment', 'Attendance', 'Performance']],
  ['EstateCore', 'Property', ['Leases', 'Tenants', 'Maintenance', 'Payments']],
  ['RetailCore', 'Retail', ['POS', 'Inventory', 'Branches', 'Loyalty']],
  ['FinanceCore', 'Finance', ['KYC', 'Approvals', 'Ledger', 'Risk']],
  ['GovCore', 'Government', ['Permits', 'Cases', 'Audit', 'Citizen Portal']],
  ['ImpactCore', 'NGO', ['Programs', 'Donors', 'Field Data', 'Reports']],
  ['HospitalityCore', 'Hospitality', ['Bookings', 'POS', 'Rooms', 'Guests']],
  ['FactoryCore', 'Manufacturing', ['MRP', 'Quality', 'Orders', 'Procurement']],
];

const mockup = (name) => `
  <div class="mockup">
    <div class="topbar"><i></i><i></i><i></i></div>
    <div class="screen">
      <div class="side"></div>
      <div class="dash">
        <b>${name}</b>
        <div class="chart"></div>
        <div class="rows"><span></span><span></span><span></span></div>
      </div>
    </div>
  </div>
`;

const renderServices = () => {
  document.querySelector('#service-grid').innerHTML = services
    .map(([title, copy], index) => `<article><span>0${index + 1}</span><h3>${title}</h3><p>${copy}</p></article>`)
    .join('');
};

const renderExpertise = () => {
  document.querySelector('#expertise-list').innerHTML = expertise
    .map((item, index) => `<div><span>${String(index + 1).padStart(2, '0')}</span>${item}</div>`)
    .join('');
};

const renderSystems = () => {
  document.querySelector('#system-grid').innerHTML = systems
    .map(([name, category, tags]) => `
      <article class="system-card">
        ${mockup(name)}
        <div class="card-body">
          <p class="system-type">${category}</p>
          <h3>${name}</h3>
          <p>A product family designed for problem definition, user workflows, AI capabilities, security, scale, and future roadmap.</p>
          <div class="pills">${tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
        </div>
      </article>
    `)
    .join('');
};

const enableScrollNavigation = () => {
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
};

renderServices();
renderExpertise();
renderSystems();
enableScrollNavigation();
