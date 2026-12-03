/* English Speaking Tracker — AJ Classes
   Course: 5 levels × 10 days = 50 days at 2 hrs/day = 100 hrs (6000 min).
   Daily split on the 2-hour plan: R.M 20 min, L.M 80 min, C.P.M 20 min (1 : 4 : 1).
   The daily study time is chosen once at setup and locked; changing it needs a full reset. */
'use strict';

const MATS = [
  { id: 'rm',  short: 'R.M',   name: 'Reading',      full: 'Reading Material',                perDay: 20, icon: 'book' },
  { id: 'lm',  short: 'L.M',   name: 'Listening',    full: 'Listening Material',              perDay: 80, icon: 'headphones' },
  { id: 'cpm', short: 'C.P.M', name: 'Conversation', full: 'Conversational Phrases Material', perDay: 20, icon: 'chat' },
];
const BASE_DAY_MIN = 120;
const COURSE_DAYS = 50;
const TOTAL_MIN = BASE_DAY_MIN * COURSE_DAYS;
const LEVELS = 5, DAYS = 10, ITEMS = 10;
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MON = MONTHS.map(m => m.slice(0, 3));
const WD = ['Sat','Sun','Mon','Tue','Wed','Thu','Fri']; // week starts Saturday
const PRESETS = [30, 45, 60, 90, 120, 180];
const STORE_KEY = 'esTracker.v1';

const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  list: '<path d="m3.5 6.5 2 2 3.5-3.5"/><path d="m3.5 16.5 2 2 3.5-3.5"/><path d="M13 7h8M13 17h8"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="17" rx="3.5"/><path d="M3 10h18M8 2.5v4M16 2.5v4"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 3 5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5z"/><path d="M12 6.5v14"/>',
  headphones: '<path d="M3.5 17v-5a8.5 8.5 0 0 1 17 0v5"/><rect x="2.5" y="13.5" width="5" height="7.5" rx="2"/><rect x="16.5" y="13.5" width="5" height="7.5" rx="2"/>',
  chat: '<path d="M20.5 12a8.5 8.5 0 0 1-12.3 7.6L3.5 21l1.4-4.6A8.5 8.5 0 1 1 20.5 12z"/>',
  play: '<path d="M7 4.8v14.4a.8.8 0 0 0 1.2.7l11.4-7.2a.8.8 0 0 0 0-1.4L8.2 4.1A.8.8 0 0 0 7 4.8z" fill="currentColor" stroke="none"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor" stroke="none"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 15V4M7 9l5-5 5 5M5 20h14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5.5 1-8.5z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  camera: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.6l1.4-2h5l1.4 2h1.6A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.5" r="3.5"/>',
  pause: '<rect x="6.5" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  back: '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
  fwd: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4.5h-4.5"/>',
  repeat: '<path d="M17 2.5 20.5 6 17 9.5"/><path d="M3.5 11V9.5A3.5 3.5 0 0 1 7 6h13.5"/><path d="M7 21.5 3.5 18 7 14.5"/><path d="M20.5 13v1.5A3.5 3.5 0 0 1 17 18H3.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  wa: '<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"/><path d="M8.8 8.3c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5-.1l.6-.7c.1-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .9-.7 1.7-1.6 1.8-1 .1-2.6-.3-4.3-1.9-1.6-1.5-2.3-3.1-2.3-4.1 0-.7.2-1.2.4-1.6Z" fill="currentColor" stroke="none"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
};
const ic = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ''}</svg>`;

const matById = id => MATS.find(m => m.id === id);
const matTotal = m => m.perDay * COURSE_DAYS;
const matShare = m => m.perDay / BASE_DAY_MIN;

/* ---------- state ---------- */
function defaultState() {
  return {
    profile: { name: '', roll: '', batch: '', email: '' },
    dailyMin: 120,
    startDate: todayKey(),
    setupDone: false,
    log: {},          // { 'YYYY-MM-DD': { rm, lm, cpm } } minutes
    items: {},        // { 'rm:1:1:1': true }
    attendance: {},   // { 'YYYY-MM-DD': 'p' | 'a' }
    timer: null,      // { mat, start }
    fontSize: 18,
    theme: 'system',  // 'system' | 'light' | 'dark'
  };
}
/* ---------- accounts ----------
   Each student signs in with Batch No. + Roll No. Every account keeps its own
   progress under its own storage key on this device. */
const USERS_KEY = 'esTracker.users';
const userKey = id => `esTracker.u.${id}`;
const normNo = v => { const t = String(v || '').trim().toLowerCase().replace(/\s+/g, ''); return /^\d+$/.test(t) ? String(Number(t)) : t; };
const accountId = (batch, roll) => `b${normNo(batch)}-r${normNo(roll)}`;
/* Every write goes to localStorage and to an IndexedDB copy. If one of them is
   cleared, hydrate() puts the data back from the other one. */
const idb = (() => {
  let p;
  const open = () => p || (p = new Promise((res, rej) => {
    if (!('indexedDB' in window)) return rej(new Error('no idb'));
    const r = indexedDB.open('esTracker', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  }));
  const tx = (mode, fn) => open().then(db => new Promise(res => {
    const t = db.transaction('kv', mode); const out = fn(t.objectStore('kv'));
    t.oncomplete = () => res(out && out.result); t.onerror = () => res(undefined);
  })).catch(() => undefined);
  return {
    set: (k, v) => tx('readwrite', st => { st.put(v, k); }),
    del: k => tx('readwrite', st => { st.delete(k); }),
    all: () => open().then(db => new Promise(res => {
      const out = {}, c = db.transaction('kv').objectStore('kv').openCursor();
      c.onsuccess = () => { const cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } else res(out); };
      c.onerror = () => res(out);
    })).catch(() => ({})),
  };
})();
function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } idb.set(k, v); }
function unstore(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } idb.del(k); }
async function hydrate() {
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* ignore */ }
  const all = await idb.all();
  let restored = false;
  for (const k in all) {
    if (k.startsWith('esTracker.') && localStorage.getItem(k) === null) {
      try { localStorage.setItem(k, all[k]); restored = true; } catch (e) { /* ignore */ }
    }
  }
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('esTracker.') && !(k in all)) idb.set(k, localStorage.getItem(k));
  }
  if (restored) {
    users = loadUsers();
    state = users.current ? load() : defaultState();
    applyTheme(); render();
  }
}
const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function loadUsers() {
  try { const u = JSON.parse(localStorage.getItem(USERS_KEY)); if (u && Array.isArray(u.list)) return u; } catch (e) { /* ignore */ }
  return { current: null, list: [] };
}
function saveUsers() { store(USERS_KEY, JSON.stringify(users)); }
let users = loadUsers();
let state = users.current ? load() : defaultState();
const ui = { range: { home: '7', profile: '30' }, tab: 'home', trackMat: 'rm', trackLevel: null, calY: null, calM: null, calcMin: null, read: null, setupMin: 120 };

function load() {
  try {
    const raw = users.current && localStorage.getItem(userKey(users.current));
    if (raw) return Object.assign(defaultState(), JSON.parse(raw));
  } catch (e) { /* storage unavailable */ }
  return defaultState();
}
function save() {
  if (!users.current) return;
  state.updatedAt = new Date().toISOString();
  store(userKey(users.current), JSON.stringify(state));
  scheduleSync();
  const u = users.list.find(x => x.id === users.current);
  const email = (state.profile.email || '').toLowerCase();
  if (u && (u.name !== state.profile.name || (u.email || '') !== email)) { u.name = state.profile.name; u.email = email; saveUsers(); }
}

/* ---------- cloud (Supabase) ----------
   Progress is copied to the cloud so a student can get it back on any phone or
   browser with their recovery email. The table is closed; the app talks to it
   only through the es_* functions, and each account has a secret key that only
   its own devices hold. */
// Supabase details live in config.js
const CFG = window.ES_CONFIG || {};
const CLOUD_URL = (CFG.supabaseUrl || '').trim().replace(/\/+$/, '') + '/rest/v1/rpc/';
const CLOUD_KEY = (CFG.supabaseKey || '').trim();
const CLOUD_ON = !!(CFG.supabaseUrl && CLOUD_KEY);
async function cloud(fn, body) {
  if (!CLOUD_ON) throw new Error('cloud off');
  const r = await fetch(CLOUD_URL + fn, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: CLOUD_KEY },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(`cloud ${fn} ${r.status}`);
  return r.json();
}
const acctOf = id => users.list.find(u => u.id === id);
let syncT = null;
function scheduleSync() { clearTimeout(syncT); syncT = setTimeout(syncNow, 1500); }
async function syncNow() {
  const id = users.current, u = acctOf(id);
  if (!u || u.conflict || !state.setupDone) return;
  try {
    if (!u.secret) {
      const reg = await cloud('es_register', { p_id: id, p_batch: u.batch, p_roll: u.roll });
      if (reg.status !== 'new') { u.conflict = true; saveUsers(); render(); return; }
      u.secret = reg.secret; saveUsers();
    }
    if (users.current !== id) return;
    const res = await cloud('es_save', { p_id: id, p_secret: u.secret, p_email: state.profile.email || '', p_name: state.profile.name || '', p_data: state });
    u.cloud = res.status; if (res.status === 'ok') u.syncedAt = new Date().toISOString();
    saveUsers();
    if (res.status === 'email_taken' && !ui.warnedEmail) { ui.warnedEmail = true; toast('This email is used by another account. Change it in Profile.'); }
    if (ui.tab === 'profile') { const y = window.scrollY; render(); window.scrollTo(0, y); }
  } catch (e) { /* offline: try again on the next save or when back online */ }
}
// on open: if another device saved newer progress, take it
async function pullNow() {
  const id = users.current, u = acctOf(id);
  if (!u || !u.secret) { if (u && state.setupDone) scheduleSync(); return; }
  try {
    const res = await cloud('es_pull', { p_id: id, p_secret: u.secret });
    if (users.current !== id) return;
    if (!res) { delete u.secret; saveUsers(); scheduleSync(); return; }
    const remote = res.data;
    if (remote && remote.setupDone && (remote.updatedAt || '') > (state.updatedAt || '')) {
      const timer = state.timer;
      state = Object.assign(defaultState(), remote);
      if (timer && !state.timer) state.timer = timer;
      store(userKey(id), JSON.stringify(state));
      applyTheme(); const y = window.scrollY; render(); window.scrollTo(0, y);
    } else if ((state.updatedAt || '') > ((remote && remote.updatedAt) || '')) scheduleSync();
  } catch (e) { /* offline */ }
}
window.addEventListener('online', () => { pullNow(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pullNow(); });

// bring an account from the cloud into this browser
function adoptCloud(acc) {
  const data = Object.assign(defaultState(), acc.data || {});
  data.profile = Object.assign({}, data.profile, { batch: acc.batch, roll: acc.roll });
  let u = acctOf(acc.id);
  if (!u) { u = { id: acc.id, batch: acc.batch, roll: acc.roll }; users.list.push(u); }
  Object.assign(u, { name: data.profile.name || acc.name || '', email: (data.profile.email || '').toLowerCase(), secret: acc.secret });
  delete u.conflict; delete u.hidden;
  store(userKey(acc.id), JSON.stringify(data));
  saveUsers();
}
function enterAccount(id) {
  users.current = id;
  const u = acctOf(id); if (u) delete u.hidden;
  saveUsers();
  state = load();
  ui.tab = 'home'; ui.read = null; ui.trackLevel = null; ui.setupMin = 120; ui.calcMin = null;
  applyTheme(); render(); window.scrollTo(0, 0);
  if (state.setupDone) toast(`Welcome back${state.profile.name ? ', ' + state.profile.name.split(' ')[0] : ''}!`);
  pullNow();
}
async function restoreByEmail(em, expectId) {
  let acc = null;
  try { acc = await cloud('es_restore', { p_email: em }); }
  catch (e) { toast('No internet. Connect and try again.'); return false; }
  if (!acc || (expectId && acc.id !== expectId)) { toast(expectId ? 'That email does not match this Batch and Roll' : 'No account found with this email'); return false; }
  adoptCloud(acc); enterAccount(acc.id);
  return true;
}
function claimSheet(batch, roll, id) {
  openSheet(`
    <h3>Welcome back</h3>
    <div class="small muted">Batch ${esc(batch)} · Roll ${esc(roll)} already has saved progress. Enter its recovery email to bring it to this phone.</div>
    <div class="field mt"><label for="c-email">Recovery email</label><input id="c-email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></div>
    <div class="row">
      <button class="btn ghost grow" data-sheet="cancel">Cancel</button>
      <button class="btn primary grow" data-sheet="go">Restore</button>
    </div>`, async e => {
    if (!e.target.closest('[data-sheet="go"]')) return;
    const em = document.getElementById('c-email').value.trim().toLowerCase();
    if (!validEmail(em)) { toast('Enter a valid email'); return; }
    if (await restoreByEmail(em, id)) closeSheet();
  });
  setTimeout(() => document.getElementById('c-email')?.focus(), 50);
}

async function signIn(batch, roll) {
  batch = String(batch || '').trim(); roll = String(roll || '').trim();
  const id = accountId(batch, roll);
  if (acctOf(id)) return enterAccount(id);
  // new on this browser: ask the cloud whether this Batch + Roll is already taken
  let secret = null;
  try {
    const reg = await cloud('es_register', { p_id: id, p_batch: batch, p_roll: roll });
    if (reg.status === 'exists') return claimSheet(batch, roll, id);
    secret = reg.secret;
  } catch (e) { /* offline: create it here, it syncs later */ }
  const theme = state.theme;
  users.current = id;
  if (!users.list.some(u => u.id === id)) {
    let fresh = Object.assign(defaultState(), { theme });
    // first sign-in on a phone that used the app before accounts existed: keep that progress
    try {
      const legacy = localStorage.getItem(STORE_KEY);
      if (legacy && !users.list.length) { fresh = Object.assign(defaultState(), JSON.parse(legacy)); unstore(STORE_KEY); }
    } catch (e) { /* ignore */ }
    fresh.profile = Object.assign({}, fresh.profile, { batch, roll });
    const acct = { id, batch, roll, name: fresh.profile.name || '', email: '' };
    if (secret) acct.secret = secret;
    users.list.push(acct);
    store(userKey(id), JSON.stringify(fresh));
  }
  enterAccount(id);
}
function signOut() {
  if (state.timer) stopTimer(true);
  users.current = null; saveUsers();
  state = Object.assign(defaultState(), { theme: state.theme });
  ui.tab = 'home'; ui.read = null;
  render(); window.scrollTo(0, 0);
}
function removeAccount(id) {
  const u = users.list.find(x => x.id === id);
  if (u) u.hidden = true;
  saveUsers(); render();
}
function restoreSheet() {
  openSheet(`
    <h3>Restore with email</h3>
    <div class="small muted">Enter the recovery email you added to your account. Works on any phone or browser.</div>
    <div class="field mt"><label for="r-email">Email</label><input id="r-email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></div>
    <div class="row">
      <button class="btn ghost grow" data-sheet="cancel">Cancel</button>
      <button class="btn primary grow" data-sheet="go">Restore</button>
    </div>`, async e => {
    if (!e.target.closest('[data-sheet="go"]')) return;
    const em = document.getElementById('r-email').value.trim().toLowerCase();
    if (!validEmail(em)) { toast('Enter a valid email'); return; }
    const u = users.list.find(x => (x.email || '') === em && !x.conflict);
    if (u) { closeSheet(); enterAccount(u.id); return; }
    if (await restoreByEmail(em)) closeSheet();
  });
  setTimeout(() => document.getElementById('r-email')?.focus(), 50);
}

function viewLogin() {
  const saved = users.list.filter(u => !u.hidden);
  return `
    <div class="welcome">
      <img class="logo" src="icon.svg" alt="">
      <h1>English Speaking</h1>
      <p>AJ Classes · Learn &amp; Grow Together</p>
    </div>
    ${saved.length ? `<div class="section-label">Accounts on this phone</div>
    <section class="list">${saved.map(u => `
      <div class="li"><span class="chip-ic blue">${ic('user')}</span>
        <button class="grow lbl acct" data-action="pickAccount" data-id="${esc(u.id)}"><b>${esc(u.name || 'New student')}</b><span class="small muted">Batch ${esc(u.batch)} · Roll ${esc(u.roll)}</span></button>
        <button class="btn sm ghost danger" data-action="removeAccount" data-id="${esc(u.id)}" aria-label="Remove account">${ic('trash')}</button></div>`).join('')}
    </section>
    <div class="section-label">Or sign in with another account</div>` : ''}
    <div class="card">
      <div class="card-title"><span class="chip-ic green">${ic('user')}</span><div><h2>Sign in</h2><div class="small muted">Use your Batch No. and Roll No.</div></div></div>
      <div class="row" style="gap:10px">
        <div class="field grow"><label for="l-batch">Batch No.</label><input id="l-batch" placeholder="e.g. 5" autocomplete="off"></div>
        <div class="field grow"><label for="l-roll">Roll No.</label><input id="l-roll" inputmode="numeric" placeholder="e.g. 12" autocomplete="off"></div>
      </div>
      <button class="btn primary lg block" data-action="login">Continue</button>
      <button class="btn ghost block mt" data-action="restoreEmail">${ic('upload')} Restore with email</button>
    </div>
    <p class="small muted" style="margin:0 6px">Each Batch + Roll keeps its own progress on this phone.</p>
    <div style="height:12px"></div>`;
}
function doLogin() {
  const batch = document.getElementById('l-batch').value.trim(), roll = document.getElementById('l-roll').value.trim();
  if (!batch) { toast('Enter your Batch No.'); document.getElementById('l-batch').focus(); return; }
  if (!roll) { toast('Enter your Roll No.'); document.getElementById('l-roll').focus(); return; }
  signIn(batch, roll);
}

/* ---------- helpers ---------- */
function pad(n) { return String(n).padStart(2, '0'); }
function dateKey(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function todayKey() { return dateKey(new Date()); }
const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const fmtDate = d => `${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
const fmtDay = d => `${['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function fmtMin(min) {
  min = Math.round(min);
  const h = Math.floor(min / 60), m = min % 60;
  if (!h) return `${m} min`;
  return m ? `${h} hr ${m} min` : `${h} hr${h > 1 ? 's' : ''}`;
}
function fmtShort(min) {
  min = Math.round(min);
  const h = Math.floor(min / 60), m = min % 60;
  return h ? (m ? `${h}h ${m}m` : `${h}h`) : `${m}m`;
}
function fmtClock(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
  return h ? `${h}:${pad(m)}:${pad(ss)}` : `${pad(m)}:${pad(ss)}`;
}
function monthsText(days) { const m = days / 30; return m < 1 ? `${days} days` : `${Math.round(m * 10) / 10} months`; }
function greeting() { const h = new Date().getHours(); return h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening'; }

function dayLog(k) { return state.log[k] || { rm: 0, lm: 0, cpm: 0 }; }
function dayTotal(k) { const l = dayLog(k); return (l.rm || 0) + (l.lm || 0) + (l.cpm || 0); }
function loggedMat(id) { let s = 0; for (const k in state.log) s += state.log[k][id] || 0; return s; }
function loggedTotal() { return MATS.reduce((s, m) => s + Math.min(loggedMat(m.id), matTotal(m)), 0); }
function addLog(k, id, min) {
  const l = Object.assign({ rm: 0, lm: 0, cpm: 0 }, state.log[k]);
  l[id] = Math.max(0, (l[id] || 0) + min);
  state.log[k] = l;
}
function liveToday(id) {
  let v = dayLog(todayKey())[id] || 0;
  if (state.timer && state.timer.mat === id) v += (Date.now() - state.timer.start) / 60000;
  return v;
}
function targetToday(m) { return state.dailyMin * matShare(m); }

const itemKey = (mat, L, D, I) => `${mat}:${L}:${D}:${I}`;
const isDone = (mat, L, D, I) => !!state.items[itemKey(mat, L, D, I)];
function countDay(mat, L, D) { let c = 0; for (let i = 1; i <= ITEMS; i++) if (isDone(mat, L, D, i)) c++; return c; }
function countLevel(mat, L) { let c = 0; for (let d = 1; d <= DAYS; d++) c += countDay(mat, L, d); return c; }
function countMat(mat) { let c = 0; for (let l = 1; l <= LEVELS; l++) c += countLevel(mat, l); return c; }
/* Levels: only Level 1 has a programme so far (Reading, Listening, Conversation).
   Levels 2+ stay locked and empty until (a) their programme is added here and
   (b) the previous level is fully complete. */
const LEVELS_AVAILABLE = 1;
const LEVEL_ITEMS = MATS.length * DAYS * ITEMS; // 300 per level
function countLevelAll(L) { return MATS.reduce((s, m) => s + countLevel(m.id, L), 0); }
function levelComplete(L) { return countLevelAll(L) >= LEVEL_ITEMS; }
function levelHasProgram(L) { return L <= LEVELS_AVAILABLE; }
function levelUnlocked(L) { return L === 1 || (levelComplete(L - 1) && levelHasProgram(L)); }
function currentLevel() { let L = 1; while (L < LEVELS && levelComplete(L) && levelUnlocked(L + 1)) L++; return L; }
function nextItem(mat) {
  for (let l = 1; l <= LEVELS && levelUnlocked(l); l++) for (let d = 1; d <= DAYS; d++) for (let i = 1; i <= ITEMS; i++)
    if (!isDone(mat, l, d, i)) return { L: l, D: d, I: i };
  return null;
}
function nextInDay(mat, L, D) { for (let i = 1; i <= ITEMS; i++) if (!isDone(mat, L, D, i)) return i; return null; }
function getContent(mat, L, D) { const c = window.CONTENT; return (c && c[mat] && c[mat][L] && c[mat][L][D - 1]) || null; }

function plan() {
  const done = loggedTotal();
  const left = Math.max(0, TOTAL_MIN - done);
  const daysLeft = Math.ceil(left / state.dailyMin);
  const todayLeft = Math.max(0, state.dailyMin - dayTotal(todayKey()));
  const finish = daysLeft === 0 ? new Date() : addDays(new Date(), todayLeft > 0 ? daysLeft - 1 : daysLeft);
  return { done, left, daysLeft, finish, pct: Math.min(100, (done / TOTAL_MIN) * 100) };
}
function streak() {
  let n = 0, d = new Date();
  if (dayTotal(dateKey(d)) <= 0) d = addDays(d, -1); // today not started yet doesn't break the streak
  while (dayTotal(dateKey(d)) > 0) { n++; d = addDays(d, -1); }
  return n;
}

/* ---------- toast / sheet ---------- */
let toastT;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 2200);
}
function openSheet(html, onClick) {
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grabber"></div>${html}</div>`;
  m.hidden = false;
  m.onclick = e => { if (e.target === m || e.target.closest('[data-sheet="cancel"]')) { closeSheet(); return; } onClick && onClick(e); };
}
function closeSheet() { const m = document.getElementById('modal'); m.hidden = true; m.innerHTML = ''; m.onclick = null; }

