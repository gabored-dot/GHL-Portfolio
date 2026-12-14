/* =========================================================
   GABRIEL RODRIGUEZ — PORTFOLIO
   1. Project videos are plain <video> tags in index.html (files in videos/).
      A missing video shows the branded placeholder automatically.
   ========================================================= */
/* 2. Hookups — all optional, leave '' until ready (see README):
      LEADS_URL   – FREE: your Google Apps Script web app (apps-script/Code.gs). Saves each lead to a Google Sheet,
                    emails them an instant reply, alerts you, and sends a day-2 follow-up.
      GHL_WEBHOOK – a GoHighLevel Inbound Webhook URL, if you ever use GHL for this again
      BOOKING_URL – a booking page to embed: Google Calendar appointment schedule (free), Calendly (free) or a GHL calendar
      GA_ID       – Google Analytics 4 measurement ID, e.g. 'G-ABC123XYZ' (free)
      CLARITY_ID  – Microsoft Clarity project ID (free heatmaps + session recordings) */
const CONFIG = { LEADS_URL: '', GHL_WEBHOOK: '', BOOKING_URL: '', GA_ID: '', CLARITY_ID: '' };
/* 3. Client quotes. The testimonials section stays hidden until you add at least one. */
const TESTIMONIALS = [
  // { q: 'Gabriel rebuilt our follow-up and now every lead gets a reply in minutes.', n: 'Client name', r: 'Owner, Business name' }
];
const EMAILJS = { publicKey: 'DYt8cPRH3WNxMzAQW', service: 'service_6afy00u', template: 'template_2go9wkr' };

