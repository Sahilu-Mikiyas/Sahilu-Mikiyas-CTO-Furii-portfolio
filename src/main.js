// The work, in two families. Keep every line true: only real, public work is named.
const families = [
  {
    id: 'software',
    no: '01',
    name: 'Software',
    line: 'Platforms we own, and systems we build for the way a company actually runs.',
    groups: [
      {
        title: 'SaaS products', viz: 'saas',
        copy: 'Our own platforms, run on subscription, with roles, sign-in and Amharic and English throughout.',
        tags: ['Subscriptions', 'Multi-role dashboards', 'Payments in birr'],
        examples: [
          ['Furii Ads', 'Live', 'Ethiopian businesses order and track Meta ad campaigns, paid in birr.'],
          ['Keyframe agent studio', 'Live', 'Real estate agents order production, social and ads from one dashboard.'],
          ['Furii Gym', 'Live demo', 'Members, payments and the front desk for gyms, in Amharic and English.'],
          ['Furii Properties marketplace', 'Coming soon', 'Verified new homes in Addis Ababa, with a developer portal.'],
          ['Lali Kids', 'Coming soon', 'A Furii platform for children.'],
          ['Driving licence platform', 'Coming soon', 'Training and test preparation for licence learners.'],
          ['Furii Ride', 'Coming soon', 'Electric ride-hailing for Addis Ababa.'],
          ['FURII School OS', 'Coming soon', 'A school platform with the Ethiopian calendar built in.'],
          ['Doctor platform', 'Coming soon', 'Connecting patients and doctors.'],
        ],
      },
      {
        title: 'Enterprise systems', viz: 'enterprise',
        copy: 'Operations, finance, HR and sales systems built around how an organisation really runs, with roles, approvals, audit trails and reporting.',
        tags: ['Role-based access', 'Approvals and audit', 'Reporting'],
      },
      {
        title: 'Platforms and marketplaces', viz: 'platform',
        copy: 'Multi-sided platforms that connect buyers, sellers and operators, with verification, payments and a full back office.',
        tags: ['Marketplaces', 'Partner portals', 'Back offices'],
      },
      {
        title: 'Mobile apps', viz: 'mobile',
        copy: 'Android apps for customers and field teams, including apps that read bank texts and log payments automatically.',
        tags: ['Android', 'SMS and notifications', 'Offline-ready'],
      },
      {
        title: 'AI and automation', viz: 'ai',
        copy: 'AI assistants built on the Claude API, Telegram bots and automatic follow-ups, so the routine work runs itself.',
        tags: ['AI assistants', 'Telegram bots', 'Workflow automation'],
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
        title: 'High-end production', clip: 'high-end',
        copy: 'Brand films, commercials and launch videos: scripting, 4K shoots, editing, voice-over and sound design.',
        tags: ['Brand films', 'Commercials', 'Launch videos'],
      },
      {
        title: 'Real estate', clip: 'real-estate',
        copy: 'Property films and agent content in Addis Ababa, and remote-directed shoots for agents abroad.',
        tags: ['Property films', 'Agent content', 'Listings'],
      },
      {
        title: 'Advertising', clip: 'advertising',
        copy: 'Ad films and social creatives, plus Meta campaigns set up, paid in birr and tracked end to end.',
        tags: ['Ad creatives', 'Meta campaigns', 'English and Amharic copy'],
      },
      {
        title: 'Digital marketing', clip: 'marketing',
        copy: 'Social content, carousels and posting plans, measured against the numbers that matter.',
        tags: ['Social media', 'Content plans', 'Carousels'],
      },
      {
        title: 'Motion and animation', clip: 'motion',
        copy: 'Motion graphics, 2D and 3D animation, and explainers that make complex things simple.',
        tags: ['Motion graphics', '2D and 3D', 'Explainers'],
      },
    ],
  },
];


