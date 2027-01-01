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
      ['/assets/products/gym-clients.jpg', 'Coaches: every client\'s visits, workouts, weight, food and warnings'],
      ['/assets/products/gym-classes.jpg', 'Classes: members book in Telegram, with a waiting list when full'],
      ['/assets/products/gym-members.jpg', 'Members: who is active, expiring, overdue or gone quiet'],
      ['/assets/products/gym-desk.jpg', 'Front desk: scan a QR card, green means go, red means pay first'],
      ['/assets/products/gym-reminders.jpg', 'Reminders: a friendly-then-firm ladder sent by the Telegram bot'],
      ['/assets/products/gym-shop.jpg', 'Shop: gear, supplements and the juice bar, with stock'],
    ],
    story: {
      q: 'Why is a gym system', q2: 'only for the owner?',
      a: 'Furii Gym works for everyone who walks in. Members get guided, coaches get their time back, and the owner sees every birr.',
      back: { kind: 'screen', img: '/assets/products/gym-shop.jpg' },
      phone: { kind: 'chat', title: 'Furii Fitness bot', msgs: [['me', '/classes'], ['bot', 'Saturday 09:00 · Women-only strength. 6 of 14 places left.'], ['me', 'Book me in'], ['bot', 'You\'re in ✓ How did Tuesday\'s workout feel?'], ['opts', 'Easy|Good|Hard']] },
      roles: [
        { who: 'Member', screen: '/assets/products/gym-classes.jpg', lines: ['Books classes in Telegram with /classes', 'Logs workouts, food and how it felt', 'Gets tips in Amharic or English'] },
        { who: 'Coach', screen: '/assets/products/gym-clients.jpg', lines: ['Sees each client\'s visits, workouts and weight', 'Told when someone says "hard" twice: go easier', 'Knows who hasn\'t been in for a week'] },
        { who: 'Owner', screen: '/assets/products/furii-gym.jpg', lines: ['Sees who owes, and the bot reminds them', 'Every birr logged: cash, telebirr or bank', 'Classes, shop and juice bar in one place'] },
      ],
    },
  },
  {
    name: 'Keyframe agent studio', status: 'Live', img: '/assets/products/agent-studio.jpg', url: 'https://keyframe-studio.keyframe-studio.workers.dev/', live: true,
    pain: 'Real estate agents are too busy selling to film, design and post every week.',
    fix: 'One monthly package: we film, design, post and report, and the agent approves everything from one dashboard.',
    story: {
      q: 'Agents should sell homes,', q2: 'not edit videos.',
      a: 'We run the whole feed: shoots, reels, graphics, posting and reports. The agent signs in, approves, and gets back to selling.',
      back: { kind: 'poster', img: '/assets/clients/intisar-merkato-1.jpg' },
      phone: { kind: 'video', src: '/assets/reel/Short2-BeforeAfter.mp4', poster: '/assets/reel/Short2-BeforeAfter.jpg' },
      roles: [
        { who: 'Agent', screen: '/assets/products/studio-login.jpg', lines: ['Orders, deliverables and billing in one place', 'Approves before anything goes out', 'A strategy call and a report every month'] },
        { who: 'Furii crew', screen: '/assets/products/agent-studio.jpg', lines: ['24 videos, 8 graphics, 4 shoots a month', 'Field shoots and indoor studio sessions', 'Posting, captions, comments and DMs'] },
        { who: 'Buyers', lines: ['Tour the home before they visit', 'New listings, just-sold and open houses', 'Ads that turn views into leads'] },
      ],
    },
  },
  {
    name: 'Furii Ads', status: 'Live', img: '/assets/products/furii-ads.jpg', url: 'https://keyframe-studio.keyframe-studio.workers.dev/ads', live: true,
    pain: 'Running Meta ads from Ethiopia usually means finding someone with a foreign card.',
    fix: 'Businesses order a campaign, pay in birr and follow every step, with AI-drafted briefs in English and Amharic.',
    story: {
      q: 'Ads shouldn\'t need', q2: 'a foreign card.',
      a: 'Any business in Ethiopia can boost a post or run a planned campaign, in Amharic or English, and pay in birr.',
      phone: { kind: 'ad', page: 'Example business', title: '3 bedroom apartments in Bole', sub: 'Filmed on site. Book a viewing this week.', cta: 'Send message', img: '/assets/work/real-estate.jpg', meta: 'Live boost · $25 · Bole, 25–55' },
      roles: [
        { who: 'Business', screen: '/assets/products/ads-guide.jpg', lines: ['Orders in a few steps and pays in birr', 'A guide that talks in Amharic or English', 'Tracks the order with its number'] },
        { who: 'Furii team', screen: '/assets/products/furii-ads.jpg', lines: ['Plans the targeting and makes the ad', 'Watches and tunes it while it runs', 'Sends the results and the next steps'] },
        { who: 'Customers', lines: ['See an ad made for their trade', 'Message, book or visit straight from it'] },
      ],
    },
  },
];

