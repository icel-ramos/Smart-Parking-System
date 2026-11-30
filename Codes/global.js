// 0. Apply Saved Theme Immediately (Prevents Flash on Page Load)
(function initThemeEarly() {
  const saved = localStorage.getItem('parkEasyTheme') === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', saved);
})();

window.getParkEasyTheme = function () {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
};

window.setParkEasyTheme = function (theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('parkEasyTheme', next);
  if (typeof window._syncThemeSwitchUI === 'function') {
    window._syncThemeSwitchUI();
  }
  window.dispatchEvent(new CustomEvent('parkeasy-theme-change', { detail: { theme: next } }));
};

// 1. Custom Vector SVG Icon Dictionary (24x24 Stroke Icons)
const SVG_ICONS = {
  logo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>',
  menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
  bell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
  user: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  dashboard: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',
  map: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
  hardware: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
  billing: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
  compliance: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
  settings: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  logout: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  barrier: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20v-8a2 2 0 0 1 2-2h14"/><path d="M4 16h16"/><circle cx="6" cy="13" r="1"/></svg>',
  exit: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>',
  lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  file: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  info: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  upload: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
  download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  car: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>',
  currency: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20V4h5.5a4.5 4.5 0 0 1 0 9H7"/><line x1="4" y1="7" x2="19" y2="7"/><line x1="4" y1="10" x2="19" y2="10"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  note: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M16 3v4a1 1 0 0 0 1 1h4"/><line x1="7" y1="13" x2="17" y2="13"/><line x1="7" y1="17" x2="13" y2="17"/></svg>`
};

function _peEsc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

window.renderIcons = function () {
  document.querySelectorAll('[data-icon]').forEach(el => {
    const key = el.getAttribute('data-icon');
    if (SVG_ICONS[key]) {
      el.innerHTML = SVG_ICONS[key];
      el.classList.add('svg-icon');
    }
  });
};

// 2. Collapsible Sidebar Drawer Toggle
window.toggleSidebar = function () {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;

  let overlay = document.querySelector('.sidebar-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.onclick = window.toggleSidebar;
    document.body.appendChild(overlay);
  }

  sidebar.classList.toggle('open');
  overlay.classList.toggle('open');
};

// 3. Global Firebase Queue & Helper API (Available immediately to all pages)
const _fbQueue = [];
let _fbApi = null;
let _currentAuthUser = null;
let _currentAdminProfile = {
  name: sessionStorage.getItem('parkEasyOperatorName') || 'System Administrator',
  role: sessionStorage.getItem('parkEasyRole') || 'Super Admin',
  email: ''
};

window.dbListen = function (path, callback) {
  if (_fbApi) {
    _fbApi.listen(path, callback);
  } else {
    _fbQueue.push({ type: 'listen', path, callback });
  }
};

window.dbUpdate = function (path, data) {
  if (_fbApi) {
    return _fbApi.update(path, data);
  } else {
    _fbQueue.push({ type: 'update', path, data });
    return Promise.resolve();
  }
};

window.dbSet = function (path, data) {
  if (_fbApi) {
    return _fbApi.set(path, data);
  } else {
    _fbQueue.push({ type: 'set', path, data });
    return Promise.resolve();
  }
};

function _syncAccountHeaderUI() {
  const nameEl = document.getElementById('menuUserName');
  const roleEl = document.getElementById('menuUserRole');
  const emailEl = document.getElementById('menuUserEmail');
  const avatarEl = document.querySelector('.avatar');

  if (nameEl) nameEl.textContent = _currentAdminProfile.name || 'System Administrator';
  if (roleEl) roleEl.textContent = _currentAdminProfile.role || 'Super Admin';
  if (emailEl && _currentAdminProfile.email) emailEl.textContent = _currentAdminProfile.email;
  if (avatarEl && (_currentAdminProfile.name || _currentAdminProfile.email)) {
    const src = _currentAdminProfile.email || _currentAdminProfile.name;
    avatarEl.textContent = src.charAt(0).toUpperCase();
  }
}

// Load Firebase SDK & Initialize Realtime Database + Auth Guard
(async function initFirebase() {
  try {
    const [
      { initializeApp },
      { getAuth, onAuthStateChanged, signOut, updatePassword, EmailAuthProvider, reauthenticateWithCredential },
      { getDatabase, ref, onValue, update, set, get }
    ] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/11.0.2/firebase-database.js")
    ]);

    const firebaseConfig = {
      apiKey: "AIzaSyD4KDS_I3LwaFb8J-lJRTv_pmcV3uT8yt8",
      authDomain: "park-easy-system.firebaseapp.com",
      databaseURL: "https://park-easy-system-default-rtdb.asia-southeast1.firebasedatabase.app",
      projectId: "park-easy-system",
      storageBucket: "park-easy-system.firebasestorage.app",
      messagingSenderId: "870151045700",
      appId: "1:870151045700:web:30341624d7860c107db211"
    };

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getDatabase(app);

    _fbApi = {
      listen: (path, cb) => onValue(
        ref(db, path),
        snap => {
          document.body.classList.remove('syncing-data');
          cb(snap.val());
        },
        err => console.error(`Firebase READ failed on "${path}":`, err)
      ),
      update: (path, data) => update(ref(db, path), data)
        .catch(err => console.error(`Firebase UPDATE failed on "${path}":`, err)),
      set: (path, data) => set(ref(db, path), data)
        .catch(err => console.error(`Firebase SET failed on "${path}":`, err)),
      signOutUser: () => signOut(auth),
      changePassword: async (currentPassword, newPassword) => {
        if (!auth.currentUser || !auth.currentUser.email) {
          throw new Error("No authenticated operator session found.");
        }
        const credential = EmailAuthProvider.credential(auth.currentUser.email, currentPassword);
        await reauthenticateWithCredential(auth.currentUser, credential);
        await updatePassword(auth.currentUser, newPassword);
      }
    };

    // Process any page listeners queued while the SDK was loading
    while (_fbQueue.length > 0) {
      const item = _fbQueue.shift();
      if (item.type === 'listen') _fbApi.listen(item.path, item.callback);
      if (item.type === 'update') _fbApi.update(item.path, item.data);
      if (item.type === 'set') _fbApi.set(item.path, item.data);
    }

    // Protect dashboard pages & sync logged-in operator profile
    onAuthStateChanged(auth, async (user) => {
      const isLoginPage = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
      if (!user && !isLoginPage) {
        sessionStorage.removeItem('parkEasyLoggedIn');
        window.location.href = 'index.html';
        return;
      }
      if (user) {
        _currentAuthUser = user;
        _currentAdminProfile.email = user.email || '';
        if (!sessionStorage.getItem('parkEasyOperatorName') && user.email) {
          _currentAdminProfile.name = user.email.split('@')[0];
        }
        try {
          const snap = await get(ref(db, `admins/${user.uid}`));
          if (snap.exists()) {
            const p = snap.val() || {};
            if (p.name) _currentAdminProfile.name = p.name;
            if (p.role) _currentAdminProfile.role = p.role;
            sessionStorage.setItem('parkEasyOperatorName', _currentAdminProfile.name);
            sessionStorage.setItem('parkEasyRole', _currentAdminProfile.role);
          }
        } catch (_) {}
        _syncAccountHeaderUI();
      }
    });
  } catch (err) {
    console.error("Firebase initialization error:", err);
  }
})();

// Smart Notification Routing Helper (Works with existing 2-arg and new 3-arg calls)
function _resolveNotifRoute(title, message, explicitTarget) {
  if (explicitTarget) {
    return explicitTarget;
  }
  const text = `${title || ""} ${message || ""}`.toLowerCase();

  if (text.includes("access escalation") || text.includes("req-") || text.includes("password") || text.includes("role") || text.includes("account")) {
    return { url: "#account-modal", label: "Account" };
  }
  if (text.includes("gate") || text.includes("esp32") || text.includes("device") || text.includes("hardware") || text.includes("sensor")) {
    return { url: "infra&Hardware.html", label: "Hardware" };
  }
  if (text.includes("rfid") || text.includes("wallet") || text.includes("driver") || text.includes("subscriber") || text.includes("visitor") || text.includes("top-up") || text.includes("topup")) {
    return { url: "driver&Vehicle.html", label: "Drivers" };
  }
  if (text.includes("rate") || text.includes("ticket") || text.includes("transaction") || text.includes("payment") || text.includes("revenue") || text.includes("paid")) {
    return { url: "bill&Pricing.html", label: "Billing" };
  }
  if (text.includes("bay") || text.includes("slot") || text.includes("reserved") || text.includes("maintenance") || text.includes("check-in") || text.includes("override")) {
    const bayMatch = `${title || ""} ${message || ""}`.match(/1A-0[1-4]/i);
    const url = bayMatch ? `parkingMap.html?bay=${bayMatch[0].toUpperCase()}` : "parkingMap.html";
    return { url, label: "Parking Map" };
  }
  return { url: "dashboard.html", label: "Dashboard" };
}

// 4. Initialize Icons, Clickable Header Bell, and Account Menu + Theme Switch
document.addEventListener('DOMContentLoaded', () => {
  const isLoginPage = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');
  if (!isLoginPage) {
    document.body.classList.add('syncing-data');
    setTimeout(() => document.body.classList.remove('syncing-data'), 2500);
  }

  const menuBtn = document.querySelector('.menu-btn');
  if (menuBtn) menuBtn.innerHTML = SVG_ICONS.menu;

  const profileContainer = document.querySelector('.user-profile');
  const bellIcon = document.querySelector('.bell-icon');
  const avatar = document.querySelector('.avatar');

  if (bellIcon) bellIcon.innerHTML = SVG_ICONS.bell;
  window.renderIcons();

  if (!profileContainer || !bellIcon || !avatar) return;

  // Unread red badge on Bell Icon
  const badge = document.createElement('span');
  badge.className = 'bell-badge';
  badge.id = 'notifBadge';
  bellIcon.appendChild(badge);

  // Notification Dropdown
  const notifDropdown = document.createElement('div');
  notifDropdown.className = 'notif-dropdown';
  notifDropdown.innerHTML = `
    <div class="notif-header">
      <strong>Notifications</strong>
      <button type="button" class="notif-clear-btn" id="clearNotifsBtn">Clear all</button>
    </div>
    <div class="notif-list" id="notifList"></div>
  `;
  profileContainer.appendChild(notifDropdown);

  // Account Dropdown
  avatar.innerHTML = SVG_ICONS.user;

  const accountDropdown = document.createElement('div');
  accountDropdown.className = 'account-dropdown';
  accountDropdown.innerHTML = `
    <div class="account-header">
      <div class="account-name-row">
        <span class="account-name" id="menuUserName">${_peEsc(_currentAdminProfile.name)}</span>
        <span class="account-role-pill" id="menuUserRole">${_peEsc(_currentAdminProfile.role)}</span>
      </div>
      <div class="account-email" id="menuUserEmail">${_peEsc(_currentAdminProfile.email || 'Active Operator')}</div>
    </div>
    <button type="button" class="account-item" id="menuAccountSettingsBtn">
      <span class="svg-icon">${SVG_ICONS.user}</span> Account &amp; Role Settings
    </button>
    <a href="comply&Setting.html" class="account-item">
      <span class="svg-icon">${SVG_ICONS.settings}</span> Compliance &amp; Settings
    </a>
    <button type="button" class="account-item account-theme-toggle" id="menuThemeToggleBtn" role="switch" aria-checked="true">
      <span class="account-theme-left">
        <span class="svg-icon" id="menuThemeIcon">${SVG_ICONS.moon}</span>
        <span id="menuThemeLabel">Dark Mode</span>
      </span>
      <span class="theme-switch-track" id="menuThemeTrack" aria-hidden="true">
        <span class="theme-switch-thumb"></span>
      </span>
    </button>
    <button type="button" class="account-item danger" id="menuLogoutBtn">
      <span class="svg-icon">${SVG_ICONS.logout}</span> Sign Out
    </button>
  `;
  profileContainer.appendChild(accountDropdown);
  _syncAccountHeaderUI();

  window._syncThemeSwitchUI = function () {
    const isDark = window.getParkEasyTheme() === 'dark';
    const btn = document.getElementById('menuThemeToggleBtn');
    const icon = document.getElementById('menuThemeIcon');
    const track = document.getElementById('menuThemeTrack');
    if (btn) btn.setAttribute('aria-checked', String(isDark));
    if (icon) icon.innerHTML = isDark ? SVG_ICONS.moon : SVG_ICONS.sun;
    if (track) track.classList.toggle('is-on', isDark);
  };
  window._syncThemeSwitchUI();

  document.getElementById('menuThemeToggleBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    const nextTheme = window.getParkEasyTheme() === 'dark' ? 'light' : 'dark';
    window.setParkEasyTheme(nextTheme);
  });

  function renderNotifications() {
    const items = JSON.parse(localStorage.getItem('parkEasyNotifs') || '[]');
    const listEl = document.getElementById('notifList');
    if (!listEl) return;

    if (items.length === 0) {
      listEl.innerHTML = '<div class="notif-empty">No new notifications</div>';
      badge.classList.remove('active');
      badge.textContent = '0';
      return;
    }

    badge.classList.add('active');
    badge.textContent = items.length;

    listEl.innerHTML = items.map((item, idx) => {
      const route = typeof item.targetUrl === "string"
        ? { url: item.targetUrl, label: item.topicLabel || "Open" }
        : _resolveNotifRoute(item.title, item.message, null);

      return `
        <button type="button" class="notif-item" data-notif-idx="${idx}" data-target-url="${_peEsc(route.url)}">
          <div class="notif-item-top">
            <span class="notif-item-title">${_peEsc(item.title)}</span>
            <span class="notif-topic-chip">${_peEsc(route.label)}</span>
          </div>
          <span class="notif-item-sub">${_peEsc(item.message)}</span>
          <div class="notif-item-foot">
            <span>${_peEsc(item.time || '')}</span>
            <span class="notif-jump">Open &rarr;</span>
          </div>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('.notif-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const url = btn.getAttribute('data-target-url') || 'dashboard.html';
        notifDropdown.classList.remove('open');
        if (url === '#account-modal') {
          window.openAccountModal('access');
        } else {
          window.location.href = url;
        }
      });
    });
  }

  window.pushNotification = function (title, message, targetUrl = null, topicLabel = null) {
    const items = JSON.parse(localStorage.getItem('parkEasyNotifs') || '[]');
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const resolved = targetUrl
      ? { url: targetUrl, label: topicLabel || "Open" }
      : _resolveNotifRoute(title, message, null);

    items.unshift({
      title,
      message,
      time: timeStr,
      targetUrl: resolved.url,
      topicLabel: resolved.label
    });
    localStorage.setItem('parkEasyNotifs', JSON.stringify(items.slice(0, 20)));
    renderNotifications();
  };

  bellIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    accountDropdown.classList.remove('open');
    notifDropdown.classList.toggle('open');
  });

  avatar.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown.classList.remove('open');
    accountDropdown.classList.toggle('open');
  });

  document.getElementById('clearNotifsBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    localStorage.removeItem('parkEasyNotifs');
    renderNotifications();
  });

  document.getElementById('menuAccountSettingsBtn').addEventListener('click', (e) => {
    e.stopPropagation();
    accountDropdown.classList.remove('open');
    window.openAccountModal('profile');
  });

  document.getElementById('menuLogoutBtn').addEventListener('click', async () => {
    if (_fbApi && _fbApi.signOutUser) {
      await _fbApi.signOutUser();
    }
    sessionStorage.removeItem('parkEasyLoggedIn');
    sessionStorage.removeItem('parkEasyRole');
    sessionStorage.removeItem('parkEasyOperatorName');
    window.location.href = 'index.html';
  });

  document.addEventListener('click', (e) => {
    if (!profileContainer.contains(e.target)) {
      notifDropdown.classList.remove('open');
      accountDropdown.classList.remove('open');
    }
  });

  renderNotifications();
});