/* ---------- timer ---------- */
function startTimer(mat, quiet) {
  if (state.timer) stopTimer(true);
  state.timer = { mat, start: Date.now() };
  save(); render();
  if (!quiet) toast(`${matById(mat).name} timer started`);
}
function stopTimer(silent) {
  if (!state.timer) return;
  const min = (Date.now() - state.timer.start) / 60000;
  const mat = state.timer.mat;
  state.timer = null;
  if (min >= 0.05) addLog(todayKey(), mat, min);
  save();
  if (!silent) { render(); toast(`${matById(mat).name}: +${fmtMin(Math.max(1, min))}`); }
}
function renderTimerPill() {
  const pill = document.getElementById('timerPill');
  if (!state.timer) { pill.hidden = true; return; }
  const m = matById(state.timer.mat);
  pill.hidden = false;
  pill.innerHTML = `<span class="pulse" style="background:var(--${m.id})"></span>
    <span>${m.name}</span><span class="t">${fmtClock(Date.now() - state.timer.start)}</span>
    <button data-action="stop" aria-label="Stop timer">${ic('stop')} Stop</button>`;
}
setInterval(() => {
  if (!state.timer) return;
  const t = document.querySelector('#timerPill .t');
  if (t) t.textContent = fmtClock(Date.now() - state.timer.start);
  const m = matById(state.timer.mat);
  document.querySelectorAll(`[data-live="${m.id}"]`).forEach(el => { el.textContent = fmtShort(liveToday(m.id)); });
  document.querySelectorAll(`[data-liveclock]`).forEach(el => { el.textContent = fmtClock(Date.now() - state.timer.start); });
  const p = Math.min(1, liveToday(m.id) / targetToday(m));
  document.querySelectorAll(`[data-livebar="${m.id}"]`).forEach(b => { b.style.width = p * 100 + '%'; });
  document.querySelectorAll(`[data-ring="${m.id}"]`).forEach(arc => arc.setAttribute('stroke-dashoffset', arc.dataset.c * (1 - p)));
  const tot = MATS.reduce((s, x) => s + liveToday(x.id), 0);
  document.querySelectorAll('[data-livetotal]').forEach(lt => { lt.textContent = fmtShort(tot); });
  const rp = document.querySelector('[data-ringpct]'); if (rp) rp.textContent = Math.min(100, Math.round(tot / state.dailyMin * 100)) + '%';
}, 1000);

