// ================================================================
// PHASE → CSS class & color mapping
// ================================================================
const BG_TO_PC = {
  'bg-pre':  'ph1-card', 'bg-post': 'ph2-card',
  'bg-sms':  'ph3-card', 'bg-trim': 'ph4-card',
  'bg-prod': 'ph4-card', 'bg-ship': 'ph4-card',
  'bg-comp': 'ph5-card',
};
const BG_TO_COLOR = {
  'bg-pre':  '#1C4D10', 'bg-post': '#0D3070',
  'bg-sms':  '#7A3D00', 'bg-trim': '#064A4A',
  'bg-prod': '#064A4A', 'bg-ship': '#4A1A70',
  'bg-comp': '#5A1A2E',
};

// ================================================================
// STATE
// ================================================================
let curPhase     = null;
let feesSheet    = 'FABRIC';
let feesCat      = null;
let feesQuery    = '';
let htmActiveCat = 'All';
let htmQuery     = '';
let tncActiveCat = 'All';
let tncQuery     = '';
let globalQuery  = '';

const HTM_CATS = [
  'All','Hood','Collar & Neckline','Neck & Shoulder',
  'Shoulder & Chest','Body & Length','Sleeve & Armhole',
  'Hem & Bottom','Waist, Hip & Leg','Closure & Strap',
  'Headwear','Accessories','Masks & Other',
];

const SEARCH_SHORTCUTS = [
  'Lab Dip','Chargeback','SMS','BOM','FGT','RSL',
  'Color','Wash','KPI','C-TPAT','FOB','Trim',
  'Colorfastness','Payment','Warranty',
];

// ================================================================
// HEADER HELPER
// ================================================================
function setHeader({
  back      = false,
  wordmark  = true,
  sep       = true,
  title     = 'ORDER PROCESS FLOW',
  htmBtn    = true,
  feesBtn   = true,
  tncBtn    = true,
  searchBtn = true,
} = {}) {
  document.getElementById('backBtn').style.display    = back      ? 'flex' : 'none';
  document.getElementById('hWordmark').style.display  = wordmark  ? ''     : 'none';
  document.getElementById('hSep').style.display       = sep       ? ''     : 'none';
  document.getElementById('hTitle').textContent       = title;
  document.getElementById('htmBtn').style.display     = htmBtn    ? ''     : 'none';
  document.getElementById('feesBtn').style.display    = feesBtn   ? ''     : 'none';
  document.getElementById('tncBtn').style.display     = tncBtn    ? ''     : 'none';
  document.getElementById('searchBtn').style.display  = searchBtn ? ''     : 'none';
}

