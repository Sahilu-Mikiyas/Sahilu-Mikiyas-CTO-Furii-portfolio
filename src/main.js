// The work, in two families. Keep every line true: only real, public work is named.
const families = [
  {
    id: 'software',
    no: '01',
    name: 'Software',
    line: 'Platforms we own, and systems we build for the way a company actually runs.',
    groups: [
      {
        title: 'SaaS products',
        copy: 'Our own platforms, run on subscription, with roles, sign-in and Amharic and English throughout.',
        tags: ['Subscriptions', 'Multi-role dashboards', 'Payments in birr'],
        examples: [
          ['Furii Ads', 'Live', 'Ethiopian businesses order and track Meta ad campaigns, paid in birr.'],
          ['Keyframe agent studio', 'Live', 'Real estate agents order production, social and ads from one dashboard.'],
          ['FURII School OS', 'In development', 'A school platform with the Ethiopian calendar built in.'],
          ['Furii Properties marketplace', 'Prototype', 'Verified new homes in Addis Ababa, with a developer portal.'],
        ],
      },
      {
        title: 'Business systems',
        copy: 'Custom systems for operations: CRMs, back offices, booking and the dashboards leaders actually read.',
        tags: ['CRM and lead follow-up', 'Back office', 'Reporting'],
      },
      {
        title: 'Websites and web apps',
        copy: 'Fast, phone-first sites and web apps with real databases behind them, built to be used daily.',
        tags: ['Company sites', 'Property platforms', 'Web apps'],
      },
      {
        title: 'Bots, AI and automation',
        copy: 'Telegram bots, AI assistants and automatic follow-ups, so the routine work runs itself.',
        tags: ['Telegram bots', 'AI assistants', 'Automations'],
      },
    ],
  },
  {
    id: 'production',
    no: '02',
    name: 'Production',
    line: 'Films, ads and content that make a brand impossible to ignore.',
    groups: [
      {
        title: 'High-end production',
        copy: 'Brand films, commercials and launch videos: scripting, 4K shoots, editing, voice-over and sound design.',
        tags: ['Brand films', 'Commercials', 'Launch videos'],
      },
      {
        title: 'Real estate',
        copy: 'Property films and agent content in Addis Ababa, and remote-directed shoots for agents abroad.',
        tags: ['Property films', 'Agent content', 'Listings'],
      },
      {
        title: 'Advertising',
        copy: 'Ad films and social creatives, plus Meta campaigns set up, paid in birr and tracked end to end.',
        tags: ['Ad creatives', 'Meta campaigns', 'English and Amharic copy'],
      },
      {
        title: 'Digital marketing',
        copy: 'Social content, carousels and posting plans, measured against the numbers that matter.',
        tags: ['Social media', 'Content plans', 'Carousels'],
      },
      {
        title: 'Motion and animation',
        copy: 'Motion graphics, 2D and 3D animation, and explainers that make complex things simple.',
        tags: ['Motion graphics', '2D and 3D', 'Explainers'],
      },
    ],
  },
];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const renderFamilies = () => {
  document.querySelector('#families').innerHTML = families
    .map(
      (f) => `
    <div class="family reveal" data-family="${f.id}">
      <div class="family-head">
        <span class="no">${f.no}</span>
        <h3>${esc(f.name)}</h3>
        <p>${esc(f.line)}</p>
      </div>
      <div class="groups">
        ${f.groups
          .map(
            (g) => `
          <article class="group">
            <h4>${esc(g.title)}</h4>
            <p>${esc(g.copy)}</p>
            <div class="tags">${g.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
            ${
              g.examples
                ? `<ul class="examples">${g.examples
                    .map(([n, s, d]) => `<li><b>${esc(n)}</b><i>${esc(s)}</i><span>${esc(d)}</span></li>`)
                    .join('')}</ul>`
                : ''
            }
          </article>`,
          )
          .join('')}
      </div>
    </div>`,
    )
    .join('');
};

const enableFilter = () => {
  const buttons = [...document.querySelectorAll('.filter button')];
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      buttons.forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      const want = b.dataset.filter;
      document.querySelectorAll('.family').forEach((el) => {
        el.classList.toggle('hidden', want !== 'all' && el.dataset.family !== want);
      });
    }),
  );
};

const enableNav = () => {
  const nav = document.querySelector('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
};

const enableReveal = () => {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
    { threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
};

renderFamilies();
enableFilter();
enableNav();
enableReveal();