/* ---------- shared bits ---------- */
function avatarInner() {
  return state.photo
    ? `<img src="${state.photo}" alt="">`
    : esc((state.profile.name.trim()[0] || '?').toUpperCase());
}
function pageHead(eyebrow, title, avatar = true) {
  const n = state.profile.name;
  return `<header class="page-head"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1></div>
    ${avatar && n ? `<button class="avatar" data-action="tab" data-tab="profile" aria-label="Profile">${avatarInner()}</button>` : ''}</header>`;
}

/* profile photo: shrink to a 256px square JPEG so it fits comfortably in storage */
function handlePhoto(file) {
  if (!file || !file.type.startsWith('image/')) { toast('Please choose an image'); return; }
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const S = 256, c = document.createElement('canvas');
    c.width = c.height = S;
    const side = Math.min(img.width, img.height);
    c.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, S, S);
    URL.revokeObjectURL(url);
    state.photo = c.toDataURL('image/jpeg', 0.85);
    save(); closeSheet(); render(); toast('Profile photo updated');
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast('Could not read that image'); };
  img.src = url;
}
function ring(pct) {
  const r = 38, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 92 92" role="img" aria-label="${Math.round(pct)}% complete">
    <circle class="bg" cx="46" cy="46" r="${r}"/>
    <circle class="fg" cx="46" cy="46" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct / 100)}" transform="rotate(-90 46 46)"/>
    <text x="46" y="48" text-anchor="middle">${Math.round(pct)}%</text>
    <text class="lbl" x="46" y="62" text-anchor="middle">DONE</text></svg>`;
}
/* three materials at a glance: total time studied + items done in the current level */
function materialTrio(today = false) {
  const L = currentLevel();
  if (today) return `<div class="trio trio-rings">${MATS.map(m => {
    const cur = liveToday(m.id), tgt = targetToday(m), done = cur >= tgt - 0.5;
    const p = Math.min(1, cur / tgt), r = 26, c = 2 * Math.PI * r;
    return `<div>
      <svg class="mini-ring" viewBox="0 0 64 64" role="img" aria-label="${m.name}: ${fmtShort(cur)} of ${fmtShort(tgt)} today">
        <circle cx="32" cy="32" r="${r}" style="stroke:var(--${m.id}-soft)"/>
        <circle cx="32" cy="32" r="${r}" style="stroke:var(--${m.id})" class="arc" data-ring="${m.id}" data-c="${c}"
          stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p)}" transform="rotate(-90 32 32)"/>
        <text x="32" y="36.5" text-anchor="middle" data-live="${m.id}">${fmtShort(cur)}</text>
      </svg>
      <div class="k"><span class="sw" style="background:var(--${m.id})"></span>${m.name}</div>
      <div class="s">${done ? '<span class="done-tag">Goal done ✓</span>' : `of ${fmtShort(tgt)}`}</div></div>`;
  }).join('')}</div>`;
  return `<div class="trio">${MATS.map(m => {
    const c = countLevel(m.id, L);
    return `<div><div class="k"><span class="sw" style="background:var(--${m.id})"></span>${m.name}</div>
      <div class="v">${fmtShort(loggedMat(m.id))}</div>
      <div class="s">L${L} · ${c}/100 items</div>
      <div class="bar"><i style="width:${c}%;background:var(--${m.id})"></i></div></div>`;
  }).join('')}</div>`;
}

/* ---------- line chart: minutes studied per day, one line per material ---------- */
const charts = {};
const RANGES = [['7', '7D'], ['30', '30D'], ['all', 'All']];
function chartData(range) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let start;
  if (range === 'all') {
    start = parseKey(state.startDate);
    for (const k in state.log) { const d = parseKey(k); if (d < start) start = d; }
    if (start > addDays(today, -6)) start = addDays(today, -6);
  } else start = addDays(today, -(Number(range) - 1));
  const n = Math.round((today - start) / 86400000) + 1;
  const tk = todayKey();
  return Array.from({ length: n }, (_, i) => {
    const k = dateKey(addDays(start, i)), l = dayLog(k), row = { k };
    MATS.forEach(m => {
      let v = l[m.id] || 0;
      if (k === tk && state.timer && state.timer.mat === m.id) v += (Date.now() - state.timer.start) / 60000;
      row[m.id] = Math.round(v);
    });
    return row;
  });
}
function niceMax(v) {
  if (v <= 10) return 10;
  const steps = [10, 15, 20, 30, 40, 60, 90, 120, 180, 240, 300, 360, 480, 600];
  return steps.find(s => s >= v) || Math.ceil(v / 60) * 60;
}
function lineChart(id, title = 'Daily study', top = false) {
  const range = ui.range[id] || '7';
  const data = chartData(range);
  const W = 340, H = 168, pL = 32, pR = 8, pT = 8, pB = 22;
  const pw = W - pL - pR, ph = H - pT - pB;
  const max = niceMax(Math.max(0, ...data.flatMap(r => MATS.map(m => r[m.id]))));
  const n = data.length;
  const X = i => pL + (n === 1 ? pw / 2 : i * pw / (n - 1));
  const Y = v => pT + ph - (v / max) * ph;
  const ticks = [0, max / 2, max];
  const grid = ticks.map(t => `<line class="grid" x1="${pL}" x2="${W - pR}" y1="${Y(t)}" y2="${Y(t)}"/>
    <text class="axis-t" x="${pL - 6}" y="${Y(t) + 3}" text-anchor="end">${fmtShort(t)}</text>`).join('');
  const xi = n <= 7 ? data.map((_, i) => i) : [0, Math.floor((n - 1) / 2), n - 1];
  const xl = xi.map(i => {
    const d = parseKey(data[i].k);
    const lbl = n <= 7 ? ['Su','Mo','Tu','We','Th','Fr','Sa'][d.getDay()] : `${MON[d.getMonth()]} ${d.getDate()}`;
    const anchor = n <= 7 ? 'middle' : i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle';
    return `<text class="axis-t" x="${X(i)}" y="${H - 6}" text-anchor="${anchor}">${lbl}</text>`;
  }).join('');
  const lines = MATS.map(m => `<path class="ln" stroke="var(--${m.id})" d="${data.map((r, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(r[m.id]).toFixed(1)}`).join(' ')}"/>`).join('');
  const pts = MATS.map(m => `<circle class="pt" data-m="${m.id}" r="4.5" fill="var(--${m.id})" cx="0" cy="0"/>`).join('');
  charts[id] = { data, X, Y, W, pL, pR };
  const totals = Object.fromEntries(MATS.map(m => [m.id, data.reduce((s, r) => s + r[m.id], 0)]));
  const any = MATS.some(m => totals[m.id] > 0);
  return `
    <div class="chart-head" ${top ? 'style="margin-top:0"' : ''}>${top ? `<h2 style="margin:0;font-size:18px;letter-spacing:-0.02em">${title}</h2>` : `<h3>${title}</h3>`}
      <div class="range" role="group" aria-label="Chart range">${RANGES.map(([v, l]) => `<button class="${v === range ? 'on' : ''}" data-action="range" data-chart="${id}" data-v="${v}">${l}</button>`).join('')}</div></div>
    <div class="legend-row">${MATS.map(m => `<span><i style="background:var(--${m.id})"></i>${m.name} <b>${fmtShort(totals[m.id])}</b></span>`).join('')}</div>
    <div class="chart-wrap" data-chart="${id}">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Minutes studied per day for Reading, Listening and Conversation">
        ${grid}${xl}${lines}
        <line class="cross" x1="0" x2="0" y1="${pT}" y2="${pT + ph}"/>${pts}
        <rect x="${pL}" y="0" width="${pw}" height="${H}" fill="transparent"/>
      </svg>
      <div class="chart-tip"></div>
    </div>
    ${any ? '' : '<div class="chart-empty">No study time yet. Start a timer and your lines will grow here.</div>'}
    <details class="tbl"><summary>View as table</summary>
      <table><tr><th>Date</th>${MATS.map(m => `<th>${m.name}</th>`).join('')}</tr>
      ${data.slice().reverse().filter(r => MATS.some(m => r[m.id])).map(r => `<tr><td>${fmtDate(parseKey(r.k)).replace(/, \d{4}$/, '')}</td>${MATS.map(m => `<td>${fmtShort(r[m.id])}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="4" class="muted">No entries</td></tr>`}
      </table></details>`;
}
function bindChart(wrap) {
  const c = charts[wrap.dataset.chart];
  if (!c) return;
  const svg = wrap.querySelector('svg'), tip = wrap.querySelector('.chart-tip'), cross = wrap.querySelector('.cross');
  const show = e => {
    const r = svg.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width * c.W;
    let idx = 0, best = Infinity;
    c.data.forEach((_, i) => { const dx = Math.abs(c.X(i) - px); if (dx < best) { best = dx; idx = i; } });
    const row = c.data[idx], x = c.X(idx);
    cross.setAttribute('x1', x); cross.setAttribute('x2', x);
    wrap.querySelectorAll('.pt').forEach(p => { p.setAttribute('cx', x); p.setAttribute('cy', c.Y(row[p.dataset.m])); });
    const total = MATS.reduce((s, m) => s + row[m.id], 0);
    tip.innerHTML = `<div class="d">${fmtDay(parseKey(row.k))}</div>
      ${MATS.map(m => `<div class="r"><i style="background:var(--${m.id})"></i>${m.name}<b>${fmtShort(row[m.id])}</b></div>`).join('')}
      <div class="t">Total<b>${fmtShort(total)}</b></div>`;
    const sx = x / c.W * r.width, tw = tip.offsetWidth;
    tip.style.left = Math.min(Math.max(0, sx + 12 + tw > r.width ? sx - tw - 12 : sx + 12), r.width - tw) + 'px';
    wrap.classList.add('hover');
  };
  wrap.addEventListener('pointermove', show);
  wrap.addEventListener('pointerdown', show);
  wrap.addEventListener('pointerleave', () => wrap.classList.remove('hover'));
}

/* today's whole day as one line: three segments sized by each material's share
   of the daily time (1 : 4 : 1), each filling as you study */
function todayLine() {
  const tot = MATS.reduce((s, m) => s + liveToday(m.id), 0);
  const pct = Math.min(100, Math.round(tot / state.dailyMin * 100));
  return `<div class="day-line">
    <div class="row" style="align-items:flex-end">
      <div class="grow"><div class="k">Studied today</div>
        <div class="big"><span data-livetotal>${fmtShort(tot)}</span> <span class="muted">/ ${fmtShort(state.dailyMin)}</span></div></div>
      <div class="pct" data-ringpct>${pct}%</div>
    </div>
    <div class="segs" role="img" aria-label="Today: ${MATS.map(m => `${m.name} ${fmtShort(liveToday(m.id))} of ${fmtShort(targetToday(m))}`).join(', ')}">
      ${MATS.map(m => `<div class="seg-t" style="flex:${m.perDay};background:var(--${m.id}-soft)"><i data-livebar="${m.id}" style="width:${Math.min(100, liveToday(m.id) / targetToday(m) * 100)}%;background:var(--${m.id})"></i></div>`).join('')}
    </div>
    <div class="segs-l">${MATS.map(m => `<span style="flex:${m.perDay}">${m.short}</span>`).join('')}</div>
    <div class="small muted row" style="gap:6px;margin-top:6px">${ic('lock')} Daily time locked at ${fmtShort(state.dailyMin)}</div>
  </div>`;
}

/* today's three rings (Activity style): outer Reading, middle Listening, inner Conversation */
function todayRings() {
  const R = [40, 30.5, 21], parts = MATS.map(m => Math.min(1, liveToday(m.id) / targetToday(m)));
  const total = MATS.reduce((s, m) => s + liveToday(m.id), 0);
  const pct = Math.min(100, Math.round(total / state.dailyMin * 100));
  return `<svg class="ring rings" viewBox="0 0 96 96" role="img" aria-label="Today: ${MATS.map((m, i) => `${m.name} ${Math.round(parts[i] * 100)}%`).join(', ')}">
    ${MATS.map((m, i) => {
      const c = 2 * Math.PI * R[i];
      return `<circle cx="48" cy="48" r="${R[i]}" style="stroke:var(--${m.id}-soft)" class="trk"/>
        <circle cx="48" cy="48" r="${R[i]}" style="stroke:var(--${m.id})" class="arc" data-ring="${m.id}" data-c="${c}"
          stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - parts[i])}" transform="rotate(-90 48 48)"/>`;
    }).join('')}
    <text x="48" y="52" text-anchor="middle" class="rings-t" data-ringpct>${pct}%</text></svg>`;
}

const quote = () => `<div class="quote"><b>“Take the time but complete the task”</b>Promise on Court Paper</div>`;

/* ---------- setup ---------- */
function viewSetup() {
  const v = ui.setupMin;
  const days = Math.ceil(TOTAL_MIN / v);
  return `
    <div class="welcome">
      <img class="logo" src="icon.svg" alt="">
      <h1>English Speaking</h1>
      <p>AJ Classes · Learn &amp; Grow Together</p>
    </div>
    <div class="card">
      <div class="field"><label for="f-name">Full name</label><input id="f-name" autocomplete="name" placeholder="Your name"></div>
      <div class="field"><label for="f-email">Recovery email</label><input id="f-email" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"></div>
      <div class="small muted">Batch ${esc(state.profile.batch)} · Roll ${esc(state.profile.roll)} · <a href="#" data-action="logout">Not you?</a></div>
    </div>
    <div class="card">
      <div class="card-title"><span class="chip-ic blue">${ic('clock')}</span><div><h2>Daily study time</h2><div class="small muted">How much time can you give every day?</div></div></div>
      <div class="presets" id="presets">${PRESETS.map(p => `<button type="button" data-action="setupPreset" data-v="${p}" class="${v === p ? 'on' : ''}">${fmtShort(p)}<small>${Math.ceil(TOTAL_MIN / p)} days</small></button>`).join('')}</div>
      <div class="split">${MATS.map(m => `<div class="${m.id}"><div class="v">${fmtShort(v * matShare(m))}</div><div class="k">${m.name}</div></div>`).join('')}</div>
      <p class="small muted" style="margin:12px 2px 14px">You'll finish the course in <b style="color:var(--text)">${days} days</b> (about ${monthsText(days)}), on <b style="color:var(--text)">${fmtDate(addDays(new Date(), days - 1))}</b>.</p>
      <div class="notice">${ic('lock')}<span>Choose carefully. Daily time is locked once you start. To change it later you must reset all progress.</span></div>
    </div>
    <button class="btn primary lg block" data-action="finishSetup">Start my course</button>
    <div style="height:12px"></div>`;
}

/* ---------- today ---------- */
function viewHome() {
  if (!state.setupDone) return viewSetup();
  const pl = plan();
  const tk = todayKey();
  const att = state.attendance[tk];
  const name = state.profile.name.split(' ')[0];
  const todayDone = dayTotal(tk);
  const nrm = nextItem('rm');
  const st = streak();

  const tasks = MATS.map(m => {
    const tgt = targetToday(m), cur = liveToday(m.id);
    const pct = Math.min(100, cur / tgt * 100);
    const running = state.timer && state.timer.mat === m.id;
    const n = nextItem(m.id);
    const reached = cur >= tgt - 0.5;
    const readable = n && getContent(m.id, n.L, n.D);
    return `<div class="task">
      <div class="task-head">
        <span class="chip-ic ${m.id}">${ic(m.icon)}</span>
        <div class="grow">
          <div class="task-name">${m.name}</div>
          <div class="task-sub">${reached ? `<span class="done-tag">Today's goal done ✓</span>` : n ? `Level ${n.L} · Day ${pad(n.D)} · #${pad(n.I)}` : `Level ${currentLevel()} complete ✓`}</div>
        </div>
        <div class="task-mins"><span data-live="${m.id}">${fmtShort(cur)}</span><small>of ${fmtShort(tgt)}</small></div>
      </div>
      <div class="bar"><i data-livebar="${m.id}" style="width:${pct}%;background:var(--${m.id})"></i></div>
      <div class="task-actions">
        ${readable
          ? `<button class="btn fill ${m.id} grow" data-action="openReader" data-mat="${m.id}" data-l="${n.L}" data-d="${n.D}">${ic(m.id === 'lm' ? 'headphones' : 'book')} ${m.id === 'lm' ? 'Listen' : 'Read'} Day ${pad(n.D)}</button>`
          : running
            ? `<button class="btn fill ${m.id} grow" data-action="stop">${ic('stop')} Stop</button>`
            : `<button class="btn fill ${m.id} grow" data-action="start" data-mat="${m.id}">${ic('play')} Start timer</button>`}
        ${readable ? '' : n ? `<button class="btn soft-${m.id}" data-action="tickNext" data-mat="${m.id}" aria-label="Mark #${pad(n.I)} done">${ic('check')} #${pad(n.I)}</button>` : ''}
        <button class="btn icon ghost" data-action="addMin" data-mat="${m.id}" aria-label="Add minutes manually">${ic('plus')}</button>
      </div>
    </div>`;
  }).join('');

  return `
    ${pageHead(fmtDay(new Date()), 'Today')}
    <section class="card hero">
      ${(() => {
        const L = currentLevel();
        if (levelComplete(L)) return `<span class="pill green">Level ${L} complete · Level ${L + 1} coming soon</span>`;
        const days = MATS.map(m => nextItem(m.id)).filter(x => x && x.L === L).map(x => x.D);
        return `<span class="pill amber">Level ${L} · Day ${pad(Math.min(...days))} of ${DAYS}</span>`;
      })()}
      <h2>${greeting()}, ${esc(name)}</h2>
      <div class="sub">${pl.daysLeft ? `${fmtShort(pl.left)} left · finish by ${fmtDate(pl.finish)}` : 'Course complete. Well done!'}</div>
      ${todayLine()}
      ${materialTrio(true)}
    </section>

    <div class="stats3">
      <div class="tile"><div class="k">Today</div><div class="v" data-livetotal>${fmtShort(MATS.reduce((s, m) => s + liveToday(m.id), 0))}</div><div class="s" style="color:var(--primary)">of ${fmtShort(state.dailyMin)}</div></div>
      <div class="tile"><div class="k">Days left</div><div class="v">${pl.daysLeft}</div><div class="s" style="color:var(--lm)">at ${fmtShort(state.dailyMin)}/day</div></div>
      <div class="tile"><div class="k">Streak</div><div class="v">${st}</div><div class="s" style="color:var(--success)">day${st === 1 ? '' : 's'} in a row</div></div>
    </div>

    <section class="card">
      <div class="card-title"><h2>Today's plan</h2><span class="aside"><span data-livetotal>${fmtShort(MATS.reduce((s, m) => s + liveToday(m.id), 0))}</span> / ${fmtShort(state.dailyMin)}</span></div>
      ${tasks}
    </section>

    <section class="list">
      <label class="li">
        <span class="chip-ic ${att === 'p' ? 'green' : att === 'a' ? 'red' : 'blue'}">${ic('calendar')}</span>
        <span class="grow"><span class="lbl" style="display:block">Attended class today</span><span class="small muted">${att === 'a' ? 'Marked absent' : att === 'p' ? 'Marked present' : 'Not marked yet'}</span></span>
        <span class="switch"><input type="checkbox" id="attToggle" ${att === 'p' ? 'checked' : ''} aria-label="Attended class today"><span></span></span>
      </label>
    </section>
    ${quote()}`;
}

/* ---------- tracker ---------- */
function viewTracker() {
  const mat = matById(ui.trackMat);
  const n = nextItem(mat.id);
  if (ui.trackLevel == null) ui.trackLevel = currentLevel();
  const L = ui.trackLevel;

  const levels = Array.from({ length: LEVELS }, (_, i) => {
    const l = i + 1, open = levelUnlocked(l);
    return `<button class="${l === L ? 'on' : ''} ${open ? '' : 'locked'}" data-action="level" data-l="${l}" aria-label="Level ${l}${open ? '' : ', locked'}">
      ${open ? `L${l}` : ic('lock')}<small>${open ? `${countLevelAll(l)}/${LEVEL_ITEMS}` : `Level ${l}`}</small></button>`;
  }).join('');
  const levelPicker = `<div class="levels">${levels}</div>`;

  if (!levelUnlocked(L)) {
    const prev = L - 1, prevDone = countLevelAll(prev);
    const ready = levelComplete(prev);
    return `
      ${pageHead(`Level ${L}`, 'Tracker')}
      ${levelPicker}
      <section class="card mt locked-card">
        <span class="chip-ic amber lock-ic">${ic('lock')}</span>
        <h2>Level ${L} is locked</h2>
        ${ready
          ? `<p class="muted">You finished Level ${prev}. The Level ${L} programme hasn't been added yet. It will open here as soon as it's ready.</p>`
          : `<p class="muted">Complete every Reading, Listening and Conversation item in Level ${prev} to unlock it.</p>
             <div class="bar mt"><i style="width:${prevDone / LEVEL_ITEMS * 100}%;background:var(--brand)"></i></div>
             <div class="small muted mt-s">Level ${prev}: ${prevDone} of ${LEVEL_ITEMS} done</div>
             <button class="btn primary block mt" data-action="level" data-l="${prev}">Continue Level ${prev}</button>`}
      </section>`;
  }

  const lvDone = countLevel(mat.id, L);
  const rows = Array.from({ length: DAYS }, (_, i) => {
    const d = i + 1, c = countDay(mat.id, L, d);
    const dots = Array.from({ length: ITEMS }, (_, j) => {
      const it = j + 1, on = isDone(mat.id, L, d, it);
      const nx = n && n.L === L && n.D === d && n.I === it;
      return `<button class="dot ${mat.id} ${on ? 'on' : ''} ${nx ? 'next' : ''}" data-action="tick" data-d="${d}" data-i="${it}" aria-pressed="${on}" aria-label="Day ${d} item ${it}">${pad(it)}</button>`;
    }).join('');
    const has = getContent(mat.id, L, d);
    return `<div class="day ${c === ITEMS ? 'complete' : ''}">
      <div class="day-top"><b>Day ${pad(d)}</b><span class="cnt">${c === ITEMS ? 'Complete ✓' : `${c}/10`}</span>
        <span class="grow"></span>
        ${has ? `<button class="btn sm soft-${mat.id}" data-action="openReader" data-mat="${mat.id}" data-l="${L}" data-d="${d}">${ic(mat.id === 'lm' ? 'headphones' : 'book')} ${mat.id === 'lm' ? 'Listen' : 'Read'}</button>` : ''}</div>
      <div class="dots">${dots}</div></div>`;
  }).join('');

  return `
    ${pageHead(`Level ${L} · ${countLevelAll(L)} of ${LEVEL_ITEMS} done`, 'Tracker')}
    ${levelPicker}
    <div class="seg mt">${MATS.map(m => `<button class="${m.id === mat.id ? 'on' : ''}" data-action="mat" data-mat="${m.id}">${m.name}</button>`).join('')}</div>
    <section class="card mt">
      <div class="task-head">
        <span class="chip-ic ${mat.id}">${ic(mat.icon)}</span>
        <div class="grow"><div class="task-name">${mat.name} · ${lvDone} of 100 done</div><div class="task-sub">${fmtShort(loggedMat(mat.id))} studied · ${fmtShort(targetToday(mat))}/day</div></div>
        ${lvDone === 100 ? `<span class="pill green plain">Done</span>` : ''}
      </div>
      <div class="bar mt"><i style="width:${lvDone}%;background:var(--${mat.id})"></i></div>
    </section>
    <section class="card">
      <div class="card-title"><h2>Level ${L} · ${mat.name}</h2><span class="aside">Tap to tick</span></div>
      ${rows}
    </section>`;
}

/* ---------- reader ---------- */
function viewReader() {
  const { mat, L, D } = ui.read;
  const m = matById(mat);
  const c = getContent(mat, L, D);
  if (c && c.yt) return viewListen(m, c, L, D);
  const cnt = countDay(mat, L, D);
  const nx = nextInDay(mat, L, D);
  const running = state.timer && state.timer.mat === mat;
  const dots = Array.from({ length: ITEMS }, (_, j) => {
    const it = j + 1, on = isDone(mat, L, D, it);
    return `<button class="dot ${mat} ${on ? 'on' : ''} ${it === nx ? 'next' : ''}" data-action="rtick" data-i="${it}" aria-pressed="${on}" aria-label="Read ${it}">${pad(it)}</button>`;
  }).join('');
  const hasPrev = D > 1 || L > 1;
  const hasNext = !!getContent(mat, D < DAYS ? L : L + 1, D < DAYS ? D + 1 : 1);
  return `
    <div class="reader-bar">
      <button class="btn icon ghost" data-action="closeReader" aria-label="Back">${ic('left')}</button>
      <div class="title">Level ${L} · Day ${pad(D)}</div>
      <button class="btn sm ghost" data-action="font" data-v="-1" aria-label="Smaller text">A−</button>
      <button class="btn sm ghost" data-action="font" data-v="1" aria-label="Larger text">A+</button>
    </div>
    <article class="card story" style="font-size:${state.fontSize}px">
      <div class="row" style="margin-bottom:12px"><span class="pill green plain" style="font-size:12.5px">${m.full}</span>
        <span class="grow"></span><span class="small muted row" style="gap:5px">${ic('clock')} <span ${running ? 'data-liveclock' : ''}>${running ? fmtClock(Date.now() - state.timer.start) : 'Paused'}</span></span></div>
      ${c ? c.text.map(p => `<p>${esc(p)}</p>`).join('') : '<p class="muted">This day has not been added yet.</p>'}
      ${c && c.moral ? `<p class="moral">${esc(c.moral)}</p>` : ''}
      ${c && c.note ? `<p class="note">${esc(c.note)}</p>` : ''}
    </article>
    <div class="row" style="margin-bottom:14px">
      <button class="btn ghost grow" data-action="readNav" data-v="-1" ${hasPrev ? '' : 'disabled'}>${ic('left')} Previous day</button>
      <button class="btn ghost grow" data-action="readNav" data-v="1" ${hasNext ? '' : 'disabled'}>Next day ${ic('right')}</button>
    </div>
    <div class="read-dock">
      <div class="row between small"><b>Read ${cnt} of 10 times</b>
        ${running ? `<button class="btn sm ghost" data-action="stopStay">${ic('stop')} Pause timer</button>`
                  : `<button class="btn sm ghost" data-action="start" data-mat="${mat}">${ic('play')} Start timer</button>`}</div>
      <div class="dots mt">${dots}</div>
      ${nx ? `<button class="btn fill ${mat} lg block mt" data-action="readDone">${ic('check')} I've read it once · #${pad(nx)}</button>`
           : `<div class="complete-box mt">Day ${pad(D)} complete. All 10 reads done!</div>
              <button class="btn wa lg block mt" data-action="shareDay">${ic('wa')} Share on WhatsApp status</button>`}
    </div>`;
}
/* ---------- listening player ----------
   Each day is practised 10 times: rounds 1-4 Listening, 5-8 Imitation,
   9-10 Shadowing. The YouTube player lives in #ytWrap, outside #view, so
   re-rendering the page never reloads the video; it is placed over #ytSlot. */
const STAGES = [
  { id: 'listen', name: 'Listening', from: 1, to: 4, icon: 'headphones',
    tip: 'Just listen carefully. Don\'t speak. Try to catch every word and the way it is said.' },
  { id: 'imitate', name: 'Imitation', from: 5, to: 8, icon: 'repeat',
    tip: 'Listen to a few words, pause, say them out loud yourself, then resume. Turn on Auto-pause to stop after every few seconds.' },
  { id: 'shadow', name: 'Shadowing', from: 9, to: 10, icon: 'mic',
    tip: 'Speak along with the speaker at the same time, copying the speed, stress and tone. Don\'t pause.' },
];
const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
const curRate = () => (SPEEDS.includes(state.ytRate) ? state.ytRate : 1);
const rateLabel = v => (v < 1 ? 'slow' : v > 1 ? 'fast' : 'normal');
function setRate(v, fromPlayer) {
  v = SPEEDS.includes(v) ? v : 1;
  if (state.ytRate !== v) { state.ytRate = v; save(); }
  if (!fromPlayer && yt.ready) yt.player.setPlaybackRate(v);
  document.querySelectorAll('.yt-speed button').forEach(b => { const on = Number(b.dataset.v) === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  const val = document.getElementById('ytRateVal'), txt = document.getElementById('ytRateTxt');
  if (val) val.textContent = `${v}×`; if (txt) txt.textContent = rateLabel(v);
  if (ytPlaying()) ytAutoArm();
}
const stageOf = i => STAGES.find(s => i >= s.from && i <= s.to) || STAGES[0];
const yt = { player: null, ready: false, apiP: null, vid: null, autoT: null, segStart: 0, tick: null };
if (!('autoPause' in ui)) ui.autoPause = 0;

function viewListen(m, c, L, D) {
  const mat = m.id;
  const cnt = countDay(mat, L, D), nx = nextInDay(mat, L, D);
  const running = state.timer && state.timer.mat === mat;
  const st = stageOf(nx || ITEMS);
  const dots = STAGES.map(sg => `<div class="stage-dots"><div class="stage-lbl ${nx && st.id === sg.id ? 'on' : ''}">${ic(sg.icon)} ${sg.name} <span class="muted">${sg.to - sg.from + 1}×</span></div><div class="dots">${
    Array.from({ length: sg.to - sg.from + 1 }, (_, j) => {
      const it = sg.from + j, on = isDone(mat, L, D, it);
      return `<button class="dot ${mat} ${on ? 'on' : ''} ${it === nx ? 'next' : ''}" data-action="rtick" data-i="${it}" aria-pressed="${on}" aria-label="${sg.name} round ${it}">${pad(it)}</button>`;
    }).join('')}</div></div>`).join('');
  const hasPrev = D > 1 || L > 1;
  const hasNext = !!getContent(mat, D < DAYS ? L : L + 1, D < DAYS ? D + 1 : 1);
  const rate = curRate();
  return `
    <div class="reader-bar">
      <button class="btn icon ghost" data-action="closeReader" aria-label="Back">${ic('left')}</button>
      <div class="title">Level ${L} · Day ${pad(D)}</div>
      <span class="small muted row" style="gap:5px;min-width:64px;justify-content:flex-end">${ic('clock')} <span ${running ? 'data-liveclock' : ''}>${running ? fmtClock(Date.now() - state.timer.start) : 'Paused'}</span></span>
    </div>
    <div id="ytSlot" class="yt-slot" aria-hidden="true"></div>
    <section class="card yt-ctrl">
      <input type="range" id="ytSeek" class="yt-seek" min="0" max="1000" value="0" aria-label="Video position">
      <div class="row between small muted"><span id="ytCur">0:00</span><span id="ytDur">0:00</span></div>
      <div class="yt-btns">
        <button class="btn icon ghost" data-action="ytSkip" data-v="-5" aria-label="Back 5 seconds">${ic('back')}<small>5</small></button>
        <button class="btn icon ghost" data-action="ytRepeat" aria-label="Repeat the last part">${ic('repeat')}</button>
        <button class="btn icon fill lm yt-play" data-action="ytToggle" aria-label="Play or pause" id="ytPlayBtn">${ic('play')}</button>
        <button class="btn icon ghost" data-action="ytSkip" data-v="5" aria-label="Forward 5 seconds">${ic('fwd')}<small>5</small></button>
      </div>
      <div class="yt-rate">
        <div class="row between small"><b>Playback speed</b><span><b id="ytRateVal">${rate}×</b> <span class="muted" id="ytRateTxt">${rateLabel(rate)}</span></span></div>
        <div class="seg yt-speed" role="group" aria-label="Playback speed">${SPEEDS.map(v => `<button class="${rate === v ? 'on' : ''}" data-action="ytRate" data-v="${v}" aria-pressed="${rate === v}">${v}×</button>`).join('')}</div>
        <div class="row between yt-rate-ends"><span>${ic('left')} Slower</span><span>Faster ${ic('right')}</span></div>
      </div>
      ${st.id === 'imitate' ? `<div class="row yt-auto"><span class="small grow"><b>Auto-pause</b> after every</span>
        <div class="seg">${[0, 3, 5, 8].map(v => `<button class="${ui.autoPause === v ? 'on' : ''}" data-action="ytAuto" data-v="${v}">${v ? v + 's' : 'Off'}</button>`).join('')}</div></div>` : ''}
    </section>
    ${nx ? `<section class="card stage-card ${st.id}">
      <div class="row" style="gap:10px"><span class="chip-ic lm">${ic(st.icon)}</span>
        <div class="grow"><b>Round ${nx} of 10 · ${st.name}</b><div class="small muted">${st.name} ${nx - st.from + 1} of ${st.to - st.from + 1}</div></div></div>
      <p class="small" style="margin:10px 0 0">${st.tip}</p>
    </section>` : ''}
    <div class="row" style="margin-bottom:14px">
      <button class="btn ghost grow" data-action="readNav" data-v="-1" ${hasPrev ? '' : 'disabled'}>${ic('left')} Previous day</button>
      <button class="btn ghost grow" data-action="readNav" data-v="1" ${hasNext ? '' : 'disabled'}>Next day ${ic('right')}</button>
    </div>
    <div class="read-dock flat">
      <div class="row between small"><b>Done ${cnt} of 10 times</b>
        ${running ? `<button class="btn sm ghost" data-action="stopStay">${ic('stop')} Pause timer</button>`
                  : `<button class="btn sm ghost" data-action="start" data-mat="${mat}">${ic('play')} Start timer</button>`}</div>
      <div class="mt">${dots}</div>
      ${nx ? `<button class="btn fill ${mat} lg block mt" data-action="readDone">${ic('check')} ${st.name} done · #${pad(nx)}</button>`
           : `<div class="complete-box mt">Day ${pad(D)} complete. All 10 rounds done!</div>
              <button class="btn wa lg block mt" data-action="shareDay">${ic('wa')} Share on WhatsApp status</button>`}
    </div>`;
}

function ytApi() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (!yt.apiP) yt.apiP = new Promise(res => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (prev) prev(); res(); };
    const sc = document.createElement('script');
    sc.src = 'https://www.youtube.com/iframe_api';
    sc.onerror = () => { yt.apiP = null; toast('Video could not load. Check your internet.'); };
    document.head.appendChild(sc);
  });
  return yt.apiP;
}
const fmtT = t => { t = Math.max(0, Math.floor(t || 0)); return `${Math.floor(t / 60)}:${pad(t % 60)}`; };
function ytPlaying() { return yt.ready && yt.player.getPlayerState && yt.player.getPlayerState() === 1; }
function ytUi() {
  const b = document.getElementById('ytPlayBtn');
  if (b) b.innerHTML = ic(ytPlaying() ? 'pause' : 'play');
  if (!yt.ready) return;
  const cur = yt.player.getCurrentTime() || 0, dur = yt.player.getDuration() || 0;
  const sk = document.getElementById('ytSeek');
  if (sk && !sk.matches(':active')) sk.value = dur ? Math.round(cur / dur * 1000) : 0;
  const c = document.getElementById('ytCur'), d = document.getElementById('ytDur');
  if (c) c.textContent = fmtT(cur); if (d) d.textContent = fmtT(dur);
}
function ytPlace() {
  const wrap = document.getElementById('ytWrap'), slot = document.getElementById('ytSlot');
  if (!wrap) return;
  if (!slot) { wrap.hidden = true; return; }
  const r = slot.getBoundingClientRect();
  Object.assign(wrap.style, { top: `${r.top + window.scrollY}px`, left: `${r.left + window.scrollX}px`, width: `${r.width}px`, height: `${r.height}px` });
  wrap.hidden = false;
}
// YouTube can ignore a speed set right as playback starts, so check again shortly after
function ytApplyRate() {
  [0, 400, 1200].forEach(ms => setTimeout(() => {
    if (yt.ready && yt.player.getPlaybackRate && yt.player.getPlaybackRate() !== curRate()) yt.player.setPlaybackRate(curRate());
  }, ms));
}
function ytAutoClear() { clearTimeout(yt.autoT); yt.autoT = null; }
function ytAutoArm() {
  ytAutoClear();
  const n = ui.autoPause, st = ui.read && stageOf(nextInDay(ui.read.mat, ui.read.L, ui.read.D) || ITEMS);
  if (!n || !st || st.id !== 'imitate') return;
  yt.autoT = setTimeout(() => { if (ytPlaying()) { yt.player.pauseVideo(); toast('Now say it out loud, then press play'); } }, n * 1000 / curRate());
}
function ytOnState(e) {
  if (e.data === 1) {
    yt.playAt = Date.now();
    ytApplyRate();
    yt.segStart = yt.player.getCurrentTime(); ytAutoArm();
  }
  else ytAutoClear();
  if (e.data === 0 && ui.read) {
    // finished the video: count this round
    const { mat, L, D } = ui.read, i = nextInDay(mat, L, D);
    if (i) {
      state.items[itemKey(mat, L, D, i)] = true; save();
      const nxt = nextInDay(mat, L, D);
      const y = window.scrollY; render(); window.scrollTo(0, y);
      toast(nxt ? `Round ${i} done. Next: ${stageOf(nxt).name} (#${pad(nxt)})` : `Day ${pad(D)} complete. Great work!`);
      if (!nxt) dayDoneSheet(mat, L, D);
      yt.player.seekTo(0, true); yt.player.pauseVideo();
    }
  }
  ytUi();
}
// keep the player in step with the page after every render
function syncYt() {
  const c = ui.tab === 'reader' && ui.read && getContent(ui.read.mat, ui.read.L, ui.read.D);
  const wrap = document.getElementById('ytWrap');
  if (!c || !c.yt) {
    if (wrap) wrap.hidden = true;
    if (yt.ready && ytPlaying()) yt.player.pauseVideo();
    clearInterval(yt.tick); yt.tick = null; ytAutoClear();
    return;
  }
  ytPlace();
  if (!yt.tick) yt.tick = setInterval(() => { ytUi(); ytPlace(); }, 300);
  const seek = document.getElementById('ytSeek');
  if (seek) seek.addEventListener('input', () => {
    if (!yt.ready) return;
    const dur = yt.player.getDuration() || 0;
    yt.player.seekTo(dur * seek.value / 1000, true); yt.segStart = dur * seek.value / 1000;
  });
  if (yt.vid === c.yt) { ytUi(); return; }
  yt.vid = c.yt;
  ytApi().then(() => {
    if (yt.vid !== c.yt) return;
    if (yt.player && yt.ready) { yt.player.cueVideoById(c.yt); yt.player.setPlaybackRate(curRate()); return; }
    if (yt.player) return;
    yt.player = new YT.Player('ytPlayer', {
      videoId: c.yt,
      host: 'https://www.youtube-nocookie.com',
      playerVars: { playsinline: 1, rel: 0, modestbranding: 1, controls: 1, fs: 1 },
      events: {
        onReady: () => { yt.ready = true; yt.player.setPlaybackRate(curRate()); if (yt.vid !== c.yt) yt.player.cueVideoById(yt.vid); ytUi(); },
        onStateChange: ytOnState,
        // a change made in YouTube's own menu; ignore the player's start-up reset
        onPlaybackRateChange: e => { if (ytPlaying() && Date.now() - (yt.playAt || 0) > 2000) setRate(e.data, true); },
      },
    });
  });
}
window.addEventListener('resize', () => { if (ui.tab === 'reader') ytPlace(); });