// ================================================================
// NAVIGATION
// ================================================================
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goHome() {
  curPhase     = null;
  feesQuery    = '';
  feesCat      = null;
  htmQuery     = '';
  htmActiveCat = 'All';
  tncQuery     = '';
  tncActiveCat = 'All';
  globalQuery  = '';

  ['htmSearch','feesSearch','tncSearch','globalSearchInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  showScreen('sHome');
  setHeader();
  closeModal();
}

function openPhase(pid) {
  curPhase = phases.find(p => p.id === pid);
  renderPhase(curPhase);
  showScreen('sPhase');
  setHeader({
    back: true, wordmark: false, sep: false,
    title: curPhase.title.toUpperCase(),
    htmBtn: false, feesBtn: false, tncBtn: false, searchBtn: false,
  });
  window.scrollTo(0, 0);
}

function openStep(pid, sid) {
  const phase = phases.find(p => p.id === pid);
  const step  = phase.steps.find(s => s && s.id === sid);
  renderModal(phase, step);
  document.getElementById('overlay').classList.add('on');
  document.getElementById('modal').classList.add('on');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('overlay').classList.remove('on');
  document.getElementById('modal').classList.remove('on');
  document.body.style.overflow = '';
}

function openHtm() {
  showScreen('sHtm');
  setHeader({
    back: true, wordmark: false, sep: false,
    title: 'HTM MANUAL', htmBtn: false, feesBtn: false, tncBtn: false, searchBtn: false,
  });
  window.scrollTo(0, 0);
  renderHtmCats();
  htmFilter();
}

function openFees() {
  feesSheet = 'FABRIC';
  feesCat   = null;
  feesQuery = '';
  showScreen('sFees');
  setHeader({
    back: true, wordmark: false, sep: false,
    title: 'TESTING FEES', htmBtn: false, feesBtn: false, tncBtn: false, searchBtn: false,
  });
  window.scrollTo(0, 0);
  feesSetSheet('FABRIC');
}

function openTnc() {
  tncActiveCat = 'All';
  tncQuery     = '';
  const si = document.getElementById('tncSearch');
  if (si) si.value = '';
  showScreen('sTnc');
  setHeader({
    back: true, wordmark: false, sep: false,
    title: 'T&C — STANDARD TERMS', htmBtn: false, feesBtn: false, tncBtn: false, searchBtn: false,
  });
  window.scrollTo(0, 0);
  renderTncCats();
  tncFilter();
}

function openSearch() {
  globalQuery = '';
  showScreen('sSearch');
  setHeader({
    back: true, wordmark: false, sep: false,
    title: 'SEARCH', htmBtn: false, feesBtn: false, tncBtn: false, searchBtn: false,
  });
  window.scrollTo(0, 0);
  const inp = document.getElementById('globalSearchInput');
  if (inp) { inp.value = ''; inp.focus(); }
  document.getElementById('globalSearchClear').style.display = 'none';
  document.getElementById('searchInfo').textContent = 'Type 2+ characters to search across all sections';
  renderSearchEmpty();
}

// ================================================================
// RENDER: HOME
// ================================================================
function renderHome() {
  const wrap = document.getElementById('homeCards');
  wrap.innerHTML = '';

  // Search entry button
  const searchEntry = document.createElement('div');
  searchEntry.className = 'home-search-entry';
  searchEntry.innerHTML = `
    <span class="home-search-icon">🔍</span>
    <span class="home-search-placeholder">Search all content</span>
    <span style="margin-left:auto;font-family:'Barlow Condensed',sans-serif;font-size:18px;color:var(--gold-dk)">›</span>`;
  searchEntry.addEventListener('click', openSearch);
  wrap.appendChild(searchEntry);

  // Phase cards
  const cardWrap = document.createElement('div');
  cardWrap.innerHTML = phases.map(p => {
    const visSteps = p.steps.filter(s => s);
    const chips = visSteps.slice(0, 5)
      .map(s => `<span class="pc-chip">${s.title}</span>`).join('');
    const more  = visSteps.length > 5
      ? `<span class="pc-chip" style="color:#aaa;border-style:dashed">+${visSteps.length - 5}</span>` : '';
    const cls = BG_TO_PC[p.bg] || 'ph1-card';
    return `
      <div class="phase-card ${cls}" data-pid="${p.id}">
        <div class="pc-head">
          <div>
            <div class="pc-meta">${p.num} &nbsp;·&nbsp; ${visSteps.length} STEPS</div>
            <div class="pc-name">${p.title}</div>
            <div class="pc-sub">${p.sub}</div>
          </div>
          <span class="pc-arrow">›</span>
        </div>
        <div class="pc-chips">${chips}${more}</div>
      </div>`;
  }).join('');
  wrap.appendChild(cardWrap);

  wrap.querySelectorAll('.phase-card').forEach(el => {
    el.addEventListener('click', () => openPhase(el.dataset.pid));
  });
}

// ================================================================
// RENDER: PHASE VIEW
// ================================================================
function renderPhase(phase) {
  const accent = BG_TO_COLOR[phase.bg] || '#1C4D10';
  const internalTos = [
    'Internal management','Internal reporting','Internal review','Internal inventory system',
    'For internal reference','(Carhartt internal process)','(Carhartt internal decision)',
  ];

  const steps = phase.steps.filter(s => s).map((step, i) => {
    let tags = '';
    if (step.key) tags += `<span class="stag stag-key">★ SUBMIT REQ.</span>`;
    const toShort = step.to.replace('Carhartt ','').replace('Apparel Links ','');
    if (step.to && !internalTos.includes(step.to)) {
      tags += `<span class="stag stag-sub">${toShort.length > 22 ? toShort.slice(0,22) + '…' : toShort}</span>`;
    }
    if (step.forms && step.forms.length) {
      tags += `<span class="stag stag-form">FORM ×${step.forms.length}</span>`;
    }
    return `
      <div class="step-row" data-pid="${phase.id}" data-sid="${step.id}">
        <div class="step-seq">
          <div class="step-box ${step.key ? 'key' : ''}">${i + 1}</div>
        </div>
        <div class="step-content">
          <div class="step-title">${step.title}</div>
          <div class="step-subtitle">${step.sub}</div>
          ${tags ? `<div class="step-tags">${tags}</div>` : ''}
        </div>
        <span class="step-caret">›</span>
      </div>`;
  }).join('');

  document.getElementById('phaseContent').innerHTML = `
    <div class="phase-hero" style="border-left-color:${accent}">
      <div class="phase-hero-num">${phase.num}</div>
      <div class="phase-hero-name">${phase.title}</div>
      <div class="phase-hero-sub">${phase.sub} &nbsp;·&nbsp; ${phase.steps.filter(s=>s).length} STEPS</div>
      <div class="phase-hero-rule" style="background:${accent}"></div>
    </div>
    <div class="step-list">${steps}</div>
    <div style="height:16px"></div>`;

  document.getElementById('phaseContent').querySelectorAll('.step-row').forEach(el => {
    el.addEventListener('click', () => openStep(el.dataset.pid, el.dataset.sid));
  });
}

// ================================================================
// RENDER: MODAL
// ================================================================
function renderModal(phase, step) {
  const tasks    = step.tasks.map(t => `<li>${t}</li>`).join('');
  const cautions = step.cautions.map(c => `<li>${c}</li>`).join('');
  const imgK  = step.imageKey || step.img;
  const imgSrc = (imgK && typeof IMG !== 'undefined' && IMG[imgK]) ? IMG[imgK] : null;

  const forms = (step.forms && step.forms.length)
    ? step.forms.map(f => {
        if (typeof f === 'object') {
          const fSrc = (f.imgKey && typeof IMG !== 'undefined' && IMG[f.imgKey]) ? IMG[f.imgKey] : null;
          return fSrc
            ? `<span class="form-chip has-image" data-img-key="${f.imgKey}" data-label="${escHtml(f.name)}">↳ ${f.name}</span>`
            : `<span class="form-chip no-image">↳ ${f.name}</span>`;
        } else {
          return imgSrc
            ? `<span class="form-chip has-image" data-img-key="${imgK}" data-label="${escHtml(String(f))}">↳ ${f}</span>`
            : `<span class="form-chip no-image">↳ ${f}</span>`;
        }
      }).join('')
    : '<span style="color:#aaa;font-size:12px">N/A</span>';

  document.getElementById('mHead').innerHTML = `
    <div class="modal-phase-badge ${phase.badge}">${phase.title}</div>
    <div class="modal-ttl">${step.title}</div>
    <div class="modal-sub">${step.sub}</div>`;

  const imgCap = step.imageCaption || '';
  const imgHtml = imgSrc
    ? `<div class="step-img-wrap">
         <img class="step-img" src="${imgSrc}" alt=""/>
         ${imgCap ? `<div class="step-img-cap">${imgCap}</div>` : ''}
       </div>`
    : '';

  document.getElementById('mBody').innerHTML = `
    <div class="section">
      <div class="section-title">Tasks</div>
      <ul class="task-list">${tasks}</ul>
    </div>
    ${cautions ? `
    <div class="section">
      <div class="section-title">Cautions</div>
      <ul class="caution-box">${cautions}</ul>
    </div>` : ''}
    <div class="section">
      <div class="section-title">Reference Info</div>
      <div class="info-grid">
        <div class="info-row"><span class="info-lbl">Submit To</span><span class="info-val">${step.to}</span></div>
        <div class="info-row"><span class="info-lbl">Owner</span><span class="info-val">${step.owner}</span></div>
        <div class="info-row"><span class="info-lbl">Timing</span><span class="info-val">${step.timing}</span></div>
      </div>
    </div>
    <div class="section">
      <div class="section-title">Related Forms</div>
      <div class="form-chips">${forms}</div>
    </div>
    ${imgHtml}`;

  // Form chip click — lightbox
  document.getElementById('mBody').querySelectorAll('.form-chip.has-image').forEach(el => {
    el.addEventListener('click', () => {
      const src = IMG[el.dataset.imgKey];
      if (src) openLightbox(src, el.dataset.label);
    });
  });
}

// ================================================================
// LIGHTBOX
// ================================================================
function openLightbox(src, label) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxLabel').textContent = label || '';
  document.getElementById('lightbox').classList.add('on');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('on');
}