// Animated line-art for the products still being built (no screens yet, so no screenshots).
const ART = {
  properties: `
    <g class="pin"><path class="ln hi" d="M200 30c-10 0-17 7-17 16 0 12 17 26 17 26s17-14 17-26c0-9-7-16-17-16z"/><circle class="ln hi" cx="200" cy="46" r="5"/></g>
    <path class="ln" d="M120 150 200 86l80 64v56H120z"/><path class="ln" d="M182 206v-38h36v38"/><rect class="ln" x="138" y="160" width="26" height="22"/><rect class="ln" x="236" y="160" width="26" height="22"/>
    <rect class="scan" x="112" y="84" width="176" height="2"/>
    <g transform="translate(58 96)"><g class="doc"><path class="ln" d="M0 0h34l10 10v50H0z"/><path class="ln thin2" d="M8 20h26M8 30h26M8 40h18"/><path class="ln hi tick" d="m10 50 5 5 10-10"/></g></g>
    <g transform="translate(314 106)"><g class="stamp"><circle class="ln hi" r="26"/><path class="ln hi check" pathLength="1" d="m-11 0 8 8 15-16"/></g></g>
    <g transform="translate(316 186)"><g class="tag"><rect x="-40" y="-14" width="80" height="28" rx="14" class="fillpaper"/><text y="5" text-anchor="middle" class="tx dark">ETB ✓</text></g></g>`,
  lali: `
    <path class="wave w1" d="M178 74q22-16 44 0"/><path class="wave w2" d="M166 62q34-24 68 0"/><path class="wave w3" d="M154 50q46-32 92 0"/>
    <path class="ln" d="M200 196c-30-14-70-14-100-6v-84c30-8 70-8 100 6z"/><path class="ln" d="M200 196c30-14 70-14 100-6v-84c-30-8-70-8-100 6z"/>
    <path class="ln thin2" d="M118 126c22-5 48-4 66 2M118 142c22-5 48-4 66 2M118 158c22-5 48-4 66 2"/>
    <path class="page" d="M200 112c30-14 70-14 100-6v84c-30-8-70-8-100 6z"/>
    <text class="glyph g1" x="104" y="92">A</text><text class="glyph g2" x="286" y="88">ሀ</text><text class="glyph g3" x="132" y="70">1</text><text class="glyph g4" x="262" y="64">★</text><text class="glyph g5" x="320" y="120">ለ</text>`,
  driving: `
    <path class="ln thin2" d="M30 112h340"/><path class="ln" d="M140 250 194 112M260 250l-54-138"/>
    <path class="lane" d="M200 250V114"/>
    <g transform="translate(96 178)"><circle class="ln thin2" r="28"/><circle class="ring" r="28" pathLength="1" transform="rotate(-90)"/><text y="5" text-anchor="middle" class="tx">Test</text></g>
    <g transform="translate(306 182)"><g class="wheel"><circle class="ln hi" r="36"/><circle class="ln hi" r="7"/><path class="ln hi" d="M-36 0h29M7 0h29M0 7v29"/></g></g>`,
  ride: `
    <path class="ln thin2" d="M20 70h360M20 140h360M20 210h360M90 20v220M190 20v220M290 20v220"/>
    <path class="route" d="M60 205c60 0 70-70 130-70s60-70 140-68"/>
    <circle class="ln hi" cx="60" cy="205" r="6"/>
    <g transform="translate(330 60)"><path class="ln hi" d="M0-22c-9 0-15 6-15 14 0 10 15 22 15 22s15-12 15-22c0-8-6-14-15-14z"/></g>
    <g class="car"><circle r="9" class="fillpaper"/><path class="bolt" d="m1-6-5 7h4l-2 5 6-7h-4z"/><animateMotion dur="5s" repeatCount="indefinite" path="M60 205c60 0 70-70 130-70s60-70 140-68"/></g>`,
  school: `
    <g transform="translate(70 40)"><rect class="ln" width="160" height="176" rx="10"/><path class="ln thin2" d="M0 30h160"/><text x="14" y="21" class="tx sm">Grade 7 · Term 1</text>
      <path class="ln thin2" d="M16 56h40M16 86h40M16 116h40M16 146h40"/>
      <rect class="bar b1" x="70" y="52" width="74" height="8" rx="4"/><rect class="bar b2" x="70" y="82" width="58" height="8" rx="4"/><rect class="bar b3" x="70" y="112" width="68" height="8" rx="4"/><rect class="bar b4" x="70" y="142" width="48" height="8" rx="4"/></g>
    <g transform="translate(260 40)"><rect class="ln hi" width="84" height="88" rx="10"/><path class="cal-top" d="M0 24V10A10 10 0 0 1 10 0h64a10 10 0 0 1 10 10v14z"/><text x="42" y="17" text-anchor="middle" class="tx dark eth">መስከረም</text><text x="42" y="70" text-anchor="middle" class="tx big">1</text></g>
    <g transform="translate(250 164)"><g class="bubble"><rect width="124" height="34" rx="17" class="fillpaper"/><text x="62" y="22" text-anchor="middle" class="tx dark">Report ready ✓</text></g></g>`,
  doctor: `
    <g transform="translate(86 125)"><circle class="pulse" r="30"/><circle class="ln hi" r="30"/><circle class="ln" cy="-8" r="8"/><path class="ln" d="M-14 16c2-9 8-13 14-13s12 4 14 13"/></g>
    <g transform="translate(314 125)"><circle class="pulse p2" r="30"/><circle class="ln hi" r="30"/><path class="ln hi" d="M-5-15h10v10h10v10H5v10H-5V5h-10V-5h10z"/></g>
    <path class="ln thin2" d="M118 125h164"/><path class="ecg" pathLength="1" d="M118 125h48l10-26 12 52 12-62 10 46 8-10h64"/>`,
};