/* ---------- share a finished day on WhatsApp ----------
   Picture for each day: app/share/<material>-day-01.jpg ... -day-10.jpg
   (e.g. share/listening-day-03.jpg). If the picture is missing, only the
   text and the app link are shared. */
const shareImg = (mat, D) => `share/${matById(mat).name.toLowerCase()}-day-${pad(D)}.jpg`;
function shareText(mat, L, D) {
  const m = matById(mat), icon = { listening: '🎧', reading: '📖', conversation: '🗣️' }[m.name.toLowerCase()] || '✅';
  return `${icon} ${m.full} – Day ${pad(D)} Complete ✅\n` +
    `10 Days Challenge: Day ${pad(D)} of 10 done 💪\n` +
    `Level ${L} · AJ Classes English Speaking\n` +
    `Practice with me 👉 ${location.origin}/`;
}
// the poster is fetched as soon as the sheet opens, so the tap shares at once
const shareFiles = {};
function shareFile(mat, D) {
  const url = shareImg(mat, D);
  if (!shareFiles[url]) shareFiles[url] = fetch(url).then(async r => {
    if (!r.ok || !(r.headers.get('content-type') || '').startsWith('image/')) return null;
    const b = await r.blob();
    return new File([b], `day-${pad(D)}-complete.jpg`, { type: b.type || 'image/jpeg' });
  }).catch(() => { delete shareFiles[url]; return null; });
  return shareFiles[url];
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {}
  try {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
  } catch (e) { return false; }
}
async function shareDay(mat, L, D) {
  const text = shareText(mat, L, D);
  // WhatsApp status sometimes drops the caption, so it is also on the clipboard
  const copied = copyText(text);
  const file = await shareFile(mat, D);
  try {
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], text });
      if (await copied) toast('Caption copied. If it is missing, long-press and Paste.');
      return;
    }
    if (!file && navigator.share) { await navigator.share({ text }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  // no share sheet (desktop): save the picture and open WhatsApp with the text
  if (file) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Poster saved and caption copied. Add them to your WhatsApp status.');
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}
function dayDoneSheet(mat, L, D) {
  shareFile(mat, D);
  const text = shareText(mat, L, D);
  openSheet(`
    <div style="text-align:center">
      <img src="${shareImg(mat, D)}" alt="" class="share-preview" onerror="this.remove()">
      <h3>Day ${pad(D)} complete! 🎉</h3>
      <div class="small muted">Your poster and caption are ready. One tap to post on WhatsApp status.</div>
    </div>
    <div class="share-caption mt">${esc(text).replace(/\n/g, '<br>')}</div>
    <div class="row mt">
      <button class="btn ghost grow" data-sheet="copy">Copy caption</button>
      <button class="btn wa grow" data-sheet="share">${ic('wa')} Post to WhatsApp</button>
    </div>
    <button class="btn ghost block mt" data-sheet="cancel">Later</button>`, e => {
      if (e.target.closest('[data-sheet="share"]')) { shareDay(mat, L, D); closeSheet(); }
      else if (e.target.closest('[data-sheet="copy"]')) copyText(text).then(ok => toast(ok ? 'Caption copied.' : 'Could not copy.'));
    });
}

function openReader(mat, L, D) {
  ui.read = { mat, L, D };
  ui.tab = 'reader';
  if (!state.timer) startTimer(mat, true); else render();
  window.scrollTo(0, 0);
}

/* ---------- attendance ---------- */
function viewAttendance() {
  const now = new Date();
  if (ui.calY == null) { ui.calY = now.getFullYear(); ui.calM = now.getMonth(); }
  const y = ui.calY, mo = ui.calM;
  const first = new Date(y, mo, 1);
  const daysIn = new Date(y, mo + 1, 0).getDate();
  const offset = (first.getDay() + 1) % 7;
  const tk = todayKey();

  let cells = WD.map(w => `<div class="wd">${w}</div>`).join('');
  for (let i = 0; i < offset; i++) cells += '<div></div>';
  let p = 0, a = 0, study = 0, studyMin = 0;
  for (let d = 1; d <= daysIn; d++) {
    const k = dateKey(new Date(y, mo, d));
    const st = state.attendance[k];
    const mins = dayTotal(k);
    if (st === 'p') p++; if (st === 'a') a++;
    if (mins > 0) { study++; studyMin += mins; }
    cells += `<button class="d ${st || ''} ${k === tk ? 'today' : ''}" data-action="calDay" data-k="${k}" ${k > tk ? 'disabled' : ''}
      aria-label="${MONTHS[mo]} ${d}${st === 'p' ? ', present' : st === 'a' ? ', absent' : ''}${mins ? `, studied ${fmtMin(mins)}` : ''}">${d}${mins > 0 ? '<span class="sd"></span>' : ''}</button>`;
  }
  const months = MON.map((mn, i) => {
    let c = 0;
    for (const k in state.attendance) if (state.attendance[k] === 'p' && k.startsWith(`${y}-${pad(i + 1)}-`)) c++;
    return `<button class="${i === mo ? 'on' : ''}" data-action="goMonth" data-m="${i}"><b>${c}</b>${mn}</button>`;
  }).join('');
  const rate = p + a ? Math.round(p / (p + a) * 100) : 0;

  return `
    ${pageHead(`${esc(state.profile.name || '')}${state.profile.roll ? ' · Roll ' + esc(state.profile.roll) : ''}`, 'Attendance')}
    <section class="card">
      <div class="cal-head">
        <button class="btn icon ghost" data-action="calPrev" aria-label="Previous month">${ic('left')}</button>
        <div class="title">${MONTHS[mo]} ${y}</div>
        <button class="btn icon ghost" data-action="calNext" aria-label="Next month">${ic('right')}</button>
      </div>
      <div class="cal">${cells}</div>
      <div class="legend">
        <span><i style="background:var(--success)"></i>Present</span>
        <span><i style="background:var(--danger)"></i>Absent</span>
        <span><i style="background:var(--lm)"></i>Studied</span>
      </div>
      <div class="small muted mt-s">Tap a day: empty → present → absent → empty</div>
    </section>
    <div class="stats3">
      <div class="tile"><div class="k">Present</div><div class="v" style="color:var(--success)">${p}</div><div class="s muted">${rate}% rate</div></div>
      <div class="tile"><div class="k">Absent</div><div class="v" style="color:var(--danger)">${a}</div><div class="s muted">${MON[mo]}</div></div>
      <div class="tile"><div class="k">Study days</div><div class="v">${study}</div><div class="s muted">${fmtShort(studyMin)}</div></div>
    </div>
    <section class="card">
      <div class="card-title"><h2>${y} overview</h2><span class="aside">Days present</span></div>
      <div class="months">${months}</div>
    </section>`;
}

/* ---------- guide ---------- */
function viewGuide() {
  if (ui.calcMin == null) ui.calcMin = state.dailyMin;
  const v = ui.calcMin;
  const days = Math.ceil(TOTAL_MIN / v);
  return `
    ${pageHead('How it works', 'Guide')}
    <section class="card">
      <div class="card-title"><span class="chip-ic amber">${ic('flag')}</span><div><h2>5 Levels = 50 Days</h2><div class="small muted">2 hrs/day × 50 days = 100 hrs</div></div></div>
      <div class="list" style="box-shadow:none;margin:0">
        ${MATS.map(m => `<div class="li"><span class="chip-ic ${m.id}">${ic(m.icon)}</span><span class="grow"><span class="lbl" style="display:block">${m.full}</span><span class="small muted">${m.short} · ${Math.round(matShare(m) * 100)}% of your time</span></span><span class="val" style="color:var(--text);font-weight:700">${fmtShort(m.perDay)}/day</span></div>`).join('')}
      </div>
      <p class="small muted" style="margin:12px 2px 0">Level 1 has Reading, Listening and Conversation, each with Day 01–10 and items 01–10, just like the paper tracker sheet. Finish all of Level 1 to unlock Level 2. Levels 2–5 open as their programmes are added.</p>
    </section>

    <section class="card">
      <div class="card-title"><span class="chip-ic blue">${ic('clock')}</span><div><h2>Time calculator</h2><div class="small muted">Days = 100 hrs ÷ daily time</div></div></div>
      <div class="calc-big"><div class="v">${days} days</div><div class="k">at ${fmtMin(v)} a day · about ${monthsText(days)}</div></div>
      <input type="range" id="calc" min="15" max="240" step="5" value="${v}" aria-label="Daily minutes">
      <div class="row between small muted"><span>15m</span><span>4h</span></div>
      <div class="split">${MATS.map(m => `<div class="${m.id}"><div class="v">${fmtShort(v * matShare(m))}</div><div class="k">${m.name}</div></div>`).join('')}</div>
      <div class="notice mt">${ic('lock')}<span>Your daily time is locked at <b>${fmtShort(state.dailyMin)}</b>. This calculator is only for planning.</span></div>
    </section>

    <section class="list">
      <div class="li"><span class="lbl">2 hours a day</span><span class="val">50 days · ~2 months</span></div>
      <div class="li"><span class="lbl">1 hour a day</span><span class="val">100 days · ~3 months</span></div>
      <div class="li"><span class="lbl">30 minutes a day</span><span class="val">200 days · ~7 months</span></div>
    </section>

    <section class="card">
      <div class="card-title"><h2>Using the app</h2></div>
      <ol class="steps">
        <li><b>Reading:</b> tap <b>Read Day</b>. The timer starts by itself. Read the story once, then tap <b>I've read it once</b>. Do it 10 times to finish the day.</li>
        <li><b>Listening &amp; Conversation:</b> tap <b>Start timer</b>, study, then <b>Stop</b>. Tick the next number when you finish an item.</li>
        <li>Studied without the timer? Tap <b>+</b> to add the minutes.</li>
        <li>Went to class? Turn on <b>Attended class today</b>, or tap days in <b>Attendance</b>.</li>
        <li>Missed a day? No problem. Days left and your finish date update automatically.</li>
      </ol>
    </section>

    <section class="card">
      <div class="card-title"><h2>Study tips</h2></div>
      <div class="tip"><span class="chip-ic rm">${ic('book')}</span><div><b>Reading · ${fmtShort(targetToday(MATS[0]))}/day</b>Read aloud. Focus on pronunciation and note new words.</div></div>
      <div class="tip"><span class="chip-ic lm">${ic('headphones')}</span><div><b>Listening · ${fmtShort(targetToday(MATS[1]))}/day</b>Your biggest block. Listen closely, then repeat along (shadowing).</div></div>
      <div class="tip"><span class="chip-ic cpm">${ic('chat')}</span><div><b>Conversation · ${fmtShort(targetToday(MATS[2]))}/day</b>Practise phrases out loud in real situations instead of memorising.</div></div>
      <p class="small muted" style="margin:10px 2px 0">Always follow your teacher's instructions first.</p>
    </section>
    ${quote()}`;
}

/* ---------- profile ---------- */
function viewProfile() {
  const p = state.profile;
  const pl = plan();
  const studyDays = Object.keys(state.log).filter(k => dayTotal(k) > 0);
  const avg = studyDays.length ? pl.done / studyDays.length : 0;
  const att = Object.values(state.attendance);
  const pres = att.filter(v => v === 'p').length, abs = att.filter(v => v === 'a').length;
  const rate = pres + abs ? Math.round(pres / (pres + abs) * 100) : 0;
  const st = streak();
  const sinceStart = Math.round((new Date().setHours(0, 0, 0, 0) - parseKey(state.startDate)) / 86400000) + 1;
  const goalDays = studyDays.filter(k => dayTotal(k) >= state.dailyMin - 0.5).length;

  const levelRows = Array.from({ length: LEVELS }, (_, i) => {
    const L = i + 1;
    if (!levelUnlocked(L)) return `<div class="lvl-row locked"><span class="chip-ic" style="background:var(--card-2)">${ic('lock')}</span>
      <div class="grow"><b>Level ${L}</b><div class="small">${levelComplete(L - 1) ? 'Programme coming soon' : `Unlocks after Level ${L - 1}`}</div></div></div>`;
    const c = countLevelAll(L);
    return `<div class="lvl-row"><span class="chip-ic ${levelComplete(L) ? 'green' : 'amber'}">${ic(levelComplete(L) ? 'check' : 'flag')}</span>
      <div class="grow"><div class="row between"><b>Level ${L}</b><span class="num">${c}/${LEVEL_ITEMS}</span></div>
      <div class="bar"><i style="width:${c / LEVEL_ITEMS * 100}%;background:var(--brand)"></i></div></div></div>
      ${MATS.map(m => {
        const mc = countLevel(m.id, L), mins = loggedMat(m.id), goal = m.perDay * DAYS;
        return `<div class="lvl-row"><span class="chip-ic ${m.id}">${ic(m.icon)}</span>
          <div class="grow"><div class="row between"><b>${m.name}</b><span class="num">${mc}/100</span></div>
          <div class="bar"><i style="width:${mc}%;background:var(--${m.id})"></i></div>
          <div class="small muted mt-s">${fmtShort(mins)} of ${fmtShort(goal)} planned for this level</div></div></div>`;
      }).join('')}`;
  }).join('');

  return `
    ${pageHead('Your progress', 'Profile', false)}
    <section class="card hero">
      <div class="p-head">
        <label class="p-avatar" aria-label="Change profile photo">${avatarInner()}
          <span class="cam">${ic('camera')}</span>
          <input type="file" accept="image/*" class="photoFile" hidden></label>
        <div class="grow"><h2>${esc(p.name)}</h2>
          <div class="small muted">${[p.roll && `Roll ${esc(p.roll)}`, p.batch && `Batch ${esc(p.batch)}`].filter(Boolean).join(' · ') || 'AJ Classes'}</div></div>
        <button class="btn sm ghost" data-action="editProfile">Edit</button>
      </div>
      <div class="hero-body">
        ${ring(pl.pct)}
        <div class="kv">
          <div><div class="k">Studied</div><div class="v">${fmtShort(pl.done)} <span class="muted" style="font-weight:500;font-size:14px">/ 100h</span></div></div>
          <div><div class="k">${pl.daysLeft ? 'Expected finish' : 'Status'}</div><div class="v">${pl.daysLeft ? fmtDate(pl.finish) : 'Complete'}</div></div>
        </div>
      </div>
      ${materialTrio()}
    </section>

    <div class="stat-grid">
      <div class="tile"><div class="k">Study days</div><div class="v">${studyDays.length}</div><div class="s muted">of ${sinceStart} since start</div></div>
      <div class="tile"><div class="k">Streak</div><div class="v">${st}</div><div class="s" style="color:var(--success)">day${st === 1 ? '' : 's'} in a row</div></div>
      <div class="tile"><div class="k">Avg / day</div><div class="v">${fmtShort(avg)}</div><div class="s muted">goal ${fmtShort(state.dailyMin)}</div></div>
      <div class="tile"><div class="k">Goal met</div><div class="v">${goalDays}</div><div class="s muted">full days</div></div>
      <div class="tile"><div class="k">Attendance</div><div class="v">${rate}%</div><div class="s muted">${pres} present</div></div>
      <div class="tile"><div class="k">Absent</div><div class="v" style="color:${abs ? 'var(--danger)' : 'var(--text)'}">${abs}</div><div class="s muted">classes</div></div>
    </div>

    <section class="card">
      ${lineChart('profile', 'Study history', true)}
    </section>

    <section class="card">
      <div class="card-title"><h2>Levels</h2><span class="aside">${LEVELS_AVAILABLE} of ${LEVELS} available</span></div>
      ${levelRows}
    </section>

    <div class="section-label">Appearance</div>
    <section class="card" style="padding:12px">
      <div class="seg" role="group" aria-label="Theme">${[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) =>
        `<button class="${(state.theme || 'system') === v ? 'on' : ''}" data-action="theme" data-v="${v}">${l}</button>`).join('')}</div>
    </section>

    <div class="section-label">Course</div>
    <section class="list">
      <div class="li"><span class="chip-ic blue">${ic('clock')}</span><span class="lbl grow">Daily study time</span><span class="val">${fmtShort(state.dailyMin)} ${ic('lock')}</span></div>
      <div class="li"><span class="chip-ic amber">${ic('flag')}</span><span class="lbl grow">Started</span><span class="val">${fmtDate(parseKey(state.startDate))}</span></div>
      <div class="li"><span class="chip-ic green">${ic('sparkle')}</span><span class="lbl grow">Course length</span><span class="val">${Math.ceil(TOTAL_MIN / state.dailyMin)} days</span></div>
    </section>
    <p class="small muted" style="margin:-6px 6px 0">Daily time can't be edited. To change it, reset everything and set up again.</p>

    <div class="section-label">Data</div>
    <section class="list">
      <button class="li" data-action="export"><span class="chip-ic blue">${ic('download')}</span><span class="lbl grow">Download backup</span><span class="val">${ic('right')}</span></button>
      <label class="li" style="cursor:pointer"><span class="chip-ic blue">${ic('upload')}</span><span class="lbl grow">Restore from backup</span><span class="val">${ic('right')}</span><input type="file" id="importFile" accept="application/json" hidden></label>
      <button class="li" data-action="editProfile"><span class="chip-ic ${p.email ? 'green' : 'red'}">${ic('user')}</span><span class="lbl grow">Recovery email</span><span class="val">${p.email ? esc(p.email) : '<b style="color:var(--danger)">Add now</b>'} ${ic('right')}</span></button>
      ${(() => {
        const u = acctOf(users.current) || {};
        const [cls, txt] = u.conflict ? ['red', 'Batch &amp; Roll used by another account']
          : u.cloud === 'email_taken' ? ['red', 'Email used by another account']
          : !CLOUD_ON ? ['amber', 'Off (this device only)']
          : u.syncedAt ? ['green', `Saved ${fmtDate(new Date(u.syncedAt))}`]
          : ['amber', 'Waiting for internet'];
        return `<button class="li" data-action="syncNow"><span class="chip-ic ${cls}">${ic('upload')}</span><span class="lbl grow">Online backup</span><span class="val">${txt}</span></button>`;
      })()}
      <button class="li" data-action="logout"><span class="chip-ic amber">${ic('user')}</span><span class="lbl grow">Switch account / Sign out</span><span class="val">${ic('right')}</span></button>
      <button class="li" data-action="reset"><span class="chip-ic red">${ic('trash')}</span><span class="lbl grow" style="color:var(--danger)">Reset everything</span><span class="val">${ic('right')}</span></button>
    </section>
    <p class="small muted" style="margin:-6px 6px 0">Your progress is saved on this device under Batch ${esc(p.batch)} · Roll ${esc(p.roll)}. With a recovery email it is also saved online, so you can restore it on any phone.</p>
    <div class="credit">
      <div>Powered by <b>LunAI</b></div>
      <a href="mailto:aiagent9001@gmail.com">Contact: aiagent9001@gmail.com</a>
    </div>
    <div style="height:10px"></div>`;
}

/* ---------- render ---------- */
function render() {
  const views = { home: viewHome, tracker: viewTracker, attendance: viewAttendance, guide: viewGuide, profile: viewProfile, reader: viewReader };
  if (ui.tab === 'reader' && !ui.read) ui.tab = 'home';
  if (!state.setupDone) ui.tab = 'home';
  document.getElementById('view').innerHTML = users.current ? views[ui.tab]() : viewLogin();
  const tabs = document.getElementById('tabs');
  tabs.hidden = !users.current || !state.setupDone;
  const active = ui.tab === 'reader' ? 'tracker' : ui.tab;
  tabs.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.tab === active));
  document.body.classList.toggle('reading', ui.tab === 'reader');
  renderTimerPill();
  bindInputs();
  syncYt();
}