// ================================================================
// TESTING FEES
// ================================================================
function feesSetSheet(sheet) {
  feesSheet = sheet;
  feesCat   = null;
  document.getElementById('tabFabric').classList.toggle('active',  sheet === 'FABRIC');
  document.getElementById('tabGarment').classList.toggle('active', sheet === 'GARMENT');
  renderFeesCats();
  feesFilter();
}

function renderFeesCats() {
  const stages = Object.keys(FEES_DATA[feesSheet]);
  const wrap   = document.getElementById('feesCats');
  wrap.innerHTML = stages.map(s => {
    const cnt = FEES_DATA[feesSheet][s].length;
    return `<button class="htm-cat${feesCat === s ? ' active' : ''}" data-cat="${s}">${s} <span style="opacity:.6">${cnt}</span></button>`;
  }).join('');
  wrap.querySelectorAll('.htm-cat').forEach(el => {
    el.addEventListener('click', () => feesSetCat(el.dataset.cat));
  });
}

function feesSetCat(cat) {
  feesCat = (feesCat === cat) ? null : cat;
  renderFeesCats();
  feesFilter();
}

function feesClearSearch() {
  document.getElementById('feesSearch').value = '';
  feesQuery = '';
  document.getElementById('feesClear').style.display = 'none';
  feesFilter();
}