const soon = [
  { name: 'Furii Properties marketplace', art: 'properties', niche: 'Real estate', q: 'What you see online', q2: 'should be what you get.', copy: 'Buyers can\'t trust what they see online. Every home here is site-visited, its documents checked and its price confirmed in birr.',
    roles: [['Buyers', ['Every home visited by our team', 'Documents checked before it\'s listed']], ['Sellers', ['A price confirmed in birr', 'Listed where buyers trust what they see']]] },
  { name: 'Lali Kids', art: 'lali', niche: 'Children, 3 to 9', q: 'Screen time', q2: 'that grows a reader.', copy: 'Narrated storybooks and animated lessons for Ethiopian kids aged 3 to 9, in English and Amharic: a better habit than endless scrolling.',
    roles: [['Kids', ['Storybooks read aloud, in English and Amharic', 'Animated lessons: English, maths and values']], ['Parents', ['A reading habit, not endless YouTube', 'One monthly subscription for the family']]] },
  { name: 'Driving licence platform', art: 'driving', niche: 'Education', q: 'Learn the road', q2: 'before you take the wheel.', copy: 'Training and test preparation for driving licence learners and the schools that teach them.',
    roles: [['Learners', ['Training for the licence', 'Preparation for the test']], ['Schools', ['Built for the schools that teach them']]] },
  { name: 'Furii Ride', art: 'ride', niche: 'Mobility', q: 'Addis, moving', q2: 'on electric.', copy: 'An electric ride-hailing app for Addis Ababa.',
    roles: [['Riders', ['Electric rides across Addis Ababa']], ['The city', ['Quieter, cleaner streets']]] },
  { name: 'FURII School OS', art: 'school', niche: 'Education', q: 'Marks belong in a system,', q2: 'not a notebook.', copy: 'Marks, reports and parent updates live in notebooks and spreadsheets. School OS puts them in one place, on the Ethiopian calendar.',
    roles: [['Teachers', ['Marks in one place, not spreadsheets']], ['Parents', ['Updates straight from the school']], ['Schools', ['Reports on the Ethiopian calendar']]] },
  { name: 'Doctor platform', art: 'doctor', niche: 'Health', q: 'Seeing a doctor', q2: 'shouldn\'t take all day.', copy: 'Connecting patients and doctors. More at launch.',
    roles: [['Patients', ['An easier way to reach a doctor']], ['Doctors', ['An easier way to reach patients']]] },
];

