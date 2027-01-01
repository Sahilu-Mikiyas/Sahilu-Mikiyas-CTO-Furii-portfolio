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
        title: 'High-end production', deck: ['he-film.mp4', 'he-2.jpg', 'he-3.jpg'],
        copy: 'Brand films, commercials and launch videos: scripting, 4K shoots, editing, voice-over and sound design.',
        tags: ['Brand films', 'Commercials', 'Launch videos'],
      },
      {
        title: 'Real estate', deck: ['re-buyer.mp4', 're-piassa.jpg', 're-homes.jpg'],
        copy: 'Property films and agent content in Addis Ababa, and remote-directed shoots for agents abroad.',
        tags: ['Property films', 'Agent content', 'Listings'],
      },
      {
        title: 'Advertising', deck: ['ad-merkato.jpg', 'ad-bethel.jpg', 'ad-merkato3.jpg'],
        copy: 'Ad films and social creatives, plus Meta campaigns set up, paid in birr and tracked end to end.',
        tags: ['Ad creatives', 'Meta campaigns', 'English and Amharic copy'],
      },
      {
        title: 'Digital marketing', deck: ['dm-lastpost.mp4', 'dm-c1.jpg', 'dm-c2.jpg'],
        copy: 'Social content, carousels and posting plans, measured against the numbers that matter.',
        tags: ['Social media', 'Content plans', 'Carousels'],
      },
      {
        title: 'Motion and animation', deck: ['mo-film.mp4', 'mo-3.jpg', 'mo-launch.jpg'],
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
const deckHTML = (items) => `<div class="deck">${items
  .map((f, k) => `<div class="dcard s${k}">${f.endsWith('.mp4')
    ? `<video src="/assets/deck/${f}" poster="/assets/deck/${f.replace('.mp4', '.jpg')}" muted loop playsinline preload="none"></video>`
    : `<img src="/assets/deck/${f}" alt="" loading="lazy" />`}</div>`)
  .join('')}</div>`;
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

// Coming soon: each poster shows the product helping someone, as a live overlay.
// A cinematic Ethiopian shot goes behind it once made: set `shot` to its file in /assets/soon/.
const HUD = {
  ride: `<div class="hud">
      <div class="h-top"><span class="h-lbl">Fare</span><span class="h-ev">⚡ Electric</span></div>
      <p class="h-big"><b data-meter="186.40">0.00</b> <small>ETB</small></p>
      <div class="h-route"><span>Bole</span><i><u></u></i><span>Piassa</span></div>
      <div class="h-foot"><span class="bat"><i></i></span><span>82% · 214 km range</span><span>12 min</span></div></div>`,
  properties: `<div class="hud">
      <div class="h-top"><span class="h-lbl">Home check · CMC</span><span class="h-ev">3 bed</span></div>
      <ul class="h-checks"><li style="--k:0">Site visited by our team<i>✓</i></li><li style="--k:1">Title deed checked<i>✓</i></li><li style="--k:2">Price confirmed · 8.4M ETB<i>✓</i></li></ul>
      <span class="h-stamp">Verified</span></div>`,
  lali: `<div class="hud">
      <div class="h-top"><span class="h-lbl">Story time · page 3 of 12</span><span class="h-ev">አማ · EN</span></div>
      <p class="h-read">${'Lali looked up at the big, bright moon.'.split(' ').map((w, k) => `<span style="--k:${k}">${w}</span>`).join(' ')}</p>
      <div class="h-play"><i class="pl"></i><span class="wave">${'<u></u>'.repeat(18)}</span><span>0:42</span></div></div>`,
  driving: `<div class="hud">
      <div class="h-top"><span class="h-lbl">Practice test · 14 of 50</span><span class="h-ev">92% ready</span></div>
      <div class="h-q"><svg viewBox="0 0 40 36"><path d="M20 3 37 33H3z" fill="none" stroke="#e35b4f" stroke-width="3.2" stroke-linejoin="round"/><path d="M20 13v9M20 26v1" stroke="#f4f4f2" stroke-width="3" stroke-linecap="round"/></svg><p>What does this sign mean?</p></div>
      <ul class="h-opts"><li>A · No entry</li><li class="ok">B · Danger ahead<i>✓</i></li><li>C · Give way</li></ul></div>`,
  school: `<div class="hud">
      <div class="h-top"><span class="h-lbl">Report card · Term 1, 2019 E.C.</span><span class="h-ev">Grade 7</span></div>
      <ul class="h-marks">${[['Amharic', 92], ['English', 88], ['Maths', 95], ['Science', 90]].map(([n, m], k) => `<li style="--k:${k};--m:${m}%"><span>${n}</span><i></i><b>${m}</b></li>`).join('')}</ul>
      <p class="h-sent">Sent to parents ✓</p></div>`,
  doctor: `<div class="hud">
      <div class="h-top"><span class="h-lbl">Appointment</span><span class="h-ev">Confirmed</span></div>
      <p class="h-big sm2">Today · 4:30 <small>PM</small></p>
      <svg class="h-ecg" viewBox="0 0 300 50"><path d="M0 25h90l10-18 12 36 12-42 10 30 8-6h158"/></svg>
      <div class="h-foot"><span class="dot"></span><span>You're next in line</span></div></div>`,
};

const soon = [
  { name: 'Furii Ride', hud: 'ride', shot: 'ride.jpg', tint: '#1e3a5f', niche: 'Mobility', h: 'The quiet', h2: 'ride home.', copy: 'An electric ride-hailing app for Addis Ababa.' },
  { name: 'Furii Properties marketplace', hud: 'properties', shot: 'properties.jpg', tint: '#4a3420', niche: 'Real estate', h: 'Every home,', h2: 'visited.', copy: 'Buyers can\'t trust what they see online. Every home here is site-visited, its documents checked and its price confirmed in birr.' },
  { name: 'Lali Kids', hud: 'lali', shot: 'lali.jpg', tint: '#3d2a55', niche: 'Children, 3 to 9', h: 'Stories they\'ll', h2: 'ask for again.', copy: 'Narrated storybooks and animated lessons for Ethiopian kids aged 3 to 9, in English and Amharic: a better habit than endless scrolling.' },
  { name: 'Driving licence platform', hud: 'driving', shot: 'driving.jpg', tint: '#4a2424', niche: 'Education', h: 'Ready for', h2: 'test day.', copy: 'Training and test preparation for driving licence learners and the schools that teach them.' },
  { name: 'FURII School OS', hud: 'school', shot: 'school.jpg', tint: '#1f4034', niche: 'Education', h: 'Every mark,', h2: 'in one place.', copy: 'Marks, reports and parent updates live in notebooks and spreadsheets. School OS puts them in one place, on the Ethiopian calendar.' },
  { name: 'Doctor platform', hud: 'doctor', shot: 'doctor.jpg', tint: '#183f45', niche: 'Health', h: 'A doctor,', h2: 'closer to you.', copy: 'Connecting patients and doctors. More at launch.' },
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
      <div class="poster hud-${p.hud}" style="--tint:${p.tint}">
        ${p.shot ? `<img src="/assets/soon/${p.shot}" alt="" loading="lazy" />` : `<div class="poster-bg">${FMARK}</div>`}
        <div class="poster-top"><span class="poster-brand">${FMARK}FURII</span><span class="poster-tag">Coming soon · <b>በቅርብ ቀን</b></span></div>
        ${HUD[p.hud]}
        <div class="poster-copy"><span class="poster-niche">${esc(p.niche)}</span><p class="poster-h">${esc(p.h)} <em>${esc(p.h2)}</em></p></div>
      </div>
      <div class="product-body"><h3>${esc(p.name)}</h3><p>${esc(p.copy)}</p></div>
    </article>`,
    )
    .join('');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const meters = new Map();
  const runMeter = (el) => {
    const to = +el.dataset.meter, t0 = performance.now(), dur = 9000;
    const step = (t) => {
      if (!meters.get(el)) return;
      const k = ((t - t0) % (dur + 2500)) / dur;
      el.textContent = (to * Math.min(1, k)).toFixed(2);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    e.target.classList.toggle('anim', e.isIntersecting && !calm);
    e.target.querySelectorAll('[data-meter]').forEach((m) => {
      if (calm) { m.textContent = (+m.dataset.meter).toFixed(2); return; }
      const on = e.isIntersecting; const was = meters.get(m); meters.set(m, on); if (on && !was) runMeter(m);
    });
  }), { threshold: 0.25 }) : null;
  document.querySelectorAll('#soon-grid .soon').forEach((c) => io?.observe(c));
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
  { name: 'Intisar', role: 'Realtor · Addis Ababa', note: 'Our newest agent: brand, graphics and monthly content', url: 'https://www.tiktok.com/@intisar_realtor', feature: true, gallery: ['intisar-merkato-1', 'intisar-merkato-2', 'intisar-bethel', 'intisar-sebara'] },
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
      <div class="fan" style="--mid:${(c.gallery.length - 1) / 2}">${c.gallery.map((g, i) => `<img src="${C}${g}.jpg" alt="Graphic made for ${esc(c.name)}" loading="lazy" style="--i:${i}" />`).join('')}</div>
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
          <article class="group${g.viz ? ' has-viz' : ''}${g.clip ? ' has-clip' : ''}${g.deck ? ' has-deck' : ''}">
            ${g.viz ? `<div class="viz">${VIZ[g.viz]}</div>` : ''}${g.clip ? clipHTML(g.clip) : ''}${g.deck ? deckHTML(g.deck) : ''}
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
  enableDecks(calm);
};

// Production decks: full vertical cards that shuffle like a hand of playing cards.
// The front card lifts off, flies to the back, and the next one slides forward.
const enableDecks = (calm) => {
  document.querySelectorAll('.group.has-deck').forEach((g, gi) => {
    const cards = [...g.querySelectorAll('.dcard')];
    let order = cards.map((_, i) => i), timer = null;
    const place = () => {
      order.forEach((ci, slot) => { cards[ci].className = `dcard s${slot}`; });
      cards.forEach((c) => { const v = c.querySelector('video'); if (!v) return; if (c.classList.contains('s0') && timer) v.play().catch(() => {}); else v.pause(); });
    };
    const shuffle = () => {
      const front = cards[order[0]];
      front.classList.add('lift');
      setTimeout(() => { order = [...order.slice(1), order[0]]; place(); }, 520);
    };
    const start = () => { if (timer || calm) return; timer = setTimeout(function run() { shuffle(); timer = setTimeout(run, 3600); }, 1400 + gi * 500); place(); g.classList.add('live'); const v = cards[order[0]].querySelector('video'); v?.play().catch(() => {}); };
    const stop = () => { clearTimeout(timer); timer = null; g.classList.remove('live'); cards.forEach((c) => c.querySelector('video')?.pause()); };
    new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? start() : stop())), { threshold: 0.4 }).observe(g);
  });
};

// Meet the team: overlapping faces (Bezawit, the deputy, largest and in front) that fan out on hover.
// Add people here as their photos arrive; a missing photo shows a monogram.
const team = [
  { name: 'Bezawit', role: 'Co-founder & Deputy', lead: true },
  { name: 'Mikiyas Sahilu', role: 'Founder & CEO', img: '/assets/mikiyas.jpg' },
];
const face = (t, cls = '') => t.img
  ? `<img class="face${cls}" src="${t.img}" alt="${esc(t.name)}" loading="lazy" />`
  : `<span class="face mono${cls}" aria-label="${esc(t.name)}">${esc(t.name.split(' ').map((w) => w[0]).join('').slice(0, 2))}</span>`;
const renderTeam = () => {
  const btn = document.querySelector('#team-btn');
  if (!btn) return;
  const lead = team.find((t) => t.lead), rest = team.filter((t) => !t.lead);
  const order = [...rest.slice(0, Math.ceil(rest.length / 2)), lead, ...rest.slice(Math.ceil(rest.length / 2))];
  const mid = order.indexOf(lead);
  btn.innerHTML = `<span class="faces" style="--n:${order.length}">${order.map((t, i) => face(t, t.lead ? ' big' : '').replace('class="face', `style="--o:${i - mid};--p:${i}" class="face`)).join('')}</span>
    <span class="tb-text"><b>Meet the team</b><i>${esc(lead.name)}, our co-founder, and the people behind Furii</i></span><span class="tb-go">→</span>`;
  const dlg = document.createElement('dialog');
  dlg.className = 'team-dlg';
  dlg.innerHTML = `<div class="td"><button class="pv-close" aria-label="Close">×</button><p class="label">The team</p><h3>The people <em>behind Furii.</em></h3>
    <div class="td-grid">${[lead, ...rest].map((t) => `<figure class="td-card${t.lead ? ' lead' : ''}">${face(t)}<figcaption><b>${esc(t.name)}</b><span>${esc(t.role)}</span></figcaption></figure>`).join('')}</div></div>`;
  document.body.append(dlg);
  btn.addEventListener('click', () => dlg.showModal());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.querySelector('.pv-close').onclick = () => dlg.close();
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
renderTeam();
enableHeroFilm();
renderProducts();
renderClients();
renderSoon();
renderReel();
enableFilter();
enableNav();
enableLiveWork();
enableReveal();