function bindInputs() {
  document.querySelectorAll('#view .photoFile').forEach(f => f.addEventListener('change', () => handlePhoto(f.files[0])));
  document.querySelectorAll('.chart-wrap').forEach(bindChart);
  const calc = document.getElementById('calc');
  if (calc) calc.addEventListener('input', () => {
    ui.calcMin = Number(calc.value);
    const y = window.scrollY; render(); window.scrollTo(0, y);
    document.getElementById('calc').focus();
  });
  const imp = document.getElementById('importFile');
  if (imp) imp.addEventListener('change', importBackup);
  const att = document.getElementById('attToggle');
  if (att) att.addEventListener('change', () => {
    const k = todayKey();
    if (att.checked) state.attendance[k] = 'p'; else delete state.attendance[k];
    save(); render(); toast(att.checked ? 'Marked present today' : 'Attendance cleared');
  });
}

/* ---------- actions ---------- */
function minutesSheet(mat) {
  const m = matById(mat);
  const suggest = Math.max(5, Math.round(targetToday(m) - liveToday(mat))) || 5;
  openSheet(`
    <h3>${m.name}</h3>
    <div class="small muted">Today ${fmtMin(liveToday(mat))} of ${fmtMin(targetToday(m))}. Add time you studied without the timer.</div>
    <div class="stepper">
      <button data-step="-5" aria-label="Minus 5">${ic('minus')}</button>
      <input id="mm" type="number" inputmode="numeric" value="${suggest}" aria-label="Minutes">
      <button data-step="5" aria-label="Plus 5">${ic('plus')}</button>
    </div>
    <div class="row">
      <button class="btn ghost grow" data-sheet="sub">Remove</button>
      <button class="btn primary grow" data-sheet="add">Add minutes</button>
    </div>`, e => {
    const inp = document.getElementById('mm');
    const step = e.target.closest('[data-step]');
    if (step) { inp.value = Math.max(0, (Number(inp.value) || 0) + Number(step.dataset.step)); return; }
    const act = e.target.closest('[data-sheet]')?.dataset.sheet;
    if (act === 'add' || act === 'sub') {
      const val = Math.abs(Number(inp.value) || 0);
      if (!val) return;
      addLog(todayKey(), mat, act === 'add' ? val : -val);
      save(); closeSheet(); render();
      toast(`${m.name}: ${act === 'add' ? '+' : '−'}${val} min`);
    }
  });
}