// 5. Account & Role Settings Modal (Accessible from Header Avatar on Every Page)
window.openAccountModal = function (initialTab = 'profile') {
  const existing = document.getElementById('peAccountModalBackdrop');
  if (existing) existing.remove();

  const isSuper = (_currentAdminProfile.role || 'Super Admin') === 'Super Admin';
  let activeTab = initialTab === 'access' && isSuper ? 'access' : 'profile';

  const backdrop = document.createElement('div');
  backdrop.className = 'pe-modal-backdrop';
  backdrop.id = 'peAccountModalBackdrop';
  backdrop.innerHTML = `
    <div class="pe-modal-card pe-modal-wide pe-modal-structured" role="dialog" aria-modal="true" aria-labelledby="peAcctTitle">
      <div class="pe-modal-header">
        <div>
          <h3 id="peAcctTitle">Account &amp; Role Settings</h3>
        </div>
        <button type="button" class="pe-modal-close" id="peAcctCloseBtn" aria-label="Close">&times;</button>
      </div>

      <div class="pe-acct-tabs" role="tablist">
        <button type="button" class="pe-acct-tab ${activeTab === 'profile' ? 'active' : ''}" data-tab="profile">My Profile &amp; Security</button>
        ${isSuper ? `<button type="button" class="pe-acct-tab ${activeTab === 'access' ? 'active' : ''}" data-tab="access">Staff Roles &amp; Escalations</button>` : ''}
      </div>

      <div class="pe-modal-body" id="peAcctBody">
        <!-- Profile Tab -->
        <div id="peTabProfile" style="display: ${activeTab === 'profile' ? 'flex' : 'none'}; flex-direction: column; gap: 14px;">
          <div class="pe-acct-card">
            <div class="pe-acct-card-title">Operator Profile</div>
            <div class="pe-acct-grid">
              <div class="pe-modal-field">
                <label for="acctDisplayName">Display Name</label>
                <input type="text" id="acctDisplayName" class="pe-modal-input" value="${_peEsc(_currentAdminProfile.name)}">
              </div>
              <div class="pe-modal-field">
                <label for="acctRoleDisplay">Assigned Role</label>
                <input type="text" id="acctRoleDisplay" class="pe-modal-input" value="${_peEsc(_currentAdminProfile.role)}" disabled>
              </div>
            </div>
            <div class="pe-modal-field">
              <label for="acctEmailDisplay">Work Email (Firebase Auth)</label>
              <input type="email" id="acctEmailDisplay" class="pe-modal-input" value="${_peEsc(_currentAdminProfile.email)}" disabled>
            </div>
            <div class="pe-modal-error" id="acctProfileErr"></div>
            <div class="pe-modal-success" id="acctProfileOk"></div>
            <div class="pe-modal-actions">
              <button type="button" class="pe-modal-btn confirm" id="saveProfileBtn">Save Profile Name</button>
            </div>
          </div>

          <div class="pe-acct-card">
            <div class="pe-acct-card-title">Change Password</div>
            <div class="pe-modal-field">
              <label for="acctCurPw">Current Password</label>
              <input type="password" id="acctCurPw" class="pe-modal-input" placeholder="Enter current password">
            </div>
            <div class="pe-acct-grid">
              <div class="pe-modal-field">
                <label for="acctNewPw">New Password</label>
                <input type="password" id="acctNewPw" class="pe-modal-input" placeholder="Min. 6 characters">
              </div>
              <div class="pe-modal-field">
                <label for="acctConfirmPw">Confirm New Password</label>
                <input type="password" id="acctConfirmPw" class="pe-modal-input" placeholder="Re-enter new password">
              </div>
            </div>
            <div class="pe-modal-error" id="acctPwErr"></div>
            <div class="pe-modal-success" id="acctPwOk"></div>
            <div class="pe-modal-actions">
              <button type="button" class="pe-modal-btn confirm" id="updatePwBtn">Update Password</button>
            </div>
          </div>
        </div>

        <!-- Staff Roles & Escalations Tab (Super Admin) -->
        <div id="peTabAccess" style="display: ${activeTab === 'access' ? 'flex' : 'none'}; flex-direction: column; gap: 14px;">
          <div class="pe-acct-card">
            <div class="pe-acct-card-title">Password &amp; Access Escalation Requests</div>
            <div class="pe-acct-list" id="acctRequestsList">
              <div class="pe-acct-row-sub">Loading requests from Firebase...</div>
            </div>
          </div>

          <div class="pe-acct-card">
            <div class="pe-acct-card-title">Registered Operator Roles (/admins)</div>
            <div class="pe-acct-list" id="acctStaffList">
              <div class="pe-acct-row-sub">Loading staff directory...</div>
            </div>
          </div>
        </div>
      </div>

      <div class="pe-modal-footer">
        <button type="button" class="pe-modal-btn cancel" id="peAcctDoneBtn">Close</button>
      </div>
    </div>
  `;

  document.body.appendChild(backdrop);
  requestAnimationFrame(() => backdrop.classList.add('open'));

  const closeModal = () => {
    document.removeEventListener('keydown', onEsc);
    backdrop.classList.remove('open');
    setTimeout(() => backdrop.remove(), 160);
  };

  const onEsc = (e) => {
    if (e.key === 'Escape') closeModal();
  };
  document.addEventListener('keydown', onEsc);

  backdrop.querySelector('#peAcctCloseBtn').addEventListener('click', closeModal);
  backdrop.querySelector('#peAcctDoneBtn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  // Tab switching
  backdrop.querySelectorAll('.pe-acct-tab').forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      activeTab = tabBtn.getAttribute('data-tab');
      backdrop.querySelectorAll('.pe-acct-tab').forEach(b => b.classList.toggle('active', b === tabBtn));
      backdrop.querySelector('#peTabProfile').style.display = activeTab === 'profile' ? 'flex' : 'none';
      backdrop.querySelector('#peTabAccess').style.display = activeTab === 'access' ? 'flex' : 'none';
    });
  });

  // Save profile display name to /admins/{uid}
  backdrop.querySelector('#saveProfileBtn').addEventListener('click', async () => {
    const errEl = backdrop.querySelector('#acctProfileErr');
    const okEl = backdrop.querySelector('#acctProfileOk');
    errEl.style.display = 'none';
    okEl.style.display = 'none';

    const newName = backdrop.querySelector('#acctDisplayName').value.trim();
    if (!newName) {
      errEl.textContent = 'Display name cannot be empty.';
      errEl.style.display = 'block';
      return;
    }

    _currentAdminProfile.name = newName;
    sessionStorage.setItem('parkEasyOperatorName', newName);
    _syncAccountHeaderUI();

    if (_currentAuthUser?.uid) {
      await window.dbUpdate(`admins/${_currentAuthUser.uid}`, {
        name: newName,
        email: _currentAdminProfile.email,
        role: _currentAdminProfile.role,
        active: true,
        updatedAt: Date.now()
      });
    }

    okEl.textContent = 'Profile display name saved.';
    okEl.style.display = 'block';
  });

  // Update Firebase Auth password
  backdrop.querySelector('#updatePwBtn').addEventListener('click', async () => {
    const errEl = backdrop.querySelector('#acctPwErr');
    const okEl = backdrop.querySelector('#acctPwOk');
    errEl.style.display = 'none';
    okEl.style.display = 'none';

    const curPw = backdrop.querySelector('#acctCurPw').value;
    const newPw = backdrop.querySelector('#acctNewPw').value;
    const confPw = backdrop.querySelector('#acctConfirmPw').value;

    if (!curPw || !newPw || !confPw) {
      errEl.textContent = 'Fill out all password fields.';
      errEl.style.display = 'block';
      return;
    }
    if (newPw.length < 6) {
      errEl.textContent = 'New password must be at least 6 characters.';
      errEl.style.display = 'block';
      return;
    }
    if (newPw !== confPw) {
      errEl.textContent = 'New password and confirmation do not match.';
      errEl.style.display = 'block';
      return;
    }

    const btn = backdrop.querySelector('#updatePwBtn');
    btn.disabled = true;
    btn.textContent = 'Updating...';

    try {
      await _fbApi.changePassword(curPw, newPw);
      backdrop.querySelector('#acctCurPw').value = '';
      backdrop.querySelector('#acctNewPw').value = '';
      backdrop.querySelector('#acctConfirmPw').value = '';
      okEl.textContent = 'Password updated successfully.';
      okEl.style.display = 'block';
    } catch (err) {
      errEl.textContent = err?.code === 'auth/wrong-password' || err?.code === 'auth/invalid-credential'
        ? 'Current password is incorrect.'
        : (err?.message || 'Unable to update password right now.');
      errEl.style.display = 'block';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Update Password';
    }
  });

  // Live Super Admin lists
  if (isSuper && typeof window.dbListen === 'function') {
    window.dbListen('passwordResetRequests', (reqObj) => {
      const listEl = document.getElementById('acctRequestsList');
      if (!listEl) return;
      const items = reqObj
        ? Object.entries(reqObj)
            .map(([k, v]) => ({ id: k, ...(v || {}) }))
            .filter(r => r.status !== 'Resolved')
            .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
        : [];

      if (items.length === 0) {
        listEl.innerHTML = '<div class="pe-acct-row-sub">No pending password or access escalation requests.</div>';
        return;
      }

      listEl.innerHTML = items.map(r => `
        <div class="pe-acct-row">
          <div class="pe-acct-row-info">
            <span class="pe-acct-row-title">${_peEsc(r.id)} &middot; ${_peEsc(r.requesterName || 'Unknown')} (${_peEsc(r.role || 'Shift Attendant')})</span>
            <span class="pe-acct-row-sub">${_peEsc(r.email || '')} &middot; ${_peEsc(r.issueType || 'Reset')}</span>
            <span class="pe-acct-row-sub">Verify: ${_peEsc(r.verificationNote || 'None')}</span>
          </div>
          <div class="pe-acct-row-actions">
            <button type="button" class="pe-mini-btn ok" data-resolve-req="${_peEsc(r.id)}">Resolve</button>
          </div>
        </div>
      `).join('');

      listEl.querySelectorAll('[data-resolve-req]').forEach(btn => {
        btn.addEventListener('click', () => {
          const reqId = btn.getAttribute('data-resolve-req');
          window.dbUpdate(`passwordResetRequests/${reqId}`, {
            status: 'Resolved',
            resolvedAt: Date.now(),
            resolvedBy: _currentAdminProfile.email || 'Super Admin'
          });
        });
      });
    });

    window.dbListen('admins', (adminsObj) => {
      const listEl = document.getElementById('acctStaffList');
      if (!listEl) return;
      const items = adminsObj
        ? Object.entries(adminsObj).map(([uid, v]) => ({ uid, ...(v || {}) }))
        : [];

      if (items.length === 0) {
        listEl.innerHTML = '<div class="pe-acct-row-sub">No staff records synced yet. Click "Save Profile Name" on the Profile tab to register this account.</div>';
        return;
      }

      listEl.innerHTML = items.map(a => {
        const isSelf = _currentAuthUser && a.uid === _currentAuthUser.uid;
        const isActive = a.active !== false;
        const nextRole = a.role === 'Super Admin' ? 'Shift Attendant' : 'Super Admin';
        return `
          <div class="pe-acct-row">
            <div class="pe-acct-row-info">
              <span class="pe-acct-row-title">${_peEsc(a.name || 'Operator')}${isSelf ? ' (You)' : ''}</span>
              <span class="pe-acct-row-sub">${_peEsc(a.email || a.uid)} &middot; ${_peEsc(a.role || 'Shift Attendant')} &middot; ${isActive ? 'Active' : 'Suspended'}</span>
            </div>
            <div class="pe-acct-row-actions">
              ${!isSelf ? `<button type="button" class="pe-mini-btn" data-toggle-role="${_peEsc(a.uid)}" data-next-role="${_peEsc(nextRole)}">Set ${_peEsc(nextRole)}</button>` : ''}
              ${!isSelf ? `<button type="button" class="pe-mini-btn ${isActive ? 'warn' : 'ok'}" data-toggle-active="${_peEsc(a.uid)}" data-next-active="${String(!isActive)}">${isActive ? 'Suspend' : 'Activate'}</button>` : ''}
            </div>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('[data-toggle-role]').forEach(btn => {
        btn.addEventListener('click', () => {
          const uid = btn.getAttribute('data-toggle-role');
          const nextRole = btn.getAttribute('data-next-role');
          window.dbUpdate(`admins/${uid}`, { role: nextRole, updatedAt: Date.now() });
        });
      });

      listEl.querySelectorAll('[data-toggle-active]').forEach(btn => {
        btn.addEventListener('click', () => {
          const uid = btn.getAttribute('data-toggle-active');
          const nextActive = btn.getAttribute('data-next-active') === 'true';
          window.dbUpdate(`admins/${uid}`, { active: nextActive, updatedAt: Date.now() });
        });
      });
    });
  }
};

// 6. Unified Modal Engine (Replaces native prompt, confirm, and alert)
window.peForm = function ({
  title = 'Park Easy',
  subtitle = '',
  fields = [],
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  showCancel = true,
  danger = false,
  onChange = null
}) {
  return new Promise((resolve) => {
    const backdrop = document.createElement('div');
    backdrop.className = 'pe-modal-backdrop';

    const form = document.createElement('form');
    form.className = 'pe-modal-card';
    form.noValidate = true;

    const titleEl = document.createElement('h3');
    titleEl.className = 'pe-modal-title';
    titleEl.textContent = title;
    form.appendChild(titleEl);

    if (subtitle) {
      const subEl = document.createElement('p');
      subEl.className = 'pe-modal-subtitle';
      subEl.textContent = subtitle;
      form.appendChild(subEl);
    }

    const inputsMap = {};

    if (fields.length > 0) {
      const fieldsWrap = document.createElement('div');
      fieldsWrap.className = 'pe-modal-fields';

      fields.forEach((f) => {
        const group = document.createElement('div');
        group.className = 'pe-modal-field';

        const label = document.createElement('label');
        label.textContent = f.label;
        group.appendChild(label);

        let control;
        if (f.type === 'select') {
          control = document.createElement('select');
          control.className = 'pe-modal-select';
          (f.options || []).forEach((opt) => {
            const optionEl = document.createElement('option');
            optionEl.value = typeof opt === 'string' ? opt : opt.value;
            optionEl.textContent = typeof opt === 'string' ? opt : opt.label;
            if (optionEl.value === String(f.value ?? '')) optionEl.selected = true;
            control.appendChild(optionEl);
          });
        } else {
          control = document.createElement('input');
          control.className = 'pe-modal-input';
          control.type = f.type || 'text';
          control.placeholder = f.placeholder || '';
          control.value = f.value ?? '';
          if (f.type === 'number') control.step = f.step || '0.01';
          if (f.uppercase) control.style.textTransform = 'uppercase';
        }

        control.name = f.name;
        inputsMap[f.name] = { el: control, cfg: f };
        group.appendChild(control);
        fieldsWrap.appendChild(group);
      });

      form.appendChild(fieldsWrap);
    }

    const errEl = document.createElement('div');
    errEl.className = 'pe-modal-error';
    form.appendChild(errEl);

    const actions = document.createElement('div');
    actions.className = 'pe-modal-actions';

    let cancelBtn = null;
    if (showCancel) {
      cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'pe-modal-btn cancel';
      cancelBtn.textContent = cancelText;
      actions.appendChild(cancelBtn);
    }

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'submit';
    confirmBtn.className = `pe-modal-btn confirm${danger ? ' danger' : ''}`;
    confirmBtn.textContent = confirmText;
    actions.appendChild(confirmBtn);

    form.appendChild(actions);
    backdrop.appendChild(form);
    document.body.appendChild(backdrop);

    requestAnimationFrame(() => backdrop.classList.add('open'));

    const firstField = fields.length > 0 ? inputsMap[fields[0].name].el : confirmBtn;
    firstField.focus();
    if (firstField.select) firstField.select();

    const getValues = () => {
      const out = {};
      Object.entries(inputsMap).forEach(([k, { el, cfg }]) => {
        const raw = el.value.trim();
        out[k] = cfg.uppercase ? raw.toUpperCase() : raw;
      });
      return out;
    };

    if (typeof onChange === 'function') {
      Object.entries(inputsMap).forEach(([k, { el }]) => {
        el.addEventListener('change', () => onChange(k, getValues(), inputsMap));
      });
    }

    const cleanup = (result) => {
      document.removeEventListener('keydown', onKeyDown);
      backdrop.classList.remove('open');
      setTimeout(() => backdrop.remove(), 160);
      resolve(result);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        cleanup(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);

    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => cleanup(null));
    }

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) cleanup(null);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      errEl.style.display = 'none';

      for (const f of fields) {
        const val = inputsMap[f.name].el.value.trim();
        if (f.required && !val) {
          errEl.textContent = `Please fill out "${f.label}".`;
          errEl.style.display = 'block';
          inputsMap[f.name].el.focus();
          return;
        }
      }

      cleanup(fields.length > 0 ? getValues() : true);
    });
  });
};

window.peConfirm = function (title, subtitle, options = {}) {
  return window.peForm({
    title,
    subtitle,
    fields: [],
    confirmText: 'Confirm',
    ...options
  }).then((res) => Boolean(res));
};

// 7. Global Header Database Sync Pill (Tracks .info/connected + ESP32 Heartbeat inside Popover)
(() => {
  function formatRelativeHeartbeat(ts) {
    if (!Number.isFinite(ts) || ts <= 0) return "No heartbeat yet";
    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 5) return "Just now";
    if (diffSec < 60) return `${diffSec}s ago`;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    return `${Math.floor(diffHr / 24)}d ago`;
  }

  function initGlobalDbSyncPill() {
    if (document.getElementById("peEsp32PillWrap")) return;

    const userProfile = document.querySelector("header .user-profile") || document.querySelector(".user-profile");
    if (!userProfile) return;

    const wrap = document.createElement("div");
    wrap.className = "pe-esp-wrap";
    wrap.id = "peEsp32PillWrap";
    wrap.innerHTML = `
      <button
        type="button"
        class="pe-esp-pill checking"
        id="peEsp32PillBtn"
        aria-haspopup="true"
        aria-expanded="false"
        title="Firebase Database Sync Status"
      >
        <span class="pe-esp-dot"></span>
        <span class="pe-esp-label-full" id="peEsp32LabelFull">Syncing...</span>
        <span class="pe-esp-label-short" id="peEsp32LabelShort">Sync</span>
      </button>

      <div class="pe-esp-popover" id="peEsp32Popover" role="dialog" aria-label="Database Sync Details">
        <div class="pe-esp-pop-head">
          <span class="pe-esp-pop-title">Firebase RTDB</span>
          <span class="pe-esp-pop-badge" id="peEsp32PopBadge">Checking</span>
        </div>
        <div class="pe-esp-pop-rows">
          <div class="pe-esp-pop-row">
            <span>Database</span>
            <strong id="peEsp32PopChannel">Connecting...</strong>
          </div>
          <div class="pe-esp-pop-row">
            <span>ESP32-MAIN</span>
            <strong id="peEsp32PopDevice">Waiting...</strong>
          </div>
          <div class="pe-esp-pop-row">
            <span>Last Heartbeat</span>
            <strong id="peEsp32PopSeen">--</strong>
          </div>
        </div>
        <a href="infra&Hardware.html" class="pe-esp-pop-link">Infrastructure &amp; Hardware &rarr;</a>
      </div>
    `;

    userProfile.insertBefore(wrap, userProfile.firstChild);

    const pillBtn = document.getElementById("peEsp32PillBtn");
    const popover = document.getElementById("peEsp32Popover");
    const labelFull = document.getElementById("peEsp32LabelFull");
    const labelShort = document.getElementById("peEsp32LabelShort");
    const popBadge = document.getElementById("peEsp32PopBadge");
    const popChannel = document.getElementById("peEsp32PopChannel");
    const popDevice = document.getElementById("peEsp32PopDevice");
    const popSeen = document.getElementById("peEsp32PopSeen");

    const closePopover = () => {
      popover.classList.remove("open");
      pillBtn.setAttribute("aria-expanded", "false");
    };

    pillBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !popover.classList.contains("open");
      popover.classList.toggle("open", willOpen);
      pillBtn.setAttribute("aria-expanded", String(willOpen));
    });

    popover.addEventListener("click", (e) => e.stopPropagation());
    document.addEventListener("click", closePopover);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePopover();
    });

    let dbStateChecked = false;
    let dbConnected = false;
    let device = null;
    let deviceReceived = false;

    function updateSyncStatus() {
      if (!dbStateChecked) {
        pillBtn.className = "pe-esp-pill checking";
        labelFull.textContent = "Syncing...";
        labelShort.textContent = "Sync";
        popBadge.className = "pe-esp-pop-badge";
        popBadge.textContent = "Checking";
        popChannel.textContent = "Connecting...";
        popDevice.textContent = "Waiting...";
        popSeen.textContent = "--";
        return;
      }

      if (!dbConnected) {
        pillBtn.className = "pe-esp-pill offline";
        labelFull.textContent = "DB Offline";
        labelShort.textContent = "Off";
        popBadge.className = "pe-esp-pop-badge offline";
        popBadge.textContent = "Offline";
        popChannel.textContent = "Disconnected";
        popDevice.textContent = "Unknown (DB Offline)";
        popSeen.textContent = "--";
        return;
      }

      pillBtn.className = "pe-esp-pill online";
      labelFull.textContent = "DB Synced";
      labelShort.textContent = "Live";
      popBadge.className = "pe-esp-pop-badge online";
      popBadge.textContent = "Synced";
      popChannel.textContent = "Connected";

      if (!deviceReceived) {
        popDevice.textContent = "Checking...";
        popSeen.textContent = "--";
        return;
      }

      const timestamp = Number(device?.lastSeenMs);
      const espOnline =
        device?.status === "Online" &&
        Number.isFinite(timestamp) &&
        timestamp > 0 &&
        Math.abs(Date.now() - timestamp) < 30000;

      popDevice.textContent = espOnline ? "Online" : "Offline";
      popSeen.textContent = formatRelativeHeartbeat(timestamp);
    }

    let attempts = 0;
    function attachFirebaseListeners() {
      if (typeof window.dbListen === "function") {
        window.dbListen(".info/connected", (isConn) => {
          dbStateChecked = true;
          dbConnected = Boolean(isConn);
          updateSyncStatus();
        });

        window.dbListen("devices/ESP32-MAIN", (data) => {
          device = data;
          deviceReceived = true;
          updateSyncStatus();
        });

        updateSyncStatus();
        setInterval(updateSyncStatus, 3000);
        return;
      }

      attempts++;
      if (attempts < 20) {
        setTimeout(attachFirebaseListeners, 250);
      } else {
        pillBtn.className = "pe-esp-pill offline";
        labelFull.textContent = "DB Error";
        labelShort.textContent = "Err";
        popBadge.className = "pe-esp-pop-badge offline";
        popBadge.textContent = "Error";
        popChannel.textContent = "Listener unavailable";
        popDevice.textContent = "Unknown";
        popSeen.textContent = "--";
      }
    }

    attachFirebaseListeners();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGlobalDbSyncPill);
  } else {
    initGlobalDbSyncPill();
  }
})();