const reel = [
  { title: 'Furii launch film', meta: '74 s · brand film', src: '/assets/reel/launch-film.mp4', poster: '/assets/reel/launch-film.jpg', feature: true },
  { title: 'Addis, meet Furii', meta: 'Short · launch', src: '/assets/reel/Short1-Launch.mp4', poster: '/assets/reel/Short1-Launch.jpg' },
  { title: 'Before and after', meta: 'Short · agents', src: '/assets/reel/Short2-BeforeAfter.mp4', poster: '/assets/reel/Short2-BeforeAfter.jpg' },
  { title: 'The buyer abroad', meta: 'Short · diaspora', src: '/assets/reel/Short10-BuyerAbroad.mp4', poster: '/assets/reel/Short10-BuyerAbroad.jpg' },
];

const FMARK = '<svg viewBox="0 0 86 82" aria-hidden="true"><polygon points="0,15 15,0 29,0 0,29"/><polygon points="36,0 86,0 77,19 25,19 25,31 73,31 64,49 25,49 25,67 0,82 0,36"/></svg>';

const phoneHTML = (ph) => {
  if (ph.kind === 'video')
    return `<div class="st-phone"><video src="${ph.src}" poster="${ph.poster}" muted loop playsinline preload="none"></video></div>`;
  if (ph.kind === 'ad')
    return `<div class="st-phone ad"><div class="ad-top">${FMARK}<div><b>${esc(ph.page)}</b><span>Sponsored</span></div></div>
      <p class="ad-title">${esc(ph.title)}</p><div class="ad-img"><img src="${ph.img}" alt="" loading="lazy" /></div>
      <p class="ad-sub">${esc(ph.sub)}</p><span class="ad-cta">${esc(ph.cta)}</span><span class="ad-live"><i></i>${esc(ph.meta)}</span></div>`;
  return `<div class="st-phone chat"><div class="chat-top"><i>F</i><b>${esc(ph.title)}</b></div><div class="chat-body">${ph.msgs
    .map(([who, t], k) => (who === 'opts'
      ? `<p class="opts" style="--k:${k}">${t.split('|').map((o) => `<u>${esc(o)}</u>`).join('')}</p>`
      : `<p class="${who}" style="--k:${k}">${esc(t)}</p>`))
    .join('')}</div></div>`;
};