function feesFilter() {
  const q = (document.getElementById('feesSearch').value || '').trim().toLowerCase();
  feesQuery = q;
  document.getElementById('feesClear').style.display = q ? 'block' : 'none';

  let results = [];
  for (const [stage, tests] of Object.entries(FEES_DATA[feesSheet])) {
    if (feesCat && feesCat !== stage) continue;
    for (const item of tests) {
      if (!q || item.t.toLowerCase().includes(q)) {
        results.push({ stage, test: item.t, price: item.p });
      }
    }
  }

  const total = results.reduce((s, r) => s + r.price, 0);
  document.getElementById('feesInfo').textContent = (q || feesCat)
    ? `${results.length} results`
    : `All ${results.length} items`;

  const list = document.getElementById('feesList');
  if (!results.length) {
    list.innerHTML = `<div class="htm-empty"><div class="htm-empty-icon">🔍</div>No results found</div>`;
    return;
  }

  const grouped = {};
  for (const r of results) {
    (grouped[r.stage] = grouped[r.stage] || []).push(r);
  }

  let html = '';
  for (const [stage, items] of Object.entries(grouped)) {
    const stageTotal = items.reduce((s, i) => s + i.price, 0);
    html += `<div class="fees-total-bar">
      <span class="fees-total-label">${stage}</span>
      <span class="fees-total-val">$${stageTotal.toFixed(2)}</span>
    </div>`;
    for (const item of items) {
      const nameHl = q ? hlText(item.test, q) : escHtml(item.test);
      html += `<div class="fees-item">
        <div class="fees-item-name">${nameHl}</div>
        <div class="fees-item-price">$${item.price.toFixed(2)}</div>
      </div>`;
    }
  }
  if (Object.keys(grouped).length > 1) {
    html += `<div class="fees-total-bar" style="border-top:2px solid var(--gold);margin-top:4px;">
      <span class="fees-total-label" style="color:var(--muted);font-weight:700;">GRAND TOTAL</span>
      <span class="fees-total-val" style="color:var(--gold-dk);">$${total.toFixed(2)}</span>
    </div>`;
  }
  list.innerHTML = html;
}