// Small live interfaces for the software cards (drawn in HTML/CSS, animated by CSS).
const VIZ = {
  saas: `<div class="ui ui-saas">
      <div class="ui-card big"><span>Revenue, this month</span><b data-count="271600">0</b><i>birr</i><div class="bars">${[38, 52, 44, 63, 58, 72, 80, 95].map((h, i) => `<em style="--h:${h}%;--d:${i * 0.12}s"></em>`).join('')}</div></div>
      <div class="ui-col">
        <div class="ui-row"><span>Abebe K.</span><u class="pill ok">Paid</u></div>
        <div class="ui-row"><span>Hana T.</span><u class="pill warn">Due 3 days</u></div>
        <div class="ui-row pop"><span>Dawit M.</span><u class="pill ok">Paid · telebirr</u></div>
      </div></div>`,
  enterprise: `<div class="ui ui-flow">
      <div class="steps"><span>Request</span><span>Review</span><span>Approved</span><i class="runner"></i></div>
      <div class="audit"><p>09:12 · Purchase request · 48,000 birr</p><p>09:40 · Reviewed by Finance</p><p>10:05 · Approved by the GM ✓</p></div></div>`,
  platform: `<div class="ui ui-net"><svg viewBox="0 0 320 150" aria-hidden="true">
      ${[[40, 30], [40, 75], [40, 120]].map(([x, y]) => `<path class="flow" d="M${x} ${y} C110 ${y} 120 75 160 75"/>`).join('')}
      ${[[280, 30], [280, 75], [280, 120]].map(([x, y]) => `<path class="flow r" d="M160 75 C200 75 210 ${y} ${x} ${y}"/>`).join('')}
      ${[[40, 30], [40, 75], [40, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" class="dot"/>`).join('')}
      ${[[280, 30], [280, 75], [280, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" class="dot"/>`).join('')}
      <circle cx="160" cy="75" r="18" class="hub"/><text x="160" y="80" text-anchor="middle">F</text>
      <text x="40" y="146" text-anchor="middle" class="lbl">Buyers</text><text x="280" y="146" text-anchor="middle" class="lbl">Sellers</text></svg></div>`,
  mobile: `<div class="ui ui-phone"><div class="phone-mini">
      <div class="notif"><b>Bank</b><span>You received 1,000.00 ETB</span></div>
      <div class="sheet"><p>What was that for?</p><div><u>Wedding</u><u>Car</u><u>Savings</u></div></div>
      <div class="home"></div></div></div>`,
  ai: `<div class="ui ui-chat">
      <p class="me">Remind the 29 overdue members</p>
      <p class="bot typing"><i></i><i></i><i></i></p>
      <p class="bot reply">Done. 29 reminders go out at 6 pm, in each member's language.</p>
      <p class="sys">Follow-up scheduled for Friday ✓</p></div>`,
};
const clipHTML = (c) => `<div class="clip-card"><video src="/assets/work/${c}.mp4" poster="/assets/work/${c}.jpg" muted loop playsinline preload="none"></video></div>`;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);


const products = [
  {
    name: 'Furii Gym', status: 'Live demo', img: '/assets/products/furii-gym.jpg', url: 'https://furii-gym-dashboard.vercel.app/',
    pain: 'Gyms lose money to members who quietly stop paying, and to cash nobody tracks.',
    fix: 'Furii Gym shows who owes, reminds them on Telegram in their own language, and logs every birr: cash, telebirr or bank.',
    slides: [
      ['/assets/products/furii-gym.jpg', 'Overview: revenue, money owed and check-ins at a glance'],
      ['/assets/products/gym-members.jpg', 'Members: who is active, expiring, overdue or gone quiet'],
      ['/assets/products/gym-desk.jpg', 'Front desk: scan a QR card, green means go, red means pay first'],
      ['/assets/products/gym-reminders.jpg', 'Reminders: a friendly-then-firm ladder sent by the Telegram bot'],
    ],
  },
  {
    name: 'Keyframe agent studio', status: 'Live', img: '/assets/products/agent-studio.jpg', url: 'https://keyframe-studio.keyframe-studio.workers.dev/', live: true,
    pain: 'Real estate agents are too busy selling to film, design and post every week.',
    fix: 'One monthly package: we film, design, post and report, and the agent approves everything from one dashboard.',
  },
  {
    name: 'Furii Ads', status: 'Live', img: '/assets/products/furii-ads.jpg', url: 'https://keyframe-studio.keyframe-studio.workers.dev/ads', live: true,
    pain: 'Running Meta ads from Ethiopia usually means finding someone with a foreign card.',
    fix: 'Businesses order a campaign, pay in birr and follow every step, with AI-drafted briefs in English and Amharic.',
  },
];

const ICONS = {
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
  kids: '<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
  wheel: '<circle cx="12" cy="12" r="8" fill="none" stroke-width="2"/><circle cx="12" cy="12" r="2.4"/><path d="M4.5 10.5h5M14.5 10.5h5M12 14.4V20" fill="none" stroke-width="2"/>',
  ride: '<path d="M5 16h14l-1.6-5.2A2 2 0 0 0 15.5 9.4h-7a2 2 0 0 0-1.9 1.4zM4 16v3h3v-2M17 17v2h3v-3"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/><path d="M13 3l-3 4h3l-2 3" fill="none" stroke-width="1.6"/>',
  school: '<path d="M12 4 2 9l10 5 8-4v6h2V9zM6 12.5v3.5c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.5l-6 3z"/>',
  health: '<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/>',
};
const soon = [
  { name: 'Furii Properties marketplace', icon: 'home', niche: 'Real estate', copy: 'Buyers can\'t trust what they see online. Every home here is site-visited, its documents checked and its price confirmed in birr.' },
  { name: 'Lali Kids', icon: 'kids', niche: 'Children', copy: 'A Furii platform for children. More at launch.' },
  { name: 'Driving licence platform', icon: 'wheel', niche: 'Education', copy: 'Training and test preparation for driving licence learners and the schools that teach them.' },
  { name: 'Furii Ride', icon: 'ride', niche: 'Mobility', copy: 'An electric ride-hailing app for Addis Ababa.' },
  { name: 'FURII School OS', icon: 'school', niche: 'Education', copy: 'Marks, reports and parent updates live in notebooks and spreadsheets. School OS puts them in one place, on the Ethiopian calendar.' },
  { name: 'Doctor platform', icon: 'health', niche: 'Health', copy: 'Connecting patients and doctors. More at launch.' },
];

const reel = [
  { title: 'Furii launch film', meta: '74 s · brand film', src: '/assets/reel/launch-film.mp4', poster: '/assets/reel/launch-film.jpg', feature: true },
  { title: 'Addis, meet Furii', meta: 'Short · launch', src: '/assets/reel/Short1-Launch.mp4', poster: '/assets/reel/Short1-Launch.jpg' },
  { title: 'Before and after', meta: 'Short · agents', src: '/assets/reel/Short2-BeforeAfter.mp4', poster: '/assets/reel/Short2-BeforeAfter.jpg' },
  { title: 'The buyer abroad', meta: 'Short · diaspora', src: '/assets/reel/Short10-BuyerAbroad.mp4', poster: '/assets/reel/Short10-BuyerAbroad.jpg' },
];

const renderProducts = () => {
  document.querySelector('#product-grid').innerHTML = products
    .map(
      (p, i) => `
    <article class="product reveal">
      <button class="frame" data-open="${i}" aria-label="Preview ${esc(p.name)}"><div class="bar"><i></i><i></i><i></i><span>${esc(new URL(p.url).host)}</span></div><img src="${p.img}" alt="${esc(p.name)} screen" loading="lazy" /><span class="try">${p.live ? 'Try it live' : 'Click through'}</span></button>
      <div class="product-body">
        <div><h3>${esc(p.name)}</h3><i class="status">${esc(p.status)}</i></div>
        <p class="pain">${esc(p.pain)}</p>
        <p>${esc(p.fix)}</p>
        <div class="product-actions"><button class="link-btn" data-open="${i}">Preview</button><a href="${p.url}" target="_blank" rel="noopener">Open it ↗</a></div>
      </div>
    </article>`,
    )
    .join('');
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openPreview(products[+b.dataset.open])));
};

const modal = document.createElement('dialog');
modal.className = 'preview';
document.body.append(modal);
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => { if (!modal.open) { modal.innerHTML = ''; document.body.style.overflow = ''; } });

const openPreview = (p) => {
  const host = esc(new URL(p.url).host);
  const stage = p.live
    ? `<iframe src="${p.url}" title="${esc(p.name)} live"></iframe>`
    : `<div class="slides">${p.slides.map(([src], i) => `<img src="${src}" alt="" class="${i ? '' : 'on'}" />`).join('')}</div>`;
  modal.innerHTML = `
    <div class="pv">
      <div class="pv-frame"><div class="bar"><i></i><i></i><i></i><span>${host}</span>${p.live ? '<b class="live-dot">Live</b>' : ''}</div>${stage}</div>
      <aside class="pv-side">
        <button class="pv-close" aria-label="Close preview">×</button>
        <p class="label">${esc(p.status)}</p>
        <h3>${esc(p.name)}</h3>
        <p class="pain">${esc(p.pain)}</p>
        <p>${esc(p.fix)}</p>
        ${p.slides ? `<div class="pv-tabs">${p.slides.map(([, cap], i) => `<button data-s="${i}" aria-pressed="${!i}">${esc(cap.split(':')[0])}</button>`).join('')}</div><p class="pv-cap">${esc(p.slides[0][1])}</p>` : '<p class="pv-cap">This is the real product, running live. Click around.</p>'}
        <a class="btn solid" href="${p.url}" target="_blank" rel="noopener">Open the full product ↗</a>
      </aside>
    </div>`;
  modal.querySelector('.pv-close').onclick = () => modal.close();
  if (p.slides) {
    const imgs = modal.querySelectorAll('.slides img'), cap = modal.querySelector('.pv-cap');
    modal.querySelectorAll('[data-s]').forEach((b) => b.addEventListener('click', () => {
      const n = +b.dataset.s;
      imgs.forEach((im, j) => im.classList.toggle('on', j === n));
      modal.querySelectorAll('[data-s]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      cap.textContent = p.slides[n][1];
    }));
  }
  document.body.style.overflow = 'hidden';
  modal.showModal();
};

const renderSoon = () => {
  document.querySelector('#soon-grid').innerHTML = soon
    .map(
      (p) => `
    <article class="soon reveal">
      <div class="soon-art" aria-hidden="true">
        <svg class="soon-f" viewBox="0 0 86 82"><polygon points="0,15 15,0 29,0 0,29"/><polygon points="36,0 86,0 77,19 25,19 25,31 73,31 64,49 25,49 25,67 0,82 0,36"/></svg>
        <svg class="soon-icon" viewBox="0 0 24 24">${ICONS[p.icon]}</svg>
        <span class="soon-tag">Coming soon</span>
        <span class="soon-niche">${esc(p.niche)}</span>
      </div>
      <div class="product-body"><h3>${esc(p.name)}</h3><p>${esc(p.copy)}</p></div>
    </article>`,
    )
    .join('');
};

const renderReel = () => {
  document.querySelector('#reel-grid').innerHTML = reel
    .map(
      (r, i) => `
    <figure class="clip${r.feature ? ' feature' : ''}" data-i="${i}">
      <div class="phone">
        <video src="${r.src}" poster="${r.poster}" preload="none" playsinline loop></video>
        <button class="play" aria-label="Play ${esc(r.title)}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
      </div>
      <figcaption><b>${esc(r.title)}</b><span>${esc(r.meta)}</span></figcaption>
    </figure>`,
    )
    .join('');
  const clips = [...document.querySelectorAll('.clip')];
  clips.forEach((c) => {
    const v = c.querySelector('video');
    c.querySelector('.phone').addEventListener('click', () => {
      if (v.paused) {
        clips.forEach((o) => { const ov = o.querySelector('video'); if (ov !== v) { ov.pause(); o.classList.remove('playing'); } });
        v.controls = true;
        v.play().catch(() => {});
        c.classList.add('playing');
      }
    });
    v.addEventListener('pause', () => c.classList.remove('playing'));
    v.addEventListener('play', () => c.classList.add('playing'));
  });
};


const clients = [
  { name: 'Intisar', role: 'Realtor · Addis Ababa', note: 'Our newest agent: brand, graphics and monthly content', url: 'https://www.tiktok.com/@intisar_realtor', feature: true, gallery: ['intisar-merkato-1', 'intisar-merkato-2', 'intisar-bethel'] },
  { name: 'Melissa Orta', role: 'Realtor · Lehigh Acres, Florida', url: 'https://www.tiktok.com/@melissaortarealtor', slug: 'melissa-orta', cls: 'b-tall' },
  { name: 'Kelsie Blevins', role: 'Realtor · Hickory and Lake Norman, North Carolina', url: 'https://www.tiktok.com/@kelssie3', slug: 'kelsie-blevins', cls: 'b-wide' },
  { name: 'Courtney Lata', role: 'Realtor · North Idaho', url: 'https://www.tiktok.com/@court_lata', slug: 'courtney-lata' },
  { name: 'Home Flex Media', role: 'Real estate media · Dallas, Texas', url: 'https://www.tiktok.com/@homeflexmedia', slug: 'home-flex-media' },
  { name: 'Lê Hiếu', role: 'Real estate broker · Ho Chi Minh City', url: 'https://www.tiktok.com/@lehieu.broker', slug: 'le-hieu' },
  { name: 'Four Horsemen Media', role: 'Marketing agency · North Carolina', url: 'https://www.tiktok.com/@fourhorsemenmedia', slug: 'four-horsemen', logoOnly: true, cls: 'b-banner' },
];

const renderClients = () => {
  const C = '/assets/clients/';
  document.querySelector('#bento').innerHTML = clients
    .map((c) => {
      if (c.feature)
        return `
    <a class="b-card b-feature reveal" href="${c.url}" target="_blank" rel="noopener">
      <div class="fan">${c.gallery.map((g, i) => `<img src="${C}${g}.jpg" alt="Graphic made for ${esc(c.name)}" loading="lazy" style="--i:${i}" />`).join('')}</div>
      <div class="b-info"><span class="b-kicker">New agent</span><h3>${esc(c.name)}</h3><p>${esc(c.role)}</p><p class="b-note">${esc(c.note)}</p><span class="b-go">View on TikTok ↗</span></div>
    </a>`;
      if (c.logoOnly)
        return `
    <a class="b-card ${c.cls} reveal" href="${c.url}" target="_blank" rel="noopener">
      <img class="b-logo" src="${C}${c.slug}-avatar.jpg" alt="${esc(c.name)} logo" loading="lazy" />
      <div class="b-info"><h3>${esc(c.name)}</h3><p>${esc(c.role)}</p></div>
      <span class="b-go">View on TikTok ↗</span>
    </a>`;
      return `
    <a class="b-card ${c.cls || ''} reveal" href="${c.url}" target="_blank" rel="noopener">
      <div class="b-shot"><img src="${C}${c.slug}-grid.jpg" alt="${esc(c.name)} on TikTok" loading="lazy" /></div>
      <div class="b-info"><img class="b-avatar" src="${C}${c.slug}-avatar.jpg" alt="" loading="lazy" /><div><h3>${esc(c.name)}</h3><p>${esc(c.role)}</p></div><span class="b-go">↗</span></div>
    </a>`;
    })
    .join('');
};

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
          <article class="group${g.viz ? ' has-viz' : ''}${g.clip ? ' has-clip' : ''}">
            ${g.viz ? `<div class="viz">${VIZ[g.viz]}</div>` : ''}${g.clip ? clipHTML(g.clip) : ''}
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
        const hide = want !== 'all' && el.dataset.family !== want;
        el.classList.toggle('hidden', hide);
        if (!hide) { el.classList.remove('enter'); void el.offsetWidth; el.classList.add('enter'); }
      });
    }),
  );
};


// Bring the work cards to life: clips play and counters run while in view.
const enableLiveWork = () => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const count = (el) => {
    const to = +el.dataset.count, t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / 1600); el.textContent = fmt(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    const card = e.target;
    const v = card.querySelector('video');
    if (e.isIntersecting) {
      card.classList.add('live');
      if (v && !calm) v.play().catch(() => {});
      card.querySelectorAll('[data-count]').forEach(count);
    } else {
      card.classList.remove('live');
      if (v) v.pause();
    }
  }), { threshold: 0.45 });
  document.querySelectorAll('.group.has-viz, .group.has-clip').forEach((g) => io.observe(g));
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

const enableHeroFilm = () => {
  const v = document.querySelector('#hero-video');
  if (!v) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  if (calm) return;
  v.src = matchMedia('(max-width: 760px)').matches ? '/assets/reel/hero-loop-mobile.mp4' : '/assets/reel/hero-loop.mp4';
  v.addEventListener('playing', () => v.classList.add('on'), { once: true });
  v.play().catch(() => {});
};

renderFamilies();
enableHeroFilm();
renderProducts();
renderClients();
renderSoon();
renderReel();
enableFilter();
enableNav();
enableLiveWork();
enableReveal();