(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cl = (v, a, b) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => cl((p - a) / (b - a), 0, 1);
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/* ---------- content ---------- */
const LAYERS = [
  { tag:'Website', t:'Websites & landing pages', k:'web', h:218, d:'Pages that earn trust fast and make the next step obvious. Built in the GHL website builder and AI Studio, or hand-coded when a project needs it.', i:['GHL websites','Landing pages','AI Studio','HTML / CSS / JS'], seen:'VOLTERRA, Artic Aire, Concrete Cutting sites' },
  { tag:'Funnel', t:'Funnels & forms', k:'fun', h:206, d:'Lead capture funnels and forms that drop every enquiry straight into the CRM.', i:['Multi-step funnels','Forms','Webhooks','Lead capture'], seen:'Service Business Funnel, Valle del Sol website forms' },
  { tag:'Pipeline', t:'CRM pipelines', k:'pipe', h:196, d:'Pipelines shaped around how the business actually sells, with contacts, tags, tasks and the right user permissions.', i:['Pipelines & stages','Contacts & tags','Tasks','Permissions'], seen:'Valle del Sol opportunities, agency client onboarding' },
  { tag:'Workflows', t:'Workflows: SMS & email', k:'flow', h:186, d:'Multi-step automations that follow up instantly, wait for the right moment and branch on replies. Tested and troubleshot before launch.', i:['SMS & email sequences','WhatsApp','Timing branches','Reply branching'], seen:'Valle del Sol “Flow A” tour invite' },
  { tag:'Calendar', t:'Calendars & booking', k:'cal', h:177, d:'Calendars, appointment triggers and reminders, so booked calls actually happen.', i:['Calendars','Booking triggers','Reminders','Appointment workflows'], seen:'Automated Booking System (PearlCare)' },
  { tag:'AI & integrations', t:'AI & integrations', k:'ai', h:168, d:'AI agents and third-party connections that fill the gaps between tools.', i:['AI agent setup','Make scenarios','Custom values & API keys','Claude · ChatGPT · Gemini'], seen:'Valle del Sol OpenTable sync, agency AI agent setup' }
];
const UI = { web:'website', fun:'funnel', pipe:'pipeline', flow:'workflow', cal:'calendar', ai:'ai' }; // images in assets/layers/
const SOP = [
  { t:'Sub-account setup', w:'A clean workspace with the right phone setup and business details.', i:['Prepare the sub-account and confirm the number supports SMS, MMS and calls','Turn on call transcripts','Enter business name, address, website and time zone','Load the agency snapshot','Add the client as a user with only the access they need: calendars, contacts, conversations, opportunities'] },
  { t:'Lead workflow', w:'Every Facebook lead triggers the AI follow-up the moment it arrives.', i:['Open the new-lead trigger workflow','Point the Facebook lead form trigger at the client’s page and form','Check the workflow is published'] },
  { t:'Phone settings', w:'The number is routed, recorded and ready for volume.', i:['Configure messaging settings and daily limits','Assign the number to the right team member','Turn on call recording and set call-connect options'] },
  { t:'Pipeline permissions', w:'Clients can work the pipeline without breaking its structure.', i:['Restrict pipeline structure changes for client users','Log in as the client to verify the restriction'] },
  { t:'AI agent setup', w:'The AI agent is connected, deployed and booking into the right calendar.', i:['Connect the AI agent platform to the GHL sub-account','Copy the API key and client ID into GHL custom values','Deploy the agent template to the new account','Connect the booking action to the consultation calendar'] },
  { t:'Handoff', w:'Billing, notifications and sign-off, done before the kickoff call.', i:['Set billing and rebilling for phone and email','Set the client’s new-lead notification','Update the project board and confirm completion before the call'] }
];
const SVC = [
  { t:'GoHighLevel setup', d:'Full account builds, CRM configuration, custom fields, tags and workflow setup.', i:['Sub-accounts','Custom fields','Tags','Snapshots'], ic:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>' },
  { t:'Funnel design', d:'Landing pages and multi-step funnels that move visitors toward booking.', i:['Landing pages','Forms','Multi-step'], ic:'<path d="M3 4h18l-7 8v6l-4 2v-8z"/>' },
  { t:'Workflow automation', d:'Follow-ups, SMS and email sequences and reminders that run on their own.', i:['SMS','Email','WhatsApp','Reminders'], ic:'<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a4 4 0 014 4v5.5"/>' },
  { t:'Website builds', d:'GoHighLevel and hand-coded websites built for speed and conversion.', i:['GHL sites','AI Studio','Hand-coded'], ic:'<rect x="3" y="4" width="18" height="15" rx="2"/><path d="M3 9h18"/>' },
  { t:'CRM pipelines', d:'Sales pipelines structured around how the business actually closes deals.', i:['Stages','Opportunities','Permissions'], ic:'<path d="M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v5h-4z"/>' },
  { t:'AI & integrations', d:'AI agent setup, qualification and routing, plus Make integrations between your tools.', i:['AI agents','Make','APIs'], ic:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><rect x="7" y="7" width="10" height="10" rx="3"/>' }
];
const TL = [
  { d:'2026 – Present', t:'GoHighLevel Specialist / Virtual Assistant', o:'Freelance, part-time', g:1, p:'Websites, landing pages, funnels and forms for HVAC, fitness and coaching, dental and legal services. CRM pipelines and multi-step SMS and email workflows, tested and troubleshot.' },
  { d:'Team project', t:'Junior Web Developer', o:'Valle del Sol, Los Cabos', g:1, p:'Website, Make integration and GoHighLevel automation linking restaurant reservations to real estate tours.' },
  { d:'Agency SOP', t:'GHL client onboarding', o:'Roofing marketing agency', g:1, p:'New client sub-accounts taken from blank to a live AI lead-response system before kickoff.' },
  { d:'2026', t:'Outbound Caller / VA Contractor', o:'Brooks Pest Solutions', p:'US customer calls about service balances, objection handling, and payment links by text using Genesys.' },
  { d:'2026', t:'Intern Data Encoder', o:'Clear Source', p:'Encoded and reviewed FamilySearch data to detailed SOPs.' },
  { d:'2025 – Present', t:'Freelance Math Tutor', o:'Private & online', p:'One-on-one tutoring from elementary to college level.' },
  { d:'2022 – 2024', t:'Missionary · District Leader', o:'The Church of Jesus Christ of Latter-day Saints', p:'Nine months as District Leader; trained two missionaries.' }
];
const SHOTS = [
  ['assets/vds-1.jpg','Website form workflows','Newsletter, webhook and events-team hand-offs, each its own workflow'],
  ['assets/vds-2.jpg','Make scenario','OpenTable reservations to GoHighLevel, location ID blurred'],
  ['assets/vds-3.jpg','Flow A, zoomed','Timing branches, WhatsApp replies, tagging and email fallback'],
  ['assets/vds-4.jpg','Flow A, full view','Every path and fallback the automation covers'],
  ['assets/vds-5.jpg','Campaign workflows','All published, with enrolment counts']
];

/* ---------- video slots ----------
   Every .scr holds a <video src="videos/..."> written in index.html. A branded placeholder sits underneath
   and stays visible until the video has a frame to show, so a missing or failed file never looks blank. */
const placeholder = (label, url) => `<div class="ph"><img src="assets/logo.png" alt=""><b>${esc(label)}</b>${url ? `<a class="phl" href="${esc(url)}" target="_blank" rel="noopener">View live site ↗</a>` : '<small>Walkthrough available on request</small>'}</div>`;
/* load + play only near the screen, pause when it leaves (works on any <video> in the page) */
const vio = new IntersectionObserver(es => es.forEach(e => {
  const v = e.target;
  if (e.isIntersecting) { if (RM) { if (v.preload === 'none') { v.preload = 'metadata'; v.load(); } } else if (!v.closest('.hc')) v.play().catch(() => {}); }
  else if (!v.paused) v.pause();
}), { rootMargin: '200px 0px' });
$$('.scr').forEach(s => {
  s.insertAdjacentHTML('afterbegin', placeholder(s.dataset.label || 'Project preview', s.dataset.url));
  const v = $('video', s); if (!v) return;
  const fail = () => { s.classList.remove('ready'); s.classList.add('failed'); vio.unobserve(v); };
  v.addEventListener('loadeddata', () => { if (!s.classList.contains('failed')) s.classList.add('ready'); });
  v.addEventListener('error', fail, true);              // capture also catches errors from <source> children
  if (!v.getAttribute('src') && !$('source', v)) fail();
  s.insertAdjacentHTML('beforeend', '<span class="full">Watch full screen ⤢</span>');
});
$$('video').forEach(v => { if (!v.closest('.scr.failed')) vio.observe(v); });

/* ---------- intro video (Loom) ----------
   Reads the share link from data-loom on #intro and embeds it muted + autoplaying when it scrolls into view. */
(() => {
  const box = $('#intro'); if (!box) return;
  const m = (box.dataset.loom || '').match(/[0-9a-f]{32}/i); if (!m) return;
  const iio = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; iio.disconnect();
    const f = document.createElement('iframe');
    f.src = `https://www.loom.com/embed/${m[0]}?autoplay=1&muted=1&hideEmbedTopBar=true&hide_owner=true&hide_share=true&hide_title=true`;
    f.title = 'Intro video: meet Gabriel'; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
    f.addEventListener('load', () => box.classList.add('ready'));
    box.appendChild(f); }, { rootMargin: '150px 0px' });
  iio.observe(box);
})();

/* ---------- render ---------- */
$('#iso').innerHTML = LAYERS.map((l, i) => `<div class="slab" style="--h:${l.h}"><img class="u-img" src="assets/layers/${UI[l.k]}.webp" alt="" decoding="async"><span class="anc"></span></div>`).join('');
$('#tags').innerHTML = LAYERS.map((l, i) => `<div class="tag"><b>0${i + 1}</b>${l.tag}</div>`).join('');
$('#shots').innerHTML = SHOTS.map(s => `<figure class="shot" data-img="${s[0]}" data-cap="${esc(s[1] + ' · ' + s[2])}"><img src="${s[0]}" alt="${esc(s[1])}" loading="lazy"><figcaption><b>${esc(s[1])}</b> · ${esc(s[2])}</figcaption></figure>`).join('');
const WORK = $$('#helix .hc').map(c => ({ k: c.dataset.k || '', d: c.dataset.d || '', t: $('.cap', c).textContent, url: $('.scr', c).dataset.url || '',
  links: (c.dataset.links || '').split(';').map(x => x.split('|')).filter(x => x.length === 2 && x[1].trim()) }));
$('#spTot').textContent = String(WORK.length).padStart(2, '0');
const TOOLS = ['GoHighLevel','Make','Supabase','Cloudflare Workers','Google Apps Script','GitHub','WhatsApp','OpenTable API','Canva','Claude','ChatGPT','Gemini'];
$('#tools').innerHTML = [...TOOLS, ...TOOLS].map(t => `<span>${esc(t)}</span>`).join('');
const PKG = [
  { t:'GHL Launch', f:'For businesses new to GoHighLevel, or starting fresh.', i:['Sub-account setup','Website or landing page','Lead form straight into your CRM','Pipeline with clear stages','Instant SMS / email reply to new leads','Booking calendar with reminders'], c:'Talk about GHL Launch' },
  { t:'Lead Response System', tag:'Best for busy owners', f:'For businesses getting leads but losing them to slow follow-up.', i:['Everything in GHL Launch','Multi-step follow-up: SMS, email, WhatsApp','Reply branching and tagging','AI agent or Make integration where it helps','Team alerts the moment a lead replies','Every path tested before launch'], c:'Talk about Lead Response' },
  { t:'Monthly Support', f:'For businesses already on GoHighLevel.', i:['Workflow fixes and troubleshooting','New funnels, pages and campaigns','Pipeline and automation updates','A monthly look at what’s working','Replies within 24 hours, Mon–Sat'], c:'Talk about Monthly Support' }
];
$('#pk').innerHTML = PKG.map((k, n) => `<article class="pkc${k.tag ? ' hot' : ''} rv">${k.tag ? `<span class="pt">${esc(k.tag)}</span>` : ''}<h3>${esc(k.t)}</h3><p>${esc(k.f)}</p><ul>${k.i.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="pq">Fixed quote after a free call</div><a class="btn${k.tag ? '' : ' ghost'} full" href="#contact" data-pkg="${esc(k.t)}">${esc(k.c)}</a></article>`).join('')
  + `<p class="pk-more">Need something GoHighLevel can't do, like an ordering system or RSVP site? <a href="#contact" data-pkg="Custom build">Ask about a custom build →</a></p>`;
const LEAK = ['New enquiries get a reply within 5 minutes, even after hours','Leads from every source (website, Facebook, calls) land in one CRM','You can see every lead’s stage in a pipeline','Leads who don’t reply get automatic follow-ups for at least a week','Customers can book a call or appointment online','Booked appointments get automatic reminders','Missed calls get an automatic text back','Your team is alerted the moment a lead replies','Past customers get review requests automatically','You know which source each lead came from'];
$('#lkl').innerHTML = LEAK.map((x, i) => `<li><label><input type="checkbox" data-i="${i}"><span>${esc(x)}</span></label></li>`).join('');
const FAQ = [
  ['Do you work in my time zone?','I’m based in the Philippines and reply within 24 hours, Monday to Saturday. Calls can be scheduled at a time that suits you, and you can message me on WhatsApp.'],
  ['How do you get into my GoHighLevel account?','You add me as a user on your sub-account with only the permissions the work needs. You never share your password, and you can remove my access at any time.'],
  ['Can you work inside my existing account?','Yes. I can fix and extend what you already have, or set up a clean new sub-account if that’s simpler.'],
  ['What do you need from me to start?','Access to GoHighLevel, your logo and brand colours, how you handle leads today, and any copy or photos you already have. I send a short checklist after our call.'],
  ['How is pricing worked out?','After the free call I send a fixed quote based on the scope. You approve it before any work starts, so there are no surprises.'],
  ['What happens if something breaks after launch?','I test every path before go-live. After launch I can fix issues and keep improving the system through Monthly Support.'],
  ['I’m not on GoHighLevel. Can you still help?','Yes, with websites and custom apps like ordering or RSVP systems. If GoHighLevel would help your business, I’ll explain why on the call.']
];
$('#qa').innerHTML = FAQ.map(q => `<details><summary>${esc(q[0])}<i></i></summary><p>${esc(q[1])}</p></details>`).join('');
if (TESTIMONIALS.length) { $('#testimonials').hidden = false; $('#tm').innerHTML = TESTIMONIALS.map(t => `<figure class="tmc rv"><blockquote>“${esc(t.q)}”</blockquote><figcaption><b>${esc(t.n)}</b>${esc(t.r)}</figcaption></figure>`).join(''); }
if (CONFIG.BOOKING_URL) $('#book').innerHTML = `<div class="bk"><b>Prefer to pick a time?</b><iframe src="${esc(CONFIG.BOOKING_URL)}" title="Book a free call" loading="lazy"></iframe></div>`;
if (CONFIG.LEADS_URL || CONFIG.GHL_WEBHOOK) $('#liveNote').hidden = false;
$('#tl').innerHTML = TL.map(t => `<div class="${t.g ? 'ghl' : ''}"><small>${esc(t.d)}</small><b>${esc(t.t)}</b><span>${esc(t.o)}</span>${t.g ? `<p>${esc(t.p)}</p>` : ''}</div>`).join('');

/* ---------- narration ---------- */
$$('.narr').forEach(n => {
  n.innerHTML = n.dataset.n.split('|').map(line => line.replace(/\*(.+?)\*|([^*]+)/g, (m, em, plain) => {
    const words = (em || plain).trim().split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(' ');
    return em ? ` <em>${words}</em>` : words;
  })).join('<br>');
});

/* ---------- typing ---------- */
const TW = ['Specialist','Workflow Builder','CRM Systems','Funnel Builder','Website Builder'];
let wi = 0, ci = TW[0].length, del = true;
const type = () => { const w = TW[wi]; ci += del ? -1 : 1; $('#type').textContent = w.slice(0, ci);
  if (!del && ci === w.length) { del = true; return setTimeout(type, 1600); }
  if (del && ci === 0) { del = false; wi = (wi + 1) % TW.length; }
  setTimeout(type, del ? 40 : 75); };
if (!RM) setTimeout(type, 2200);

/* ---------- SOP ---------- */
let sopI = 0;
$('#sopNav').innerHTML = SOP.map((s, i) => `<button type="button" aria-controls="sopPanel"><i>${i + 1}</i><span>${esc(s.t)}</span></button>`).join('');
const sopBtns = $$('#sopNav button');
const showSop = i => { sopI = i; const s = SOP[i];
  sopBtns.forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('done', j < i); b.setAttribute('aria-pressed', j === i); });
  $('#sopBar').style.width = ((i + 1) / SOP.length * 100) + '%';
  $('#sopPanel').innerHTML = `<span class="lbl">Stage ${i + 1} of ${SOP.length}</span><h3>${esc(s.t)}</h3><p class="why">${esc(s.w)}</p><ul class="chk">${s.i.map((x, k) => `<li style="animation-delay:${k * .07}s">${esc(x)}</li>`).join('')}</ul>`; };