// ================================================================
// HTM MANUAL
// ================================================================
function renderHtmCats() {
  const wrap = document.getElementById('htmCats');
  wrap.innerHTML = HTM_CATS.map(cat => {
    const cnt = cat === 'All'
      ? POM_DATA.length
      : POM_DATA.filter(p => p.cat === cat).length;
    return `<button class="htm-cat${cat === htmActiveCat ? ' active' : ''}" data-cat="${cat}">${cat} <span style="opacity:.6">${cnt}</span></button>`;
  }).join('');
  wrap.querySelectorAll('.htm-cat').forEach(el => {
    el.addEventListener('click', () => htmSetCat(el.dataset.cat));
  });
}

function htmSetCat(cat) {
  htmActiveCat = cat;
  renderHtmCats();
  htmFilter();
}

function htmClearSearch() {
  document.getElementById('htmSearch').value = '';
  htmQuery = '';
  document.getElementById('htmClear').style.display = 'none';
  htmFilter();
}

function htmFilter() {
  const q = document.getElementById('htmSearch').value.trim().toLowerCase();
  htmQuery = q;
  document.getElementById('htmClear').style.display = q ? 'block' : 'none';

  let results = POM_DATA;
  if (htmActiveCat !== 'All') results = results.filter(p => p.cat === htmActiveCat);
  if (q) {
    results = results.filter(p =>
      p.c.toLowerCase().includes(q) ||
      p.d.toLowerCase().includes(q) ||
      p.i.toLowerCase().includes(q)
    );
  }

  document.getElementById('htmInfo').textContent = (q || htmActiveCat !== 'All')
    ? `${results.length} results`
    : `All ${results.length} · Search or filter by category`;

  const list = document.getElementById('htmList');
  if (!results.length) {
    list.innerHTML = `<div class="htm-empty"><div class="htm-empty-icon">🔍</div>No results found</div>`;
    return;
  }

  list.innerHTML = results.map(p => {
    const descHl = q ? hlText(p.d, q) : escHtml(p.d);
    const thumb  = p.img
      ? `<img class="htm-item-thumb" src="data:image/jpeg;base64,${p.img}" alt="" loading="lazy">`
      : `<div class="htm-item-thumb-ph"></div>`;
    return `
      <div class="htm-item" data-code="${escHtml(p.c)}">
        ${thumb}
        <div class="htm-item-code">${p.c}</div>
        <div class="htm-item-body">
          <div class="htm-item-desc">${descHl}</div>
          <div class="htm-item-cat">${p.cat}</div>
        </div>
        ${p.k ? '<div class="htm-item-crit">★KEY</div>' : ''}
        <div class="htm-item-caret">›</div>
      </div>`;
  }).join('');

  list.querySelectorAll('.htm-item').forEach(el => {
    el.addEventListener('click', () => htmOpen(el.dataset.code));
  });
}

function htmOpen(code) {
  const p = POM_DATA.find(x => x.c === code);
  if (!p) return;

  const dHl    = htmQuery ? hlText(p.d, htmQuery) : escHtml(p.d);
  const instHl = htmQuery ? hlText(p.i, htmQuery) : escHtml(p.i);
  const imgHtml = p.img
    ? `<div class="htm-modal-img-wrap"><img class="htm-modal-img" src="data:image/jpeg;base64,${p.img}" alt=""></div>`
    : '';

  document.getElementById('mHead').innerHTML = `
    <div class="htm-modal-code">POM ${p.c}</div>
    <div class="htm-modal-desc">${dHl}</div>
    <div class="htm-modal-badges">
      <span class="htm-badge htm-badge-cat">${p.cat}</span>
      ${p.k ? '<span class="htm-badge htm-badge-crit">★ Critical Key</span>' : ''}
    </div>`;

  document.getElementById('mBody').innerHTML = `
    ${imgHtml}
    <div class="htm-inst-label">How to Measure</div>
    <div class="htm-inst-text">${instHl}</div>`;

  document.getElementById('overlay').classList.add('on');
  document.getElementById('modal').classList.add('on');
  document.body.style.overflow = 'hidden';
}