function resetSheet() {
  openSheet(`
    <h3 style="color:var(--danger)">Reset everything?</h3>
    <div class="small muted">All ticks, study time and attendance will be deleted, and you'll set up your daily time again. This can't be undone.</div>
    <div class="field mt"><label for="rc">Type RESET to confirm</label><input id="rc" autocomplete="off" autocapitalize="characters"></div>
    <div class="row">
      <button class="btn ghost grow" data-sheet="cancel">Cancel</button>
      <button class="btn danger-fill grow" data-sheet="go">Reset</button>
    </div>`, e => {
    if (e.target.closest('[data-sheet="go"]')) {
      if (document.getElementById('rc').value.trim().toUpperCase() !== 'RESET') { toast('Type RESET to confirm'); return; }
      state = Object.assign(defaultState(), { theme: state.theme, profile: { name: '', roll: state.profile.roll, batch: state.profile.batch, email: state.profile.email || '' } }); save(); closeSheet();
      ui.tab = 'home'; ui.setupMin = 120; ui.calcMin = null; ui.read = null; ui.trackLevel = null;
      render(); window.scrollTo(0, 0); toast('Everything has been reset');
    }
  });
}

function finishSetup() {
  const name = document.getElementById('f-name').value.trim();
  if (!name) { toast('Please enter your name'); document.getElementById('f-name').focus(); return; }
  const email = document.getElementById('f-email').value.trim().toLowerCase();
  if (!validEmail(email)) { toast('Enter a valid email'); document.getElementById('f-email').focus(); return; }
  const taken = users.list.find(u => u.email === email && u.id !== users.current);
  if (taken) { toast(`This email is already used by Batch ${taken.batch} · Roll ${taken.roll}`); return; }
  const v = ui.setupMin;
  openSheet(`
    <h3>Lock ${fmtMin(v)} a day?</h3>
    <div class="small muted">You'll finish in ${Math.ceil(TOTAL_MIN / v)} days. You can't change this later without resetting all progress.</div>
    <div class="row mt">
      <button class="btn ghost grow" data-sheet="cancel">Go back</button>
      <button class="btn primary grow" data-sheet="ok">${ic('lock')} Lock &amp; start</button>
    </div>`, e => {
    if (!e.target.closest('[data-sheet="ok"]')) return;
    state.profile = Object.assign({}, state.profile, { name, email });
    state.dailyMin = v;
    state.startDate = todayKey();
    state.setupDone = true;
    save(); closeSheet(); render(); window.scrollTo(0, 0);
    toast(`Welcome, ${name.split(' ')[0]}!`);
  });
}