sopBtns.forEach((b, i) => b.addEventListener('click', () => showSop(i)));
showSop(0);

/* ---------- lightbox ---------- */
const lb = $('#lb'), lbIn = $('#lbIn');
const openLB = html => { lbIn.innerHTML = html; lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); $('#lbX').focus(); };
let lbPaused = null;
const closeLB = () => { if (lbPaused && !RM) lbPaused.play().catch(() => {}); lbPaused = null; lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true'); setTimeout(() => lbIn.innerHTML = '', 300); };
document.addEventListener('click', e => {
  const shot = e.target.closest('.shot');
  if (shot) return openLB(`<img src="${shot.dataset.img}" alt=""><p>${shot.dataset.cap}</p>`);
  const scr = e.target.closest('.scr');
  if (e.target.closest('.phl')) return;
  const sv = scr && scr.classList.contains('ready') && $('video', scr);
  if (sv) { sv.pause(); lbPaused = sv; return openLB(`<video src="${esc(sv.currentSrc || sv.getAttribute('src'))}" controls autoplay playsinline></video><p>${esc(scr.dataset.label || '')}</p>`); }
});
$('#lbX').addEventListener('click', closeLB);
lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('on')) closeLB(); });

/* ---------- analytics (free: GA4 + Microsoft Clarity) ---------- */
function track(name, params) { try { if (window.gtag) gtag('event', name, params || {}); if (window.clarity) clarity('event', name); } catch (e) {} }
if (CONFIG.GA_ID) {
  const g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.GA_ID); document.head.appendChild(g);
  window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', CONFIG.GA_ID);
}
if (CONFIG.CLARITY_ID) {
  window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
  const c = document.createElement('script'); c.async = true; c.src = 'https://www.clarity.ms/tag/' + encodeURIComponent(CONFIG.CLARITY_ID); document.head.appendChild(c);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a,button'); if (!a) return;
  const href = a.getAttribute('href') || '';
  if (href.includes('wa.me')) track('whatsapp_click', { place: a.className || 'link' });
  else if (a.dataset.pkg) track('package_click', { package: a.dataset.pkg });
  else if (a.id === 'leakCta') track('leak_check_cta', { score: $$('#lkl input:checked').length });
  else if (href === '#contact') track('book_call_click', { label: a.textContent.trim() });
  else if (/^https?:/.test(href)) track('outbound_click', { url: href });
});
const seen = new Set(), sio = new IntersectionObserver(es => es.forEach(e => { const id = e.target.id; if (e.isIntersecting && !seen.has(id)) { seen.add(id); track('section_view', { section: id }); } }), { threshold: .4 });
['volterra','valle','onboarding','systems','work','videos','services','leak','about','faq','contact'].forEach(id => { const el = document.getElementById(id); if (el) sio.observe(el); });