// ================================================================
// T&C — STANDARD TERMS AND CONDITIONS
// ================================================================
function renderTncCats() {
  const wrap = document.getElementById('tncCats');
  wrap.innerHTML = TNC_CATS.map(cat => {
    const cnt = cat === 'All'
      ? TNC_DATA.length
      : TNC_DATA.filter(a => a.cat === cat).length;
    return `<button class="htm-cat${cat === tncActiveCat ? ' active' : ''}" data-cat="${cat}">${cat} <span style="opacity:.6">${cnt}</span></button>`;
  }).join('');
  wrap.querySelectorAll('.htm-cat').forEach(el => {
    el.addEventListener('click', () => tncSetCat(el.dataset.cat));
  });
}

function tncSetCat(cat) {
  tncActiveCat = cat;
  renderTncCats();
  tncFilter();
}

function tncClearSearch() {
  document.getElementById('tncSearch').value = '';
  tncQuery = '';
  document.getElementById('tncClear').style.display = 'none';
  tncFilter();
}

function tncFilter() {
  const q = (document.getElementById('tncSearch').value || '').trim().toLowerCase();
  tncQuery = q;
  document.getElementById('tncClear').style.display = q ? 'block' : 'none';

  let results = TNC_DATA;
  if (tncActiveCat !== 'All') results = results.filter(a => a.cat === tncActiveCat);
  if (q) {
    results = results.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.cat.toLowerCase().includes(q) ||
      a.pts.some(p => p.toLowerCase().includes(q))
    );
  }

  document.getElementById('tncInfo').textContent = (q || tncActiveCat !== 'All')
    ? `${results.length} results`
    : `All ${results.length} articles · Search or filter by category`;

  const list = document.getElementById('tncList');
  if (!results.length) {
    list.innerHTML = `<div class="htm-empty"><div class="htm-empty-icon">🔍</div>No results found</div>`;
    return;
  }

  list.innerHTML = results.map(a => {
    const titleHl = q ? hlText(a.title, q) : escHtml(a.title);
    const pts = a.pts.map(p => {
      const pHl = q ? hlText(p, q) : escHtml(p);
      return `<li>${pHl}</li>`;
    }).join('');
    return `
      <div class="tnc-item">
        <div class="tnc-item-head">
          <span class="tnc-item-num">Art. ${escHtml(a.num)}</span>
          <span class="tnc-item-title">${titleHl}</span>
          <span class="tnc-item-cat">${escHtml(a.cat)}</span>
        </div>
        <ul class="tnc-item-pts">${pts}</ul>
      </div>`;
  }).join('');
}

// ================================================================
// GLOBAL SEARCH
// ================================================================
function renderSearchEmpty() {
  const shortcuts = SEARCH_SHORTCUTS
    .map(s => `<span class="sr-shortcut" data-q="${escHtml(s)}">${escHtml(s)}</span>`).join('');
  document.getElementById('searchResults').innerHTML = `
    <div class="sr-empty-hint">
      <div class="sr-empty-hint-title">Suggested searches</div>
      <div class="sr-shortcut-list">${shortcuts}</div>
    </div>`;
  document.getElementById('searchResults').querySelectorAll('.sr-shortcut').forEach(el => {
    el.addEventListener('click', () => {
      const inp = document.getElementById('globalSearchInput');
      inp.value = el.dataset.q;
      document.getElementById('globalSearchClear').style.display = 'block';
      renderGlobalSearch(el.dataset.q);
    });
  });
}

function globalSearchInput() {
  const q = (document.getElementById('globalSearchInput').value || '').trim();
  globalQuery = q;
  document.getElementById('globalSearchClear').style.display = q ? 'block' : 'none';
  if (q.length < 2) {
    document.getElementById('searchInfo').textContent = 'Type 2+ characters to search across all sections';
    renderSearchEmpty();
    return;
  }
  renderGlobalSearch(q);
}

function globalSearchClear() {
  globalQuery = '';
  document.getElementById('globalSearchInput').value = '';
  document.getElementById('globalSearchClear').style.display = 'none';
  document.getElementById('searchInfo').textContent = 'Type 2+ characters to search across all sections';
  renderSearchEmpty();
  document.getElementById('globalSearchInput').focus();
}