const renderProducts = () => {
  document.querySelector('#product-grid').innerHTML = products
    .map((p, i) => {
      const s = p.story;
      const screens = [...new Set([p.img, ...s.roles.map((r) => r.screen).filter(Boolean)])];
      return `
    <article class="story reveal${i % 2 ? ' flip' : ''}" data-story="${i}">
      <div class="story-copy">
        <div class="story-name"><h3>${esc(p.name)}</h3><i class="status">${esc(p.status)}</i></div>
        <p class="motto">${esc(s.q)} <em>${esc(s.q2)}</em></p>
        <p class="answer">${esc(s.a)}</p>
        <div class="story-pain"><p class="pain">${esc(p.pain)}</p><p>${esc(p.fix)}</p></div>
        <div class="product-actions"><button class="link-btn" data-open="${i}">Preview</button><a href="${p.url}" target="_blank" rel="noopener">Open it ↗</a></div>
      </div>
      <div class="stage" aria-label="${esc(p.name)}: who it works for">
        <div class="st-glow"></div><div class="st-f">${FMARK}</div>
        ${s.back ? (s.back.kind === 'poster' ? `<div class="st-back poster"><img src="${s.back.img}" alt="" loading="lazy" /></div>` : `<div class="st-back screen"><div class="bar"><i></i><i></i><i></i></div><img src="${s.back.img}" alt="" loading="lazy" /></div>`) : ''}
        <button class="st-main" data-open="${i}" aria-label="Preview ${esc(p.name)}">
          <div class="bar"><i></i><i></i><i></i><span>${esc(new URL(p.url).host)}</span></div>
          <div class="st-shots">${screens.map((src, k) => `<img src="${src}" alt="${esc(p.name)} screen" loading="lazy" data-src="${src}" class="${k ? '' : 'on'}" />`).join('')}<span class="st-sheen"></span></div>
          <span class="try">${p.live ? 'Try it live' : 'Click through'}</span>
        </button>
        ${phoneHTML(s.phone)}
        <svg class="st-wires" viewBox="0 0 1000 800" aria-hidden="true">${s.roles.map(() => '<path class="wire"/><path class="spark" pathLength="1"/>').join('')}</svg>
        <div class="st-hub">${FMARK}</div>
        <div class="chips">${s.roles
          .map((r, k) => `<div class="chip c${k + 1}" data-r="${k}"><span class="n">0${k + 1}</span><b>${esc(r.who)}</b><p class="line"><span>${esc(r.lines[0])}</span></p><i class="pips">${r.lines.map((_, j) => `<u class="${j ? '' : 'on'}"></u>`).join('')}</i></div>`)
          .join('')}</div>
      </div>
    </article>`;
    })
    .join('');
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openPreview(products[+b.dataset.open])));
  enableStories();
};