/* ---------- contact form ---------- */
$$('#need button').forEach(b => b.addEventListener('click', () => { b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on')); }));
try { window.emailjs && emailjs.init({ publicKey: EMAILJS.publicKey }); } catch (e) {}
$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, msg = $('#fmsg'), btn = $('#send');
  if (!f.checkValidity()) { msg.style.color = '#f0b36a'; msg.textContent = 'Please add your name, a valid email and a short message.'; f.reportValidity(); return; }
  const data = Object.fromEntries(new FormData(f));
  if (data.website) { msg.style.color = 'var(--teal)'; msg.textContent = 'Thanks! Your message is in.'; f.reset(); return; } // spam trap
  delete data.website; data.source = 'Portfolio website';
  data.needs = $$('#need button.on').map(b => b.textContent).join(', ') || 'Not specified';
  btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = '';
  try {
    let ok = false;
    if (CONFIG.LEADS_URL) { await fetch(CONFIG.LEADS_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) }); ok = true; }
    if (CONFIG.GHL_WEBHOOK) { await fetch(CONFIG.GHL_WEBHOOK, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(data) }); ok = true; }
    if (!CONFIG.LEADS_URL && window.emailjs) { try { await emailjs.send(EMAILJS.service, EMAILJS.template, data); ok = true; } catch (x) { if (!ok) throw x; } }
    if (!ok) throw new Error('offline');
    track('generate_lead', { needs: data.needs });
    msg.style.color = 'var(--teal)'; msg.textContent = CONFIG.LEADS_URL || CONFIG.GHL_WEBHOOK ? 'Thanks! Check your inbox, your automatic reply is on its way. I’ll follow up personally within 24 hours, Mon–Sat.' : 'Thanks! Your message is in. I’ll reply within 24 hours, Mon–Sat.'; f.reset(); $$('#need button').forEach(b => b.classList.remove('on'));
  } catch (err) {
    msg.style.color = '#f0b36a'; msg.textContent = 'That didn’t send. Please email gabriel.rodrigueztoto@gmail.com directly.';
  }
  btn.disabled = false; btn.textContent = 'Send message';
});