function renderGlobalSearch(q) {
  const ql = q.toLowerCase();
  const results = [];

  // ── Phase Steps
  for (const phase of phases) {
    for (const step of phase.steps.filter(s => s)) {
      const allTexts = [step.title, step.sub, ...(step.tasks||[]), ...(step.cautions||[])];
      if (allTexts.join(' ').toLowerCase().includes(ql)) {
        const snippet =
          allTexts.find(t => t !== step.title && t !== step.sub && t.toLowerCase().includes(ql))
          || step.sub;
        results.push({ type:'step', phase, step, snippet });
      }
    }
  }

  // ── POM / HTM
  if (typeof POM_DATA !== 'undefined') {
    for (const p of POM_DATA) {
      if ([p.c, p.d, p.i].join(' ').toLowerCase().includes(ql)) {
        const snippet = [p.d, p.i].find(t => t.toLowerCase().includes(ql)) || p.d;
        results.push({ type:'htm', item:p, snippet });
      }
    }
  }

  // ── Testing Fees
  for (const [sheet, cats] of Object.entries(FEES_DATA)) {
    for (const [stage, items] of Object.entries(cats)) {
      for (const item of items) {
        if (item.t.toLowerCase().includes(ql)) {
          results.push({ type:'fees', sheet, stage, item, snippet:item.t });
        }
      }
    }
  }

  // ── T&C
  if (typeof TNC_DATA !== 'undefined') {
    for (const a of TNC_DATA) {
      const allPts = [a.title, a.cat, ...a.pts];
      if (allPts.join(' ').toLowerCase().includes(ql)) {
        const snippet = allPts.find(t => t.toLowerCase().includes(ql)) || a.title;
        results.push({ type:'tnc', item:a, snippet });
      }
    }
  }

  const info = document.getElementById('searchInfo');
  const list = document.getElementById('searchResults');

  if (!results.length) {
    info.textContent = `"${q}" — No results found`;
    list.innerHTML = `<div class="htm-empty"><div class="htm-empty-icon">🔍</div>No results found</div>`;
    return;
  }

  info.textContent = `"${q}" — ${results.length} result${results.length !== 1 ? 's' : ''}`;

  const TYPE_LABEL = { step:'ORDER FLOW', htm:'HTM / POM', fees:'TESTING FEES', tnc:'T&C' };
  const TYPE_COLOR = { step:'#1C4D10', htm:'#0D3070', fees:'#7A3D00', tnc:'#4A1A70' };
  const grouped    = { step:[], htm:[], fees:[], tnc:[] };
  for (const r of results) grouped[r.type].push(r);

  let html = '';
  for (const [type, items] of Object.entries(grouped)) {
    if (!items.length) continue;
    html += `<div class="sr-group-label" style="border-left-color:${TYPE_COLOR[type]}">
      ${TYPE_LABEL[type]} <span style="opacity:.6">${items.length}</span></div>`;

    for (const r of items) {
      const rawSnip  = r.snippet || '';
      const trimSnip = rawSnip.length > 130 ? rawSnip.slice(0,130)+'…' : rawSnip;
      const snipHl   = hlText(trimSnip, q);

      if (type === 'step') {
        html += `<div class="sr-item" data-type="step" data-pid="${r.phase.id}" data-sid="${r.step.id}">
          <div class="sr-badge" style="background:${BG_TO_COLOR[r.phase.bg]||'#444'}">${r.phase.num.replace('PHASE ','P')}</div>
          <div class="sr-content">
            <div class="sr-title">${escHtml(r.step.title)}</div>
            <div class="sr-sub">${escHtml(r.phase.title)} · ${escHtml(r.step.sub)}</div>
            <div class="sr-snippet">${snipHl}</div>
          </div>
          <span class="step-caret">›</span></div>`;

      } else if (type === 'htm') {
        html += `<div class="sr-item" data-type="htm" data-code="${escHtml(r.item.c)}">
          <div class="sr-badge" style="background:#0D3070">POM</div>
          <div class="sr-content">
            <div class="sr-title">${escHtml(r.item.c)} — ${escHtml(r.item.d)}</div>
            <div class="sr-sub">${escHtml(r.item.cat)}</div>
            <div class="sr-snippet">${snipHl}</div>
          </div>
          <span class="step-caret">›</span></div>`;

      } else if (type === 'fees') {
        html += `<div class="sr-item" data-type="fees" data-sheet="${escHtml(r.sheet)}" data-stage="${escHtml(r.stage)}">
          <div class="sr-badge" style="background:#7A3D00">${escHtml(r.sheet)}</div>
          <div class="sr-content">
            <div class="sr-title">${hlText(r.item.t, q)}</div>
            <div class="sr-sub">${escHtml(r.stage)} · $${r.item.p.toFixed(2)}</div>
          </div>
          <span class="step-caret">›</span></div>`;

      } else if (type === 'tnc') {
        html += `<div class="sr-item" data-type="tnc" data-tncid="${escHtml(r.item.id)}" data-tnctitle="${escHtml(r.item.title)}">
          <div class="sr-badge" style="background:#4A1A70;font-size:8px">Art.${escHtml(r.item.num)}</div>
          <div class="sr-content">
            <div class="sr-title">${escHtml(r.item.title)}</div>
            <div class="sr-sub">${escHtml(r.item.cat)}</div>
            <div class="sr-snippet">${snipHl}</div>
          </div>
          <span class="step-caret">›</span></div>`;
      }
    }
  }
  list.innerHTML = html;

  // Click → deep link
  list.querySelectorAll('.sr-item').forEach(el => {
    el.addEventListener('click', () => {
      const type = el.dataset.type;
      if (type === 'step') {
        openPhase(el.dataset.pid);
        setTimeout(() => openStep(el.dataset.pid, el.dataset.sid), 80);

      } else if (type === 'htm') {
        htmQuery = q;
        openHtm();
        setTimeout(() => {
          document.getElementById('htmSearch').value = q;
          htmFilter();
          setTimeout(() => htmOpen(el.dataset.code), 60);
        }, 80);

      } else if (type === 'fees') {
        openFees();
        setTimeout(() => {
          feesSetSheet(el.dataset.sheet);
          const fi = document.getElementById('feesSearch');
          if (fi) { fi.value = q; feesFilter(); }
        }, 80);

      } else if (type === 'tnc') {
        openTnc();
        setTimeout(() => {
          const ti = document.getElementById('tncSearch');
          if (ti) { ti.value = el.dataset.tnctitle; tncFilter(); }
        }, 80);
      }
    });
  });
}