// The motto scenes: each role card lights up in turn, a spark runs along its wire to the F hub,
// and the main screen switches to that person's view.
const enableStories = () => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.story').forEach((el) => {
    const p = products[+el.dataset.story];
    const stage = el.querySelector('.stage');
    const chips = [...el.querySelectorAll('.chip')];
    const wires = [...el.querySelectorAll('.wire')], sparks = [...el.querySelectorAll('.spark')];
    const shots = [...el.querySelectorAll('.st-shots img')], sheen = el.querySelector('.st-sheen');
    const hub = el.querySelector('.st-hub'), vid = el.querySelector('.st-phone video');
    const lineIx = chips.map(() => 0);
    let turn = 0, timer = null;

    const layout = () => {
      const sr = stage.getBoundingClientRect();
      if (!sr.width) return;
      const k = 1000 / sr.width;
      const hr = hub.getBoundingClientRect();
      const hx = (hr.left + hr.width / 2 - sr.left) * k, hy = (hr.top + hr.height / 2 - sr.top) * k;
      chips.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const cx = (r.left + r.width / 2 - sr.left) * k, cy = (r.top + r.height / 2 - sr.top) * k;
        const mx = (cx + hx) / 2 + (cy - hy) * 0.18, my = (cy + hy) / 2 - (cx - hx) * 0.18;
        const d = `M${cx.toFixed(1)} ${cy.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${hx.toFixed(1)} ${hy.toFixed(1)}`;
        wires[i].setAttribute('d', d); sparks[i].setAttribute('d', d);
      });
    };

    const light = (i, advance) => {
      const c = chips[i], role = p.story.roles[i];
      if (advance) {
        lineIx[i] = (lineIx[i] + 1) % role.lines.length;
        const line = c.querySelector('.line');
        const next = document.createElement('span');
        next.textContent = role.lines[lineIx[i]];
        next.className = 'in';
        line.querySelector('span:not(.out)')?.classList.add('out');
        line.append(next);
        setTimeout(() => line.querySelectorAll('.out').forEach((o) => o.remove()), 700);
        c.querySelectorAll('.pips u').forEach((u, j) => u.classList.toggle('on', j === lineIx[i]));
      }
      chips.forEach((x, j) => x.classList.toggle('active', j === i));
      wires.forEach((w, j) => w.classList.toggle('active', j === i));
      const spark = sparks[i];
      spark.classList.remove('run'); void spark.getBoundingClientRect(); spark.classList.add('run');
      if (role.screen) {
        setTimeout(() => {
          shots.forEach((im) => im.classList.toggle('on', im.dataset.src === role.screen));
          sheen.classList.remove('run'); void sheen.offsetWidth; sheen.classList.add('run');
          hub.classList.remove('ping'); void hub.offsetWidth; hub.classList.add('ping');
        }, still ? 0 : 650);
      } else {
        setTimeout(() => { hub.classList.remove('ping'); void hub.offsetWidth; hub.classList.add('ping'); }, 650);
      }
    };

    const tick = () => { turn = (turn + 1) % chips.length; light(turn, true); };
    const start = () => { if (timer || still) return; layout(); timer = setInterval(tick, 3400); vid?.play().catch(() => {}); el.classList.add('live'); };
    const stop = () => { clearInterval(timer); timer = null; vid?.pause(); el.classList.remove('live'); };

    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(stage);
    layout();
    light(0, false);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? start() : stop())), { threshold: 0.35 }).observe(stage);
    }
  });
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
      <div class="soon-art art-${p.art}" aria-hidden="true">
        <svg class="soon-f" viewBox="0 0 86 82"><polygon points="0,15 15,0 29,0 0,29"/><polygon points="36,0 86,0 77,19 25,19 25,31 73,31 64,49 25,49 25,67 0,82 0,36"/></svg>
        <svg class="art" viewBox="0 0 400 250">${ART[p.art]}</svg>
        <span class="soon-tag">Coming soon</span>
        <span class="soon-niche">${esc(p.niche)}</span>
      </div>
      <div class="product-body">
        <h3>${esc(p.name)}</h3>
        <p class="motto sm">${esc(p.q)} <em>${esc(p.q2)}</em></p>
        <div class="mchips">${p.roles.map(([who, lines]) => `<span class="mchip" data-lines="${esc(JSON.stringify(lines))}"><b>${esc(who)}</b><i>${esc(lines[0])}</i></span>`).join('')}</div>
        <p>${esc(p.copy)}</p>
      </div>
    </article>`,
    )
    .join('');
  // Cycle each card's role lines while the card is on screen.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const onScreen = new Set();
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target))), { threshold: 0.3 }) : null;
  document.querySelectorAll('#soon-grid .soon').forEach((c) => { io ? io.observe(c) : onScreen.add(c); c.classList.add('anim'); });
  let beat = 0;
  setInterval(() => {
    beat++;
    onScreen.forEach((card) => {
      const chips = [...card.querySelectorAll('.mchip')];
      const k = beat % chips.length, chip = chips[k];
      chips.forEach((x, j) => x.classList.toggle('on', j === k));
      const lines = JSON.parse(chip.dataset.lines);
      if (lines.length < 2) return;
      const i = chip.querySelector('i');
      const n = (lines.indexOf(i.textContent) + 1) % lines.length;
      i.classList.add('swap');
      setTimeout(() => { i.textContent = lines[n]; i.classList.remove('swap'); }, 300);
    });
  }, 2800);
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