/* ---------- package buttons prefill the form ---------- */
const msgBox = $('#form textarea[name=message]');
document.addEventListener('click', e => { const b = e.target.closest('[data-pkg]'); if (!b) return;
  msgBox.value = `Hi Gabriel, I'm interested in ${b.dataset.pkg}. My business is `; setTimeout(() => msgBox.focus({ preventScroll: true }), 700); });

/* ---------- lead leak check ---------- */
const ringFg = $('#ringFg'), CIRC = 2 * Math.PI * 52; ringFg.style.strokeDasharray = CIRC; ringFg.style.strokeDashoffset = CIRC;
const leakUpdate = () => { const boxes = $$('#lkl input'), n = boxes.filter(b => b.checked).length;
  $('#scoreN').textContent = n; ringFg.style.strokeDashoffset = CIRC * (1 - n / LEAK.length);
  const [t, p] = n === 0 ? ['Start ticking', 'Your score updates as you go.'] : n <= 4 ? ['Big leaks', 'Most of your leads are likely going cold before anyone replies.'] : n <= 7 ? ['Some leaks', 'You have the basics. A few automations would stop the rest of the drop-off.'] : n <= 9 ? ['Almost airtight', 'One or two gaps left. These are usually quick fixes.'] : ['Airtight', 'Nice work. I can help you scale it to more channels.'];
  $('#scoreT').textContent = `${n}/10 · ${t}`; $('#scoreP').textContent = p; };