// ================================================================
// UTILITIES
// ================================================================
function hlText(text, q) {
  if (!q) return escHtml(text);
  const safe = escHtml(text);
  const re   = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
  return safe.replace(re, '<mark class="hl">$1</mark>');
}

function escHtml(s) {
  return String(s)
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;');
}

// ================================================================
// INIT
// ================================================================
document.addEventListener('DOMContentLoaded', () => {

  // ── Header buttons
  document.getElementById('backBtn').addEventListener('click',   goHome);
  document.getElementById('searchBtn').addEventListener('click', openSearch);
  document.getElementById('htmBtn').addEventListener('click',    openHtm);
  document.getElementById('feesBtn').addEventListener('click',   openFees);
  document.getElementById('tncBtn').addEventListener('click',    openTnc);

  // ── Modal / Lightbox
  document.getElementById('overlay').addEventListener('click',       closeModal);
  document.getElementById('btnClose').addEventListener('click',      closeModal);
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLightbox();
  });

  // ── HTM search
  document.getElementById('htmSearch').addEventListener('input',  htmFilter);
  document.getElementById('htmClear').addEventListener('click',   htmClearSearch);

  // ── FEES search + tabs
  document.getElementById('feesSearch').addEventListener('input', feesFilter);
  document.getElementById('feesClear').addEventListener('click',  feesClearSearch);
  document.getElementById('tabFabric').addEventListener('click',  () => feesSetSheet('FABRIC'));
  document.getElementById('tabGarment').addEventListener('click', () => feesSetSheet('GARMENT'));

  // ── T&C search
  document.getElementById('tncSearch').addEventListener('input', tncFilter);
  document.getElementById('tncClear').addEventListener('click',  tncClearSearch);

  // ── Global Search
  document.getElementById('globalSearchInput').addEventListener('input', globalSearchInput);
  document.getElementById('globalSearchClear').addEventListener('click', globalSearchClear);

  // ── Initial render
  renderHome();
});

// ── PWA Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