function profileSheet() {
  const p = state.profile;
  openSheet(`
    <h3>Edit details</h3>
    <div class="row mt" style="gap:12px">
      <div class="p-avatar" style="width:52px;height:52px;font-size:20px">${avatarInner()}</div>
      <label class="btn sm ghost">${ic('camera')} ${state.photo ? 'Change photo' : 'Add photo'}<input type="file" accept="image/*" class="photoFile" hidden></label>
      ${state.photo ? `<button class="btn sm ghost danger" data-sheet="rmphoto">Remove</button>` : ''}
    </div>
    <div class="field mt"><label for="f-name">Full name</label><input id="f-name" value="${esc(p.name)}" autocomplete="name"></div>
    <div class="field"><label for="f-email">Recovery email</label><input id="f-email" type="email" inputmode="email" value="${esc(p.email || '')}" autocomplete="email" placeholder="you@example.com"></div>
    <div class="small muted" style="margin:-4px 2px 14px">Batch ${esc(p.batch)} · Roll ${esc(p.roll)} (your sign-in, can't be changed)</div>
    <div class="row">
      <button class="btn ghost grow" data-sheet="cancel">Cancel</button>
      <button class="btn primary grow" data-sheet="save">Save</button>
    </div>`, e => {
    if (e.target.closest('[data-sheet="save"]')) saveProfile();
    if (e.target.closest('[data-sheet="rmphoto"]')) { delete state.photo; save(); closeSheet(); render(); toast('Photo removed'); }
  });
  const f = document.querySelector('#modal .photoFile');
  if (f) f.addEventListener('change', () => handlePhoto(f.files[0]));
}
function saveProfile() {
  const name = document.getElementById('f-name').value.trim();
  if (!name) { toast('Please enter your name'); return; }
  const email = document.getElementById('f-email').value.trim().toLowerCase();
  if (!validEmail(email)) { toast('Enter a valid email'); return; }
  const taken = users.list.find(u => u.email === email && u.id !== users.current);
  if (taken) { toast(`This email is already used by Batch ${taken.batch} · Roll ${taken.roll}`); return; }
  state.profile = Object.assign({}, state.profile, { name, email });
  save(); closeSheet(); render(); toast('Saved');
}