$('#lkl').addEventListener('change', leakUpdate);
$('#leakCta').addEventListener('click', () => { const miss = $$('#lkl input').filter(b => !b.checked).map(b => '- ' + LEAK[b.dataset.i]);
  msgBox.value = `Hi Gabriel, I scored ${$$('#lkl input:checked').length}/10 on your lead leak check.` + (miss.length ? `\nGaps I want to fix:\n${miss.join('\n')}` : ''); });

/* ---------- copy link to a case study ---------- */
$$('.cs-head').forEach(h => { const id = h.closest('section').id, b = document.createElement('button'); b.type = 'button'; b.className = 'share'; b.textContent = 'Copy link to this case study';
  b.addEventListener('click', async () => { const url = location.href.split('#')[0] + '#' + id; try { await navigator.clipboard.writeText(url); b.textContent = 'Link copied ✓'; } catch (e) { b.textContent = url; } setTimeout(() => b.textContent = 'Copy link to this case study', 2500); });
  h.appendChild(b); });

/* ---------- reveal ---------- */
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .15 });
$$('.rv,.rig,.pipe').forEach(el => rio.observe(el));

/* ---------- pinned 3D scene ---------- */
const scene = $('#top'), slabs = $$('.slab'), tags = $$('.tag'), N = LAYERS.length;
const info = $('#info'), hero = $('#hero'), outro = $('#outro'), cue = $('#cue'), wrap = $('#isoWrap'), iso = $('#iso'), lines = $('#lines');
let lastA = -2, mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
const setInfo = a => { if (a === lastA) return; lastA = a;
  slabs.forEach((s, i) => s.classList.toggle('on', i === a));
  if (a < 0) { info.classList.remove('on'); return; }
  const l = LAYERS[a];
  info.innerHTML = `<div class="n">Layer 0${a + 1} of 0${N}</div><h2>${esc(l.t)}</h2><p>${esc(l.d)}</p><ul>${l.i.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="seen">Seen in: <b>${esc(l.seen)}</b></div><div class="dots">${LAYERS.map((_, j) => `<i class="${j === a ? 'on' : ''}"></i>`).join('')}</div>`;
  info.classList.add('on'); };
const sm = { ex: 0, x: 68, y: 56 };
const navLinks = $$('#navl a'), secs = navLinks.map(a => $(a.getAttribute('href')));
const narrs = $$('.narr');
const spiral = $('#work'), hcs = $$('.hc'), hcv = hcs.map(c => $('video', c)); let spCur = -1, spLive = false;
const prog = $('#prog'), nav = $('#nav'), waf = $('#waf'), skip = $('#skip'), spInfo = $('#spInfo'), spNum = $('#spNum');

/* Performance: element positions are measured once (and again only on resize / layout change),
   so scrolling never forces the browser to recalculate layout mid-frame. */
const L = { scene: [0, 0], spiral: [0, 0], narr: [], secs: [], max: 1, tagW: [] };
const absTop = el => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };
const measure = () => {
  L.scene = [absTop(scene), scene.offsetHeight]; L.spiral = [absTop(spiral), spiral.offsetHeight];
  L.narr = narrs.map(n => [absTop(n), n.offsetHeight]); L.secs = secs.map(s => s ? absTop(s) : 1e9);
  L.max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  L.tagW = tags.map(t => t.offsetWidth); dirty = true;
};
let dirty = true, lastY = -1, lastMx = 9, lastMy = 9;
addEventListener('resize', measure);
new ResizeObserver(measure).observe(document.body);
if (document.fonts) document.fonts.ready.then(measure);

/* callout lines: built once, then only their attributes change */
const NS = 'http://www.w3.org/2000/svg';
const dots = slabs.map(() => lines.appendChild(document.createElementNS(NS, 'circle')));
const paths = slabs.map(() => lines.appendChild(document.createElementNS(NS, 'path')));
dots.forEach(c => c.setAttribute('r', 4)); paths.forEach(pa => pa.setAttribute('fill', 'none'));
const ancs = slabs.map(s => $('.anc', s));
let calloutsOn = true;
const setCallouts = on => { if (on === calloutsOn) return; calloutsOn = on; lines.style.display = on ? '' : 'none'; tags.forEach(t => t.style.opacity = on ? '' : 0); };
let pts = [];

const frame = () => {
  requestAnimationFrame(frame);
  const W = innerWidth, H = innerHeight, mob = W < 820, y = scrollY;
  const [sTop, sH] = L.scene, p = cl((y - sTop) / (sH - H), 0, 1), live = y + H > sTop && y < sTop + sH;
  const ex = live ? ease(seg(p, .08, .24)) - ease(seg(p, .9, .985)) : sm.ex;
  const tx = mob ? 50 : (ex > .05 && p < .9 ? 54 : 68), ty = mob ? 30 : (56 - ex * 4);
  // nothing scrolled, no mouse movement and the 3D stack has settled: skip all work this frame
  const moving = y !== lastY || mx !== lastMx || my !== lastMy;
  if (!moving && !dirty && (!live || (Math.abs(ex - sm.ex) < .0005 && Math.abs(tx - sm.x) < .02 && Math.abs(ty - sm.y) < .02))) return;
  lastY = y; lastMx = mx; lastMy = my; dirty = false;

  if (live) {
    // read anchor positions first (from the last frame's layout), then write
    const show = !mob && sm.ex > .6 && p < .9;
    if (show) pts = ancs.map((an, i) => { const b = an.getBoundingClientRect(); return [i, b.left + 5, b.top + 5]; }).sort((u, v) => u[2] - v[2]);
    const a = p > .26 && p < .88 ? Math.min(N - 1, Math.floor(seg(p, .26, .88) * N)) : -1;
    sm.ex += (ex - sm.ex) * .1; sm.x += (tx - sm.x) * .08; sm.y += (ty - sm.y) * .08;
    wrap.style.transform = `translate3d(${(sm.x - 50) / 100 * W}px,${(sm.y - 50) / 100 * H}px,0)`;
    const sc = mob ? .62 : Math.min(1.05, (H - 100) / 700);
    iso.style.transform = `scale(${sc}) rotateX(${56 - my * 6}deg) rotateZ(${-40 + mx * 8 + sm.ex * 6}deg)`;
    const gap = 14 + sm.ex * (mob ? 60 : 74);
    slabs.forEach((s, i) => { const z = ((N - 1) / 2 - i) * gap; const o = i === a ? 70 : 0; s.style.transform = `translate3d(${o}px,${-o}px,${z}px)`; });
    hero.style.opacity = 1 - seg(p, .03, .12); hero.style.pointerEvents = p < .08 ? 'auto' : 'none';
    cue.style.opacity = 1 - seg(p, .01, .06);
    outro.style.opacity = seg(p, .93, .99);
    skip.style.opacity = 1 - seg(p, .02, .1); skip.style.pointerEvents = p < .08 ? 'auto' : 'none';
    setInfo(a);
    setCallouts(show);
    if (show) {
      const colX = W - Math.max(W * .05, 18); let prev = -1e9;
      pts.forEach(([i, x, y2]) => { const t = tags[i], ty2 = Math.max(y2, prev + 44); prev = ty2; const tl = colX - (L.tagW[i] || 120), on = a === i;
        t.style.transform = `translate3d(${tl}px,${ty2}px,0) translateY(-50%)`; t.style.opacity = a < 0 || on ? 1 : .55; t.classList.toggle('on', on);
        dots[i].setAttribute('cx', x); dots[i].setAttribute('cy', y2); dots[i].setAttribute('fill', on ? '#2cc3ae' : '#fff');
        paths[i].setAttribute('d', `M${x} ${y2} L${tl - 28} ${ty2} L${tl - 6} ${ty2}`); paths[i].setAttribute('stroke', on ? '#2cc3ae' : '#ffffff55'); paths[i].setAttribute('stroke-width', on ? 1.6 : 1); });
    }
  }
  // spiral gallery (only the front card's video plays)
  const [spT, spH] = L.spiral, inSp = y + H > spT && y < spT + spH;
  if (inSp) {
    const sp = cl((y - spT) / (spH - H), 0, 1), pos = sp * (WORK.length - 1), R = mob ? 220 : 380, cur = Math.round(pos);
    hcs.forEach((c, i) => { const d = i - pos, ad = Math.abs(d);
      c.style.transform = `translate(-50%,-50%) translateY(${d * (mob ? 70 : 120)}px) translateZ(${-R}px) rotateY(${d * 36}deg) translateZ(${R}px)`;
      c.style.opacity = ad > 3.2 ? 0 : cl(1 - ad * .3, .08, 1); c.style.zIndex = 100 - Math.round(ad * 10); c.classList.toggle('on', i === cur); });
    if (cur !== spCur || !spLive) { spCur = cur; spLive = true; const w = WORK[cur];
      hcv.forEach((v, i) => { if (!v || v.closest('.failed')) return; if (i === cur && !RM) v.play().catch(() => {}); else if (!v.paused) v.pause(); });
      spInfo.innerHTML = `<span class="k">${esc(w.k)}</span><h3>${esc(w.t)}</h3><p>${esc(w.d)}</p>${w.links.length ? `<div class="cities">${w.links.map(([n, u]) => `<a href="${esc(u.trim())}" target="_blank" rel="noopener">${esc(n.trim())} ↗</a>`).join('')}</div>` : w.url ? `<a class="btn sm" href="${esc(w.url)}" target="_blank" rel="noopener">View live ↗</a>` : '<span class="lbl" style="color:var(--mut)">Screenshots on request</span>'}`;
      spNum.textContent = String(cur + 1).padStart(2, '0'); }
  } else if (spLive) { spLive = false; hcv.forEach(v => v && !v.paused && v.pause()); }
  // narration words (classes change only when the count changes)
  narrs.forEach((n, k) => { const [nt, nh] = L.narr[k] || [0, 0], top = nt - y; if (top + nh < -50 || top > H + 50) return;
    const ws = n._w || (n._w = $$('.w', n)), q = cl((H * .82 - top) / (nh * .9), 0, 1), c = Math.ceil(q * ws.length - .01);
    if (c !== n._c) { n._c = c; ws.forEach((w, i) => w.classList.toggle('on', i < c)); } });
  // progress + nav
  prog.style.transform = `scaleX(${y / L.max})`;
  nav.classList.toggle('solid', y > 40 && !live || p >= 1);
  waf.classList.toggle('on', y > H * .9);
  let cur = -1; L.secs.forEach((t, i) => { if (t - y < H * .45) cur = i; });
  navLinks.forEach((l, i) => l.classList.toggle('on', i === cur));
};
wrap.style.left = '50%'; wrap.style.top = '50%';
measure();
requestAnimationFrame(frame);