function exportBackup() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `english-tracker-backup-${todayKey()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function importBackup(e) {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const data = JSON.parse(r.result);
      if (!data || typeof data !== 'object' || !data.log || !data.items) throw new Error('bad');
      if (!confirm('Restoring will replace all current progress. Continue?')) return;
      const me = state.profile;
      state = Object.assign(defaultState(), data);
      state.profile = Object.assign({}, state.profile, { roll: me.roll, batch: me.batch, email: me.email || state.profile.email || '' });
      save(); render(); toast('Backup restored');
    } catch (err) { toast('That file is not a valid backup'); }
  };
  r.readAsText(f);
}

document.addEventListener('keydown', e => {
  if (e.key === ' ' && ui.tab === 'reader' && yt.ready && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) {
    e.preventDefault(); if (ytPlaying()) yt.player.pauseVideo(); else yt.player.playVideo();
  }
  if (e.key === 'Enter' && !users.current && (e.target.id === 'l-batch' || e.target.id === 'l-roll')) doLogin();
});

document.getElementById('tabs').addEventListener('click', e => {
  const b = e.target.closest('button[data-tab]');
  if (!b) return;
  if (ui.tab === 'reader' && state.timer) stopTimer(true);
  ui.tab = b.dataset.tab; ui.read = null;
  render(); window.scrollTo(0, 0);
});

document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  switch (el.dataset.action) {
    case 'tab': ui.tab = el.dataset.tab; render(); window.scrollTo(0, 0); break;
    case 'range': { ui.range[el.dataset.chart] = el.dataset.v; const y = window.scrollY; render(); window.scrollTo(0, y); break; }
    case 'editProfile': profileSheet(); break;
    case 'theme': state.theme = el.dataset.v; save(); applyTheme(); render(); break;
    case 'setupPreset': {
      ui.setupMin = Number(el.dataset.v);
      const nm = document.getElementById('f-name').value, em = document.getElementById('f-email').value;
      render();
      document.getElementById('f-name').value = nm; document.getElementById('f-email').value = em;
      break;
    }
    case 'finishSetup': finishSetup(); break;
    case 'start': startTimer(el.dataset.mat); break;
    case 'stop': stopTimer(); break;
    case 'stopStay': stopTimer(); break;
    case 'addMin': minutesSheet(el.dataset.mat); break;
    case 'tickNext': {
      const n = nextItem(el.dataset.mat);
      if (n) { state.items[itemKey(el.dataset.mat, n.L, n.D, n.I)] = true; save(); render(); toast(`Level ${n.L} · Day ${pad(n.D)} · #${pad(n.I)} done`); }
      break;
    }
    case 'openReader': openReader(el.dataset.mat, Number(el.dataset.l), Number(el.dataset.d)); break;
    case 'closeReader': {
      const { mat, L } = ui.read;
      if (state.timer && state.timer.mat === mat) {
        const min = (Date.now() - state.timer.start) / 60000;
        stopTimer(true);
        if (min >= 0.5) toast(`${matById(mat).name}: +${fmtMin(min)}`);
      }
      ui.trackMat = mat; ui.trackLevel = L; ui.read = null; ui.tab = 'home';
      render(); window.scrollTo(0, 0); break;
    }
    case 'readDone': {
      const { mat, L, D } = ui.read, i = nextInDay(mat, L, D);
      if (i) {
        state.items[itemKey(mat, L, D, i)] = true; save(); render();
        const nxt = nextInDay(mat, L, D);
        if (!nxt) dayDoneSheet(mat, L, D);
        toast(i === ITEMS ? `Day ${pad(D)} complete. Great work!`
          : mat === 'lm' ? `Round ${i} done. Next: ${stageOf(nxt).name} (#${pad(nxt)})` : `Read #${pad(i)} done. Read it again!`);
        if (mat === 'lm' && yt.ready) { yt.player.seekTo(0, true); yt.player.pauseVideo(); }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      break;
    }
    case 'ytToggle':
      if (!yt.ready) { toast('Video is still loading…'); break; }
      if (ytPlaying()) { yt.player.pauseVideo(); break; }
      yt.player.playVideo();
      setTimeout(() => { if (yt.ready && [-1, 5].includes(yt.player.getPlayerState())) toast('Tap the video once to start it'); }, 2500);
      break;
    case 'ytSkip': if (yt.ready) { const t = Math.max(0, yt.player.getCurrentTime() + Number(el.dataset.v)); yt.player.seekTo(t, true); yt.segStart = t; } break;
    case 'ytRepeat': if (yt.ready) {
      const now = yt.player.getCurrentTime();
      const t = Math.max(0, now - yt.segStart < 1 ? now - 4 : yt.segStart);
      yt.player.seekTo(t, true); yt.player.playVideo();
    } break;
    case 'ytRate': setRate(Number(el.dataset.v)); toast(`Speed ${el.dataset.v}×`); break;
    case 'ytAuto': ui.autoPause = Number(el.dataset.v);
      document.querySelectorAll('.yt-auto button').forEach(b => b.classList.toggle('on', Number(b.dataset.v) === ui.autoPause));
      if (ytPlaying()) ytAutoArm(); else ytAutoClear(); break;
    case 'shareDay': if (ui.read) shareDay(ui.read.mat, ui.read.L, ui.read.D); break;
    case 'rtick': {
      const { mat, L, D } = ui.read, k = itemKey(mat, L, D, Number(el.dataset.i));
      const wasDone = !nextInDay(mat, L, D);
      if (state.items[k]) delete state.items[k]; else state.items[k] = true;
      if (!wasDone && !nextInDay(mat, L, D)) setTimeout(() => dayDoneSheet(mat, L, D), 50);
      save(); const y = window.scrollY; render(); window.scrollTo(0, y); break;
    }
    case 'readNav': {
      let { L, D } = ui.read; D += Number(el.dataset.v);
      if (D < 1) { L--; D = DAYS; } if (D > DAYS) { L++; D = 1; }
      ui.read = { mat: ui.read.mat, L, D }; render(); window.scrollTo(0, 0); break;
    }
    case 'font': state.fontSize = Math.min(28, Math.max(14, state.fontSize + Number(el.dataset.v) * 2)); save(); render(); break;
    case 'mat': ui.trackMat = el.dataset.mat; ui.trackLevel = null; render(); break;
    case 'level': ui.trackLevel = Number(el.dataset.l); render(); break;
    case 'tick': {
      const k = itemKey(ui.trackMat, ui.trackLevel, Number(el.dataset.d), Number(el.dataset.i));
      if (state.items[k]) delete state.items[k]; else state.items[k] = true;
      save(); const y = window.scrollY; render(); window.scrollTo(0, y); break;
    }
    case 'calDay': {
      const k = el.dataset.k, cur = state.attendance[k];
      const nxt = cur === undefined ? 'p' : cur === 'p' ? 'a' : undefined;
      if (nxt) state.attendance[k] = nxt; else delete state.attendance[k];
      save(); render(); break;
    }
    case 'calPrev': if (--ui.calM < 0) { ui.calM = 11; ui.calY--; } render(); break;
    case 'calNext': if (++ui.calM > 11) { ui.calM = 0; ui.calY++; } render(); break;
    case 'goMonth': ui.calM = Number(el.dataset.m); render(); break;
    case 'saveProfile': saveProfile(); break;
    case 'export': exportBackup(); break;
    case 'reset': resetSheet(); break;
    case 'login': doLogin(); break;
    case 'restoreEmail': restoreSheet(); break;
    case 'syncNow': { const u = acctOf(users.current); if (u && u.conflict) { claimSheet(u.batch, u.roll, u.id); } else { syncNow(); toast('Saving online…'); } break; }
    case 'pickAccount': enterAccount(el.dataset.id); break;
    case 'removeAccount': {
      const u = users.list.find(x => x.id === el.dataset.id);
      if (u && confirm(`Remove Batch ${u.batch} · Roll ${u.roll} from this list?${u.email ? ' You can bring it back with ' + u.email + '.' : ' Signing in again with the same Batch and Roll brings it back.'}`)) { removeAccount(u.id); toast('Account removed from the list'); }
      break;
    }
    case 'logout': e.preventDefault(); signOut(); break;
  }
});

// light / dark / follow the phone
function applyTheme() {
  const t = state.theme || 'system';
  if (t === 'system') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset.theme = t;
  const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.content = dark ? '#0B1020' : '#F5F7FB'; m.removeAttribute('media'); });
}
applyTheme();
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

// tab bar icons
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = ic(el.dataset.icon); });

render();
hydrate().then(() => pullNow());

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