/* ---------- heading reveals + magnetic buttons ---------- */
const hio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target._h.classList.add('in'); hio.unobserve(e.target); } }), { threshold: .1 });
$$('.sec-head h2,.cs-head h2,.about h2,.big,.sp-copy h2').forEach(h => { h.classList.add('rh'); const pa = h.parentElement; pa._h = h; hio.observe(pa); });
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
if (FINE && !RM) $$('.btn').forEach(b => {
  b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
  b.addEventListener('pointerleave', () => b.style.transform = '');
});

/* ---------- custom cursor ---------- */
if (FINE) {
  document.body.classList.add('cursor-on');
  const c = $('#cur'), d = $('#curD'), lbl = $('#curL'); let cx = innerWidth / 2, cy = innerHeight / 2, rx = cx, ry = cy;
  addEventListener('pointermove', e => { cx = e.clientX; cy = e.clientY; d.style.transform = `translate(${cx - 3}px,${cy - 3}px)`; }, { passive: true });
  const loopC = () => { rx += (cx - rx) * .18; ry += (cy - ry) * .18; c.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loopC); };
  d.style.cssText += ';transform:none'; c.style.left = c.style.top = d.style.left = d.style.top = '0'; loopC();
  document.addEventListener('pointerover', e => {
    const s = e.target.closest('.scr,.shot'), l = e.target.closest('a,button,.btn,input,textarea');
    c.classList.remove('big', 'link');
    if (s) { c.classList.add('big'); lbl.textContent = s.classList.contains('shot') ? 'View' : (s.classList.contains('ready') ? 'Play' : 'Soon'); }
    else if (l) c.classList.add('link');
  });
}

/* ---------- liquid ripple on screens ---------- */
const liqD = $('#liqD'), liqT = $('#liqT'); let liqRaf = 0;
document.addEventListener('pointerover', e => {
  const s = e.target.closest('.scr'); if (!s || RM || s.classList.contains('wob')) return;
  $$('.scr.wob').forEach(x => x.classList.remove('wob')); s.classList.add('wob');
  cancelAnimationFrame(liqRaf); const t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / 1100); liqD.setAttribute('scale', (1 - k) * (1 - k) * 46);
    liqT.setAttribute('baseFrequency', `${.008 + k * .006} ${.018 - k * .006}`);
    if (k < 1) liqRaf = requestAnimationFrame(step); else s.classList.remove('wob'); };
  liqRaf = requestAnimationFrame(step);
});

/* ---------- preloader ---------- */
let pp = 0; const pt = setInterval(() => { pp = Math.min(92, pp + 9); $('#preBar').style.width = pp + '%'; }, 70);
const done = () => { clearInterval(pt); $('#preBar').style.width = '100%'; setTimeout(() => $('#pre').classList.add('done'), 250); };
if (document.readyState === 'complete') done(); else addEventListener('load', done);
setTimeout(done, 3500);
})();
