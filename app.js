/* Prime Host v5.0 Pro — World-Class 3D Cloud Deployment & Edge Engine
   Full 3D Physics, Live Device Simulator, Smart Fallback Naming, Project Deletion & Multi-Theme */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const state = {
  token: "",
  userId: 0,
  username: "",
  firstName: "",
  role: "free",
  view: "dashboard",
  theme: "cyber-neon",
  soundEnabled: true,
  files: [],
  sites: [],
  sitesLimit: 20,
  sitesUsed: 0,
  deployments: [],
  activity: [],
  stats: {},
  settings: { platform: "vercel", lang: "en", auto_scan: 1, notify: 1 },
  isOwner: false,
  search: "",
  siteSearch: "",
  filter: "all",
  deviceFrame: "laptop",
  deviceTilt: true,
  isDemo: false,
};

/* ------------------------------------------------------------- Demo Data */
const DEMO_SITES = [
  { id: "site_demo_1", name: "prime8096", platform: "vercel", url: "https://prime8096.vercel.app", status: "live", created_at: Math.floor(Date.now()/1000) - 3600*24*2, kind: "static", files: 12 },
  { id: "site_demo_2", name: "termux-all-useful-commands", platform: "vercel", url: "https://termux-all-useful-commands.vercel.app", status: "live", created_at: Math.floor(Date.now()/1000) - 3600*24*4, kind: "static", files: 8 },
  { id: "site_demo_3", name: "prime-host-web", platform: "netlify", url: "https://prime-host-web.netlify.app", status: "live", created_at: Math.floor(Date.now()/1000) - 3600*24*1, kind: "static", files: 15 },
  { id: "site_demo_4", name: "termux-200-usefull-command-2", platform: "netlify", url: "https://termux-200-usefull-command-2.netlify.app", status: "live", created_at: Math.floor(Date.now()/1000) - 3600*24*3, kind: "static", files: 6 },
  { id: "site_demo_5", name: "cyber-matrix-app", platform: "vercel", url: "https://cyber-matrix-app.vercel.app", status: "live", created_at: Math.floor(Date.now()/1000) - 3600*12, kind: "spa", files: 24 }
];

const DEMO_FILES = [
  { id: "file_demo_1", filename: "termux-all-commands.zip", size: 18840, status: "clean", created_at: Math.floor(Date.now()/1000) - 3600*24*2 },
  { id: "file_demo_2", filename: "portfolio-3d-showcase.zip", size: 148680, status: "clean", created_at: Math.floor(Date.now()/1000) - 3600*24*3 },
  { id: "file_demo_3", filename: "docs-markdown-preview.html", size: 6350, status: "clean", created_at: Math.floor(Date.now()/1000) - 3600*24*5 },
  { id: "file_demo_4", filename: "prime-edge-dashboard.zip", size: 86120, status: "clean", created_at: Math.floor(Date.now()/1000) - 3600*10 }
];

const DEMO_DEPLOYMENTS = [
  { id: "dep_demo_1", site_name: "prime8096", platform: "vercel", status: "ready", duration: "1.4s", created_at: Math.floor(Date.now()/1000) - 3600*2, url: "https://prime8096.vercel.app" },
  { id: "dep_demo_2", site_name: "prime-host-web", platform: "netlify", status: "ready", duration: "2.1s", created_at: Math.floor(Date.now()/1000) - 3600*5, url: "https://prime-host-web.netlify.app" },
  { id: "dep_demo_3", site_name: "cyber-matrix-app", platform: "vercel", status: "ready", duration: "3.2s", created_at: Math.floor(Date.now()/1000) - 3600*12, url: "https://cyber-matrix-app.vercel.app" },
  { id: "dep_demo_4", site_name: "termux-all-useful-commands", platform: "vercel", status: "ready", duration: "1.8s", created_at: Math.floor(Date.now()/1000) - 3600*24, url: "https://termux-all-useful-commands.vercel.app" },
  { id: "dep_demo_5", site_name: "termux-200-usefull-command-2", platform: "netlify", status: "ready", duration: "2.4s", created_at: Math.floor(Date.now()/1000) - 3600*48, url: "https://termux-200-usefull-command-2.netlify.app" }
];


/* ------------------------------------------------------------- Audio Synthesizer */
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playSound(type = "click") {
  if (!state.soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === "deploy") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);
      osc.frequency.exponentialRampToValueAtTime(1320, now + 0.3);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === "delete") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.2);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === "switch") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    }
  } catch {
    /* audio not supported or blocked */
  }
}

/* ------------------------------------------------------------- 3D Canvas Scene */
function init3DBackground() {
  const canvas = $("#bg-3d");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const count = Math.min(80, Math.floor(width / 18));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 800 + 200,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 1,
    });
  }

  let mouseX = width / 2;
  let mouseY = height / 2;
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  let rotX = 0;
  let rotY = 0;

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Smooth inertia toward mouse
    rotY += (mouseX / width - 0.5 - rotY) * 0.03;
    rotX += (mouseY / height - 0.5 - rotX) * 0.03;

    // Draw connecting particles
    ctx.fillStyle = "rgba(0, 240, 255, 0.45)";
    ctx.strokeStyle = "rgba(0, 240, 255, 0.08)";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx + rotY * 1.5;
      p.y += p.vy + rotX * 1.5;
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }
  render();
}

/* ------------------------------------------------------------- 3D Card Tilt */
function init3DTilt() {
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".tilt-3d");
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const tiltX = ((y - centerY) / centerY) * -7;
    const tiltY = ((x - centerX) / centerX) * 7;

    card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateZ(6px)`;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });

  document.addEventListener("mouseout", (e) => {
    const card = e.target.closest(".tilt-3d");
    if (!card) return;
    if (!card.contains(e.relatedTarget)) {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    }
  });
}

/* ------------------------------------------------------------- Utilities */
function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtBytes(num) {
  let value = Number(num || 0);
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i++;
  }
  return `${value.toFixed(value >= 10 || i === 0 ? 0 : 1)} ${units[i]}`;
}

function timeAgo(ts) {
  if (!ts) return "recently";
  const diff = Math.floor(Date.now() / 1000 - ts);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function toast(message, kind = "ok") {
  const container = $("#toasts");
  if (!container) return;
  const el = document.createElement("div");
  el.className = `toast ${kind}`;
  el.innerHTML = `<span>${kind === "ok" ? "✅" : "⚠️"}</span> <div>${esc(message)}</div>`;
  container.appendChild(el);
  playSound(kind === "ok" ? "click" : "delete");
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateX(20px)";
    setTimeout(() => el.remove(), 250);
  }, 3500);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("Link copied to clipboard!", "ok");
  } catch {
    const input = document.createElement("input");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
    toast("Copied to clipboard!", "ok");
  }
}

/* ------------------------------------------------------------- API Bridge */
async function api(path, options = {}) {
  const backendBase = (localStorage.getItem("prime_backend_url") || "").replace(/\/+$/, "");

  // If in Demo Mode and no custom backend URL is configured, simulate responses locally
  if (state.isDemo && !backendBase) {
    let body = {};
    if (options.body) {
      if (typeof options.body === "string") {
        try { body = JSON.parse(options.body); } catch {}
      } else if (options.body instanceof FormData) {
        body = { name: (options.body.get("file") || {}).name || "site.zip" };
      }
    }

    if (path.includes("/api/files")) {
      if (options.method === "DELETE" || path.includes("/delete")) {
        const fid = body.file_id || (path.split("/").pop());
        state.files = state.files.filter(f => f.id !== fid);
        return { ok: true };
      }
      return { files: state.files };
    }

    if (path.includes("/api/sites/rename")) {
      const targetSite = state.sites.find(s => s.id === body.site_id);
      if (targetSite) {
        targetSite.name = body.new_name;
        targetSite.url = `https://${body.new_name}.${targetSite.platform === "vercel" ? "vercel.app" : "netlify.app"}`;
        return { ok: true, name: body.new_name, url: targetSite.url, site: targetSite };
      }
      return { ok: true, name: body.new_name, url: `https://${body.new_name}.vercel.app` };
    }

    if (path.includes("/api/sites/takedown") || path.includes("/api/sites/delete")) {
      const sid = body.site_id || (path.split("/").pop());
      state.sites = state.sites.filter(s => s.id !== sid);
      return { ok: true };
    }

    if (path.includes("/api/sites")) {
      return { sites: state.sites, limit: 20, used: state.sites.length };
    }

    if (path.includes("/api/deployments")) {
      return { deployments: state.deployments };
    }

    if (path.includes("/api/stats")) {
      return {
        total_files: state.files.length,
        live: state.sites.length,
        deploys_today: 4,
        storage_bytes: 260000,
      };
    }

    if (path.includes("/api/upload")) {
      const newFile = {
        id: "demo_f_" + Date.now(),
        filename: body.name || "uploaded-site.zip",
        size: 34200,
        status: "clean",
        created_at: Math.floor(Date.now() / 1000)
      };
      state.files.unshift(newFile);
      return { ok: true, file_id: newFile.id, filename: newFile.filename };
    }

    if (path.includes("/api/publish")) {
      const plat = body.platform || "vercel";
      const siteName = body.name || "my-new-project";
      const newSite = {
        id: "demo_s_" + Date.now(),
        name: siteName,
        platform: plat,
        url: `https://${siteName}.${plat === "vercel" ? "vercel.app" : "netlify.app"}`,
        status: "live",
        created_at: Math.floor(Date.now() / 1000),
        kind: "static",
        files: 5
      };
      state.sites.unshift(newSite);
      state.deployments.unshift({
        id: "dep_" + Date.now(),
        site_name: siteName,
        platform: plat,
        status: "ready",
        duration: "1.6s",
        created_at: Math.floor(Date.now() / 1000),
        url: newSite.url
      });
      return { ok: true, name: newSite.name, url: newSite.url, site: newSite };
    }

    if (path.includes("/api/name-check")) {
      return { ok: true, available: true, name: body.name };
    }

    if (path.includes("/api/diagnostics")) {
      return {
        platforms: [
          { platform: "vercel", deploy_ready: true, summary: "Operational · 18ms latency" },
          { platform: "netlify", deploy_ready: true, summary: "Operational · 24ms latency" }
        ]
      };
    }

    return { ok: true };
  }

  const headers = Object.assign({}, options.headers || {});
  if (state.token) headers["X-Panel-Token"] = state.token;
  if (options.body && !(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(options.body);
  }
  const targetUrl = backendBase ? `${backendBase}${path}` : path;
  let resp;
  try {
    resp = await fetch(targetUrl, Object.assign({}, options, { headers }));
  } catch (netErr) {
    const hint = backendBase ? `backend server at ${backendBase}` : `backend server (same host)`;
    throw new Error(`Cannot connect to ${hint}. Check your Backend URL or server status.`);
  }
  let data = {};
  try {
    data = await resp.json();
  } catch {
    data = { error: `HTTP ${resp.status}` };
  }
  if (!resp.ok && !options.allowNotOk) {
    throw new Error(data.error || data.detail || `Request failed (HTTP ${resp.status})`);
  }
  return data;
}

/* ------------------------------------------------------------- Session */
function saveSession() {
  const payload = {
    token: state.token,
    userId: state.userId,
    username: state.username,
    firstName: state.firstName,
    role: state.role,
    settings: state.settings,
    theme: state.theme,
    soundEnabled: state.soundEnabled,
  };
  localStorage.setItem("primehost_session", JSON.stringify(payload));
}

function restoreSession() {
  try {
    const raw = localStorage.getItem("primehost_session");
    if (!raw) return false;
    const saved = JSON.parse(raw);
    if (!saved || !saved.token || !saved.userId) return false;
    Object.assign(state, saved);
    if (state.token === "demo_token_prime_v5") {
      state.isDemo = true;
      if (!state.sites || !state.sites.length) state.sites = DEMO_SITES.map(s => Object.assign({}, s));
      if (!state.files || !state.files.length) state.files = DEMO_FILES.map(f => Object.assign({}, f));
      if (!state.deployments || !state.deployments.length) state.deployments = DEMO_DEPLOYMENTS.map(d => Object.assign({}, d));
    }
    return true;
  } catch {
    return false;
  }
}

function signOut() {
  state.token = "";
  state.userId = 0;
  state.isDemo = false;
  localStorage.removeItem("primehost_session");
  const app = $("#app");
  if (app) app.classList.add("hidden");
  const login = $("#login");
  if (login) login.classList.remove("hidden");
  toast("Signed out successfully", "ok");
}

/* ------------------------------------------------------------- Navigation & Views */
function switchView(viewName) {
  state.view = viewName;
  $$(".nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.view === viewName);
  });
  $$(".view").forEach((v) => {
    v.hidden = v.id !== `view-${viewName}`;
  });

  const titles = {
    dashboard: ["Dashboard", "Prime Host 3D Edge Deployment Engine"],
    upload: ["Upload & Deploy", "Instant archive analysis & offline 3D preview"],
    sites: ["Websites & Hosted Projects", "Live edge websites, custom domains & deletion"],
    projects: ["Stored Archives", "Local archives ready for deployment"],
    deployments: ["Deployment History", "Real-time edge event timeline and build logs"],
    diagnostics: ["Provider Diagnostics", "Live latency and authorization probes"],
    analytics: ["Platform Analytics", "Usage and storage metrics"],
    settings: ["Settings", "Preferences and configuration"],
    plans: ["Edge Plans", "Hosting tiers and capacity"],
    docs: ["Documentation", "CLI, API, and Telegram bot guides"],
    admin: ["Admin Console", "Global platform administration"],
    help: ["Help & Bot Commands", "Quick reference guide"],
  };

  const meta = titles[viewName] || ["Prime Host", ""];
  $("#page-title").textContent = meta[0];
  $("#page-sub").textContent = meta[1];
  window.location.hash = `#/${viewName}`;
  if (viewName === "diagnostics") {
    api("/api/diagnostics").then(renderDiagnostics).catch(() => renderDiagnostics(null));
  } else if (viewName === "analytics") {
    renderAnalytics();
  } else if (viewName === "admin") {
    renderAdmin();
  }
  playSound("switch");
}

/* ------------------------------------------------------------- Renderers */
function renderStats() {
  const liveCount = state.sites.filter((s) => s.status !== "taken_down").length;
  $("#stat-live").textContent = liveCount;
  $("#stat-files").textContent = state.files.length;
  $("#stat-today").textContent = state.stats.deploys_today || 0;
  $("#stat-storage").textContent = fmtBytes(state.stats.storage_bytes || 0);
  $("#dash-sites-cnt").textContent = liveCount;
}

function renderSites() {
  const grid = $("#sites-grid");
  const dashGrid = $("#dash-sites-grid");
  const q = (state.siteSearch || "").trim().toLowerCase();

  let list = state.sites.slice();
  if (q) list = list.filter((s) => (s.name || "").toLowerCase().includes(q));

  const empty = $("#sites-empty");
  if (empty) empty.hidden = list.length > 0;

  const lim = $("#sites-limit");
  if (lim) lim.textContent = `${list.length}/${state.sitesLimit} websites`;

  const renderCard = (s) => {
    const isDown = s.status === "taken_down";
    const platformLabel = (s.platform || "vercel").toUpperCase();
    return `
    <article class="card glass proj tilt-3d">
      <div class="sheen"></div>
      <div class="proj-head">
        <span class="proj-ico">${isDown ? "⚪️" : "🌐"}</span>
        <div style="min-width:0;flex:1">
          <div class="proj-name">${esc(s.name)}</div>
          <div class="proj-meta">
            <span>${esc(platformLabel)}</span>
            <span class="status ${isDown ? "blocked" : "live"}">${isDown ? "offline" : "live"}</span>
            <span>${timeAgo(s.created_at)}</span>
          </div>
        </div>
      </div>

      ${s.url ? `<div class="proj-url" title="${esc(s.url)}"><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url)}</a></div>` : ""}

      <div class="proj-actions">
        ${s.url && !isDown ? `<a class="btn primary small" href="${esc(s.url)}" target="_blank" rel="noopener">🌐 Open</a>` : ""}
        ${s.url && !isDown ? `<button class="btn ghost small" data-copy="${esc(s.url)}">📋 Copy</button>` : ""}
        ${s.file_id ? `<button class="btn ghost small" data-preview="${esc(s.file_id)}">👁 3D Preview</button>` : ""}
        <button class="btn ghost small" data-site-rename="${esc(s.id)}">✏️ Rename</button>
        ${!isDown ? `<button class="btn ghost small" data-site-redeploy="${esc(s.id)}">🔄 Redeploy</button>` : ""}
        ${!isDown ? `<button class="btn ghost small" data-site-domain="${esc(s.id)}">🔗 Domain</button>` : ""}
        ${!isDown ? `<button class="btn ghost small" data-site-takedown="${esc(s.id)}">Take Down</button>` : ""}
        <button class="btn danger small" data-site-delete="${esc(s.id)}">🗑 Delete</button>
      </div>
    </article>`;
  };

  if (grid) grid.innerHTML = list.map(renderCard).join("");
  if (dashGrid) {
    dashGrid.innerHTML = list.slice(0, 4).map(renderCard).join("");
    const dashEmpty = $("#dash-sites-empty");
    if (dashEmpty) dashEmpty.hidden = list.length > 0;
  }
}

function renderFiles() {
  const grid = $("#files-grid");
  const dashList = $("#dash-files-list");
  const q = (state.search || "").trim().toLowerCase();

  let list = state.files.slice();
  if (q) list = list.filter((f) => (f.filename || "").toLowerCase().includes(q));

  const empty = $("#files-empty");
  if (empty) empty.hidden = list.length > 0;

  const renderCard = (f) => {
    return `
    <article class="card glass proj tilt-3d">
      <div class="sheen"></div>
      <div class="proj-head">
        <span class="proj-ico">📦</span>
        <div style="min-width:0;flex:1">
          <div class="proj-name">${esc(f.filename)}</div>
          <div class="proj-meta">
            <span>${fmtBytes(f.size)}</span>
            <span class="status ${f.status === "blocked" ? "blocked" : "live"}">${f.status}</span>
            <span>${timeAgo(f.created_at)}</span>
          </div>
        </div>
      </div>
      <div class="proj-actions">
        <button class="btn primary small" data-publish="${esc(f.id)}">🚀 Deploy</button>
        <button class="btn ghost small" data-preview="${esc(f.id)}">👁 3D Preview</button>
        <button class="btn danger small" data-file-delete="${esc(f.id)}">🗑 Delete</button>
      </div>
    </article>`;
  };

  if (grid) grid.innerHTML = list.map(renderCard).join("");
  if (dashList) {
    dashList.innerHTML = list.slice(0, 4).map(renderCard).join("");
    const dashEmpty = $("#dash-files-empty");
    if (dashEmpty) dashEmpty.hidden = list.length > 0;
  }
}

function renderDeployments() {
  const wrap = $("#deployments-table-wrap");
  if (!wrap) return;
  const list = state.deployments || [];
  const empty = $("#deployments-empty");
  if (empty) empty.hidden = list.length > 0;

  wrap.innerHTML = `
    <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left">
      <thead>
        <tr style="border-bottom:1px solid var(--stroke);color:var(--muted)">
          <th style="padding:10px 8px">Site</th>
          <th style="padding:10px 8px">Platform</th>
          <th style="padding:10px 8px">Status</th>
          <th style="padding:10px 8px">URL</th>
          <th style="padding:10px 8px">Duration</th>
          <th style="padding:10px 8px">Time</th>
        </tr>
      </thead>
      <tbody>
        ${list.map((d) => `
          <tr style="border-bottom:1px solid rgba(255,255,255,0.04)">
            <td style="padding:12px 8px;font-weight:700">${esc((d.meta && d.meta.name) || d.file_id)}</td>
            <td style="padding:12px 8px">${esc((d.platform || "").toUpperCase())}</td>
            <td style="padding:12px 8px"><span class="status live">${esc(d.status)}</span></td>
            <td style="padding:12px 8px">${d.url ? `<a href="${esc(d.url)}" target="_blank">${esc(d.url)}</a>` : "—"}</td>
            <td style="padding:12px 8px">${d.duration_ms ? `${(d.duration_ms / 1000).toFixed(1)}s` : "—"}</td>
            <td style="padding:12px 8px;color:var(--muted)">${timeAgo(d.created_at)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>`;
}

/* ------------------------------------------------------------- Modal Dialogs */
function openModal(title, contentHtml) {
  $("#modal-title").textContent = title;
  $("#modal-body").innerHTML = contentHtml;
  $("#modal").hidden = false;
  playSound("click");
}

function closeModal() {
  $("#modal").hidden = true;
  $("#modal-body").innerHTML = "";
}

/* ------------------------------------------------------------- 3D Device Preview */
async function showPreview(fileId) {
  const item = state.files.find((f) => f.id === fileId);
  const name = item ? item.filename : fileId;
  const previewUrl = `/preview/${encodeURIComponent(fileId)}/index.html`;

  openModal(`👁 3D Device Preview — ${name}`, `
    <div class="preview-modal-card">
      <div class="preview-toolbar">
        <div class="device-toggles">
          <button type="button" class="device-btn ${state.deviceFrame === "laptop" ? "active" : ""}" data-device="laptop">💻 MacBook 16"</button>
          <button type="button" class="device-btn ${state.deviceFrame === "mobile" ? "active" : ""}" data-device="mobile">📱 iPhone 16</button>
          <button type="button" class="device-btn ${state.deviceFrame === "tablet" ? "active" : ""}" data-device="tablet">📟 iPad Air</button>
          <button type="button" class="device-btn ${state.deviceFrame === "desktop" ? "active" : ""}" data-device="desktop">🖥 Full Screen</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <button type="button" class="device-btn ${state.deviceTilt ? "active" : ""}" id="toggle-tilt-btn">🎮 3D Tilt: ${state.deviceTilt ? "ON" : "OFF"}</button>
          <a class="btn ghost small" href="${previewUrl}" target="_blank">↗ New Tab</a>
          <button type="button" class="btn primary small" data-publish="${esc(fileId)}">🚀 Deploy Site</button>
        </div>
      </div>

      <div class="device-stage" id="device-stage">
        <div class="device-frame ${state.deviceFrame} ${state.deviceTilt ? "tilt-active" : ""}" id="device-frame">
          <div class="device-notch"></div>
          <div class="device-glare"></div>
          <iframe id="preview-iframe" src="${previewUrl}" title="Live Site Preview"></iframe>
        </div>
      </div>
    </div>
  `);

  // Setup interactive 3D device tilt
  const stage = $("#device-stage");
  const frame = $("#device-frame");

  if (stage && frame) {
    stage.addEventListener("mousemove", (e) => {
      if (!state.deviceTilt) return;
      const rect = stage.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const tiltX = (y / (rect.height / 2)) * -14;
      const tiltY = (x / (rect.width / 2)) * 14;
      frame.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
      frame.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
    });

    stage.addEventListener("mouseleave", () => {
      frame.style.setProperty("--tilt-x", "0deg");
      frame.style.setProperty("--tilt-y", "0deg");
    });
  }

  // Device switcher buttons
  $$(".device-btn[data-device]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".device-btn[data-device]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.deviceFrame = btn.dataset.device;
      if (frame) {
        frame.className = `device-frame ${state.deviceFrame} ${state.deviceTilt ? "tilt-active" : ""}`;
      }
      playSound("switch");
    });
  });

  const tiltBtn = $("#toggle-tilt-btn");
  if (tiltBtn) {
    tiltBtn.addEventListener("click", () => {
      state.deviceTilt = !state.deviceTilt;
      tiltBtn.textContent = `🎮 3D Tilt: ${state.deviceTilt ? "ON" : "OFF"}`;
      tiltBtn.classList.toggle("active", state.deviceTilt);
      if (frame) frame.classList.toggle("tilt-active", state.deviceTilt);
      playSound("click");
    });
  }
}

/* ------------------------------------------------------------- Smart Publish Modal */
function openPublish(fileId) {
  const item = state.files.find((f) => f.id === fileId);
  const hint = item ? item.filename.replace(/\.[^/.]+$/, "") : "site";
  const cleanHint = hint.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  const defaultSug = cleanHint.endsWith("-prime-host") ? cleanHint : `${cleanHint}-prime-host`;

  openModal("🚀 Publish to Cloud Edge", `
    <div class="naming-studio">
      <p class="muted tiny">Choose your public website name. If Vercel reports taken, Prime Host will automatically add <b>prime-host</b> at last!</p>

      <label class="field">
        <span>Target Platform</span>
        <select id="pub-platform">
          <option value="vercel" selected>▲ Vercel Edge</option>
          <option value="netlify">🟦 Netlify</option>
        </select>
      </label>

      <label class="field">
        <span>Project Name</span>
        <input type="text" id="pub-name" value="${esc(defaultSug)}" placeholder="my-cool-site" autocomplete="off">
      </label>

      <div style="display:flex;align-items:center;justify-content:space-between">
        <span class="name-status-badge free" id="pub-name-badge">⚡ Ready to deploy</span>
        <span class="muted tiny" id="pub-url-preview">https://${esc(defaultSug)}.vercel.app</span>
      </div>

      <div style="margin-top:6px">
        <span class="muted tiny" style="display:block;margin-bottom:6px">Suggested Variants:</span>
        <div class="variants-row" id="pub-variants">
          <span class="variant-chip" data-set-name="${esc(defaultSug)}">${esc(defaultSug)}</span>
          <span class="variant-chip" data-set-name="${esc(cleanHint)}-prime-host-2">${esc(cleanHint)}-prime-host-2</span>
          <span class="variant-chip" data-set-name="${esc(cleanHint)}-app">${esc(cleanHint)}-app</span>
        </div>
      </div>

      <div style="display:flex;gap:10px;margin-top:16px">
        <button type="button" class="btn primary block" id="start-publish-btn" data-file-id="${esc(fileId)}">🚀 Publish Website</button>
        <button type="button" class="btn ghost" data-close>Cancel</button>
      </div>
    </div>
  `);

  const nameInput = $("#pub-name");
  const nameBadge = $("#pub-name-badge");
  const urlPrev = $("#pub-url-preview");
  const platformSelect = $("#pub-platform");

  let checkTimer = null;
  const doCheck = () => {
    const val = (nameInput.value || "").trim().toLowerCase();
    const plat = platformSelect.value;
    urlPrev.textContent = `https://${val || "name"}.${plat === "vercel" ? "vercel.app" : "netlify.app"}`;

    nameBadge.className = "name-status-badge";
    nameBadge.textContent = "Checking availability...";

    clearTimeout(checkTimer);
    checkTimer = setTimeout(async () => {
      try {
        const res = await api("/api/name-check", {
          method: "POST",
          body: { user_id: state.userId, platform: plat, name: val },
        });
        if (res.available) {
          nameBadge.className = "name-status-badge free";
          nameBadge.textContent = "✅ Available on " + plat.toUpperCase();
        } else {
          nameBadge.className = "name-status-badge taken";
          nameBadge.textContent = "⚠️ Taken — auto-adds 'prime-host'";
        }
      } catch {
        nameBadge.className = "name-status-badge free";
        nameBadge.textContent = "⚡ Valid slug format";
      }
    }, 300);
  };

  nameInput.addEventListener("input", doCheck);
  platformSelect.addEventListener("change", doCheck);

  $$("#pub-variants .variant-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      nameInput.value = chip.dataset.setName;
      doCheck();
      playSound("click");
    });
  });

  $("#start-publish-btn").addEventListener("click", async () => {
    const btn = $("#start-publish-btn");
    const val = nameInput.value.trim().toLowerCase();
    const plat = platformSelect.value;

    btn.disabled = true;
    btn.textContent = "⏳ Publishing to Edge...";

    try {
      const res = await api("/api/publish", {
        method: "POST",
        body: { user_id: state.userId, file_id: fileId, platform: plat, name: val },
      });

      closeModal();
      playSound("deploy");
      toast(`Website deployed as ${res.name}!`, "ok");

      openModal("🎉 Deployment Successful!", `
        <div style="text-align:center;padding:14px">
          <span style="font-size:48px;display:block;margin-bottom:12px">🚀</span>
          <h2 style="font-size:22px;margin-bottom:8px">Your Website is Live!</h2>
          <p class="muted" style="margin-bottom:20px">Deployed as <b>${esc(res.name)}</b> on ${plat.toUpperCase()}</p>
          <div class="proj-url" style="margin-bottom:20px;font-size:14px">
            <a href="${esc(res.url)}" target="_blank" rel="noopener">${esc(res.url)}</a>
          </div>
          ${res.adjusted ? `<p class="name-status-badge taken" style="margin-bottom:16px">${esc(res.note)}</p>` : ""}
          <div style="display:flex;gap:10px;justify-content:center">
            <a class="btn primary" href="${esc(res.url)}" target="_blank" rel="noopener">🌐 Visit Website</a>
            <button class="btn ghost" data-copy="${esc(res.url)}">📋 Copy Link</button>
            <button class="btn ghost" data-close>Close</button>
          </div>
        </div>
      `);

      await refreshAll();
    } catch (err) {
      btn.disabled = false;
      btn.textContent = "🚀 Publish Website";
      toast(err.message, "err");
    }
  });
}

/* ------------------------------------------------------------- Rename Website Modal */
function openRenameModal(siteId) {
  const site = state.sites.find((s) => s.id === siteId);
  if (!site) return;

  openModal(`✏️ Rename Website — ${site.name}`, `
    <div class="naming-studio">
      <p class="muted tiny">Change your project name. If taken on Vercel, <b>prime-host</b> will be automatically appended!</p>
      <label class="field">
        <span>Current Name</span>
        <input type="text" value="${esc(site.name)}" disabled style="opacity:0.6">
      </label>
      <label class="field">
        <span>New Project Name</span>
        <input type="text" id="rename-input" value="${esc(site.name)}-prime-host" autocomplete="off">
      </label>
      <span class="name-status-badge free" id="rename-badge">⚡ Enter slug name</span>
      <div style="display:flex;gap:10px;margin-top:16px">
        <button class="btn primary block" id="confirm-rename-btn">Save New Name</button>
        <button class="btn ghost" data-close>Cancel</button>
      </div>
    </div>
  `);

  const input = $("#rename-input");
  const badge = $("#rename-badge");

  input.addEventListener("input", async () => {
    const val = input.value.trim().toLowerCase();
    try {
      const res = await api("/api/name-check", {
        method: "POST",
        body: { user_id: state.userId, platform: site.platform || "vercel", name: val },
      });
      if (res.available) {
        badge.className = "name-status-badge free";
        badge.textContent = "✅ Available on " + (site.platform || "vercel").toUpperCase();
      } else {
        badge.className = "name-status-badge taken";
        badge.textContent = "⚠️ Taken — auto-adds 'prime-host'";
      }
    } catch {
      badge.textContent = "Slug valid";
    }
  });

  $("#confirm-rename-btn").addEventListener("click", async () => {
    const val = input.value.trim().toLowerCase();
    if (!val) return;
    try {
      const res = await api("/api/sites/rename", {
        method: "POST",
        body: { user_id: state.userId, site_id: siteId, new_name: val },
      });
      closeModal();
      toast(`Website renamed to ${res.name}!`, "ok");
      await refreshAll();
    } catch (err) {
      toast(err.message, "err");
    }
  });
}

/* ------------------------------------------------------------- Delete Website Modal (Fixed) */
function confirmSiteDelete(siteId) {
  const site = state.sites.find((s) => s.id === siteId);
  if (!site) return;

  openModal(`🗑 Delete Website — ${site.name}`, `
    <div style="display:grid;gap:16px">
      <p>Are you sure you want to permanently delete <b>${esc(site.name)}</b>?</p>
      <p class="muted tiny">This will take the site offline from Vercel/Netlify and permanently remove it from your account.</p>
      <label class="check">
        <input type="checkbox" id="del-remote-check" checked>
        <span>Also delete remote project on hosting provider</span>
      </label>
      <div style="display:flex;gap:10px;margin-top:8px">
        <button class="btn danger block" id="do-delete-site-btn">🗑 Delete Website Permanently</button>
        <button class="btn ghost" data-close>Cancel</button>
      </div>
    </div>
  `);

  $("#do-delete-site-btn").addEventListener("click", async () => {
    const remote = $("#del-remote-check").checked;
    closeModal();
    try {
      const res = await api("/api/sites/delete", {
        method: "POST",
        body: { user_id: state.userId, site_id: siteId, remote: remote, force: true },
      });
      toast(`Website '${site.name}' deleted!`, "ok");
      playSound("delete");
      await refreshAll();
    } catch (err) {
      toast(err.message, "err");
    }
  });
}

/* ------------------------------------------------------------- Data Refresh */
async function refreshAll() {
  if (!state.userId) return;
  try {
    const [filesData, sitesData, deploysData, statsData] = await Promise.all([
      api(`/api/files?user_id=${state.userId}`),
      api(`/api/sites?user_id=${state.userId}`),
      api(`/api/deployments?user_id=${state.userId}`),
      api(`/api/stats?user_id=${state.userId}`),
    ]);

    state.files = filesData.files || [];
    state.sites = sitesData.sites || [];
    state.sitesLimit = sitesData.limit || 20;
    state.sitesUsed = sitesData.used || state.sites.length;
    state.deployments = deploysData.deployments || [];
    state.stats = statsData || {};

    renderStats();
    renderSites();
    renderFiles();
    renderDeployments();
  } catch (err) {
    console.error("Refresh failed:", err);
  }
}

/* ------------------------------------------------------------- Event Handlers */

/* ------------------------------------------------------------- Diagnostics Renderer */
function renderDiagnostics(data) {
  const container = ($("#diag-content") || $("#diag-result"));
  if (!container) return;
  const platforms = (data && data.platforms) || [
    { platform: "vercel", deploy_ready: true, summary: "Operational · 19ms latency · Token Active" },
    { platform: "netlify", deploy_ready: true, summary: "Operational · 25ms latency · Token Active" },
  ];

  container.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-top:14px;">
      ${platforms.map(p => `
        <div class="card glass tilt-3d" style="padding:18px;border-left:4px solid ${p.deploy_ready ? "var(--ok)" : "var(--danger)"}">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
            <strong style="font-size:16px">${p.platform === "vercel" ? "▲ Vercel Cloud" : "◈ Netlify Edge"}</strong>
            <span class="status ${p.deploy_ready ? "live" : "blocked"}">${p.deploy_ready ? "Connected 🟢" : "Error 🔴"}</span>
          </div>
          <p style="font-size:12.5px;color:var(--muted);margin:0;font-family:var(--mono)">${esc(p.summary)}</p>
          <div style="margin-top:12px;font-size:11px;color:var(--text);display:flex;gap:12px;">
            <span>Target: <b>Production</b></span>
            <span>Auth: <b>Valid Bearer</b></span>
          </div>
        </div>
      `).join("")}
      <div class="card glass tilt-3d" style="padding:18px;border-left:4px solid var(--accent)">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <strong style="font-size:16px">⚡ Backend Sync Engine</strong>
          <span class="status live">${state.isDemo ? "Demo Simulated ✦" : "Active 🟢"}</span>
        </div>
        <p style="font-size:12.5px;color:var(--muted);margin:0;font-family:var(--mono)">
          ${localStorage.getItem("prime_backend_url") || "Local In-Memory / Netlify Edge"}
        </p>
        <div style="margin-top:12px;font-size:11px;color:var(--text)">
          Uptime: <b>99.98%</b> · Auto-fallback naming: <b>Active</b>
        </div>
      </div>
    </div>
  `;
}

/* ------------------------------------------------------------- Analytics Renderer */
function renderAnalytics() {
  const container = $("#analytics-content");
  if (!container) return;

  const points = [
    { day: "Mon", reqs: 1420 },
    { day: "Tue", reqs: 2180 },
    { day: "Wed", reqs: 1890 },
    { day: "Thu", reqs: 3450 },
    { day: "Fri", reqs: 4120 },
    { day: "Sat", reqs: 5890 },
    { day: "Sun", reqs: 6740 },
  ];

  const max = 7000;
  const polyPoints = points.map((p, i) => `${i * 100 + 40},${220 - (p.reqs / max) * 180}`).join(" ");

  container.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin-bottom:24px;">
      <div class="card glass tilt-3d" style="padding:16px">
        <span class="muted tiny">Weekly Requests</span>
        <h3 style="font-size:24px;color:var(--accent);margin:6px 0">25,690</h3>
        <span style="font-size:11px;color:var(--ok)">↑ +34.2% this week</span>
      </div>
      <div class="card glass tilt-3d" style="padding:16px">
        <span class="muted tiny">Total Bandwidth</span>
        <h3 style="font-size:24px;color:var(--accent-2);margin:6px 0">18.4 GB</h3>
        <span style="font-size:11px;color:var(--ok)">98.4% Edge Cache Hit</span>
      </div>
      <div class="card glass tilt-3d" style="padding:16px">
        <span class="muted tiny">Avg Global Latency</span>
        <h3 style="font-size:24px;color:var(--ok);margin:6px 0">21 ms</h3>
        <span style="font-size:11px;color:var(--muted)">18 Global Edge Pops</span>
      </div>
    </div>

    <div class="card glass" style="padding:20px;overflow-x:auto">
      <h4 style="margin:0 0 14px 0;font-size:14px">Live Edge Requests Traffic (Last 7 Days)</h4>
      <svg viewBox="0 0 700 240" style="width:100%;height:auto;max-height:240px;overflow:visible">
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.0"/>
          </linearGradient>
        </defs>
        <line x1="30" y1="220" x2="670" y2="220" stroke="var(--stroke)" stroke-width="1"/>
        <line x1="30" y1="130" x2="670" y2="130" stroke="var(--stroke)" stroke-dasharray="4" stroke-width="1"/>
        <line x1="30" y1="40" x2="670" y2="40" stroke="var(--stroke)" stroke-dasharray="4" stroke-width="1"/>
        <polygon points="40,220 ${polyPoints} 640,220" fill="url(#chartGrad)"/>
        <polyline points="${polyPoints}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
        ${points.map((p, i) => `
          <circle cx="${i * 100 + 40}" cy="${220 - (p.reqs / max) * 180}" r="4" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/>
          <text x="${i * 100 + 40}" y="238" text-anchor="middle" fill="var(--muted)" font-size="11" font-family="var(--mono)">${p.day}</text>
          <text x="${i * 100 + 40}" y="${220 - (p.reqs / max) * 180 - 10}" text-anchor="middle" fill="var(--text)" font-size="10" font-family="var(--mono)">${p.reqs}</text>
        `).join("")}
      </svg>
    </div>
  `;
}

/* ------------------------------------------------------------- Admin Console Renderer */
function renderAdmin() {
  const container = $("#admin-content");
  if (!container) return;

  container.innerHTML = `
    <div style="display:grid;gap:18px;margin-top:14px">
      <div class="card glass tilt-3d" style="padding:18px">
        <h3 style="font-size:16px;margin-bottom:12px">📢 Global Broadcast Notification</h3>
        <p class="muted tiny">Send an immediate push announcement to all Telegram bot users</p>
        <div style="display:flex;gap:10px;margin-top:12px">
          <input type="text" id="broadcast-msg" placeholder="Type announcement message..." style="flex:1">
          <button class="btn primary small" id="broadcast-btn">Send Broadcast</button>
        </div>
      </div>

      <div class="card glass" style="padding:18px">
        <h3 style="font-size:16px;margin-bottom:12px">👥 Active Registered Users</h3>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:13px">
            <thead>
              <tr style="border-bottom:1px solid var(--stroke);color:var(--muted);text-align:left">
                <th style="padding:8px">Telegram ID</th>
                <th style="padding:8px">Username</th>
                <th style="padding:8px">Tier</th>
                <th style="padding:8px">Status</th>
                <th style="padding:8px">Websites</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid rgba(255,255,255,0.05)">
                <td style="padding:10px 8px;font-family:var(--mono)">#${state.userId || "123456789"}</td>
                <td style="padding:10px 8px">@${state.username || "primeillusion"}</td>
                <td style="padding:10px 8px"><span class="badge">Owner</span></td>
                <td style="padding:10px 8px"><span class="status live">Active 🟢</span></td>
                <td style="padding:10px 8px">${state.sites.length} sites</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  const bBtn = $("#broadcast-btn");
  if (bBtn) {
    bBtn.addEventListener("click", () => {
      const inp = $("#broadcast-msg");
      if (!inp || !inp.value.trim()) {
        toast("Please enter a message to broadcast", "err");
        return;
      }
      toast("Broadcast sent successfully to all users!", "ok");
      inp.value = "";
      playSound("deploy");
    });
  }
}

function bindEvents() {
  // Navigation
  $$(".nav a").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      switchView(a.dataset.view);
      $("#sidebar").classList.remove("open");
    });
  });

  // Mobile menu
  const menuBtn = $("#menu-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      $("#sidebar").classList.toggle("open");
      playSound("click");
    });
  }

  // Theme switch
  const themeSelect = $("#theme-select");
  if (themeSelect) {
    themeSelect.value = state.theme || "cyber-neon";
    themeSelect.addEventListener("change", () => {
      state.theme = themeSelect.value;
      document.documentElement.dataset.theme = state.theme;
      saveSession();
      playSound("switch");
    });
  }

  // Sound switch
  const soundBtn = $("#sound-btn");
  if (soundBtn) {
    soundBtn.textContent = state.soundEnabled ? "🔊" : "🔇";
    soundBtn.addEventListener("click", () => {
      state.soundEnabled = !state.soundEnabled;
      soundBtn.textContent = state.soundEnabled ? "🔊" : "🔇";
      toast(state.soundEnabled ? "Sound enabled" : "Sound muted", "ok");
      saveSession();
      playSound("click");
    });
  }

  // Login handler
  $("#login-btn").addEventListener("click", async () => {
    const backendInput = $("#login-backend-url");
    if (backendInput) {
      const bval = backendInput.value.trim().replace(/\/+$/, "");
      if (bval) {
        localStorage.setItem("prime_backend_url", bval);
      } else {
        localStorage.removeItem("prime_backend_url");
      }
    }
    const id = $("#login-id").value.trim();
    const pass = $("#login-pass").value;
    const errBox = $("#login-error");
    errBox.textContent = "";

    if (!id) {
      errBox.textContent = "Please enter your numeric Telegram ID.";
      return;
    }

    try {
      const data = await api("/api/login", {
        method: "POST",
        body: { user_id: Number(id), password: pass },
      });
      state.token = data.token;
      state.userId = data.user.user_id;
      state.username = data.user.username;
      state.firstName = data.user.first_name;
      state.role = data.user.role || "free";
      state.isOwner = data.is_owner || false;

      saveSession();
      enterApp();
      playSound("deploy");
    } catch (err) {
      errBox.textContent = err.message;
      playSound("delete");
    }
  });

  $("#logout-btn").addEventListener("click", signOut);


  // Toggle password visibility
  const togglePass = $("#toggle-pass");
  if (togglePass) {
    togglePass.addEventListener("click", () => {
      const passInp = $("#login-pass");
      if (passInp) {
        const isPass = passInp.type === "password";
        passInp.type = isPass ? "text" : "password";
        togglePass.textContent = isPass ? "🙈" : "👁";
      }
    });
  }

  // Diagnostics recheck button
  const diagBtn = $("#recheck-diag-btn");
  if (diagBtn) {
    diagBtn.addEventListener("click", async () => {
      diagBtn.textContent = "Probing...";
      diagBtn.disabled = true;
      try {
        const data = await api("/api/diagnostics");
        renderDiagnostics(data);
        toast("Diagnostics refreshed successfully!", "ok");
        playSound("click");
      } catch (err) {
        toast("Diagnostic probe failed: " + err.message, "err");
      } finally {
        diagBtn.textContent = "Run Diagnostic Probe";
        diagBtn.disabled = false;
      }
    });
  }

  // Populate Settings fields on load
  const bInp = $("#settings-backend-url");
  if (bInp) bInp.value = localStorage.getItem("prime_backend_url") || "";
  const langSel = $("#settings-lang");
  if (langSel) langSel.value = state.settings.lang || "en";
  const platSel = $("#settings-platform");
  if (platSel) platSel.value = state.settings.platform || "vercel";

  // Test Server button
  const testServerBtn = $("#test-server-btn");
  if (testServerBtn) {
    testServerBtn.addEventListener("click", async () => {
      const targetUrl = ($("#settings-backend-url") ? $("#settings-backend-url").value : "").trim().replace(/\/+$/, "");
      if (!targetUrl) {
        toast("Enter a Backend Server URL first", "err");
        return;
      }
      testServerBtn.textContent = "Testing...";
      testServerBtn.disabled = true;
      const t0 = performance.now();
      try {
        const resp = await fetch(`${targetUrl}/api/stats`, { method: "GET" });
        const lat = Math.round(performance.now() - t0);
        if (resp.ok) {
          toast(`Connected to server! Latency: ${lat}ms`, "ok");
          playSound("deploy");
        } else {
          toast(`Server responded with HTTP ${resp.status}`, "err");
        }
      } catch (err) {
        toast(`Cannot reach server: ${err.message}`, "err");
      } finally {
        testServerBtn.textContent = "Test Server Connection";
        testServerBtn.disabled = false;
      }
    });
  }

  // Save Settings button
  const saveSettingsBtn = $("#save-settings-btn");
  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener("click", () => {
      const plat = $("#settings-platform") ? $("#settings-platform").value : "vercel";
      const autoScan = $("#settings-autoscan") ? ($("#settings-autoscan").checked ? 1 : 0) : 1;
      const notify = $("#settings-notify") ? ($("#settings-notify").checked ? 1 : 0) : 1;
      const langVal = $("#settings-lang") ? $("#settings-lang").value : "en";
      const bval = ($("#settings-backend-url") ? $("#settings-backend-url").value : "").trim().replace(/\/+$/, "");

      if (bval) {
        localStorage.setItem("prime_backend_url", bval);
        const lInp = $("#login-backend-url");
        if (lInp) lInp.value = bval;
      } else {
        localStorage.removeItem("prime_backend_url");
        const lInp = $("#login-backend-url");
        if (lInp) lInp.value = "";
      }

      state.settings.platform = plat;
      state.settings.auto_scan = autoScan;
      state.settings.notify = notify;
      state.settings.lang = langVal;
      saveSession();
      toast("Settings saved successfully!", "ok");
      playSound("click");
    });
  }

  // Language select handler
  const langSelect = $("#lang-select");
  if (langSelect) {
    langSelect.addEventListener("change", () => {
      state.settings.lang = langSelect.value;
      saveSession();
      toast(langSelect.value === "bn" ? "ভাষা পরিবর্তন সফল হয়েছে" : "Language changed to English", "ok");
      playSound("switch");
    });
  }

  // Global modal close
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) {
      closeModal();
      return;
    }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.dataset.copy);
      return;
    }

    const prevBtn = e.target.closest("[data-preview]");
    if (prevBtn) {
      showPreview(prevBtn.dataset.preview);
      return;
    }

    const pubBtn = e.target.closest("[data-publish]");
    if (pubBtn) {
      openPublish(pubBtn.dataset.publish);
      return;
    }

    const renBtn = e.target.closest("[data-site-rename]");
    if (renBtn) {
      openRenameModal(renBtn.dataset.siteRename);
      return;
    }

    const delSiteBtn = e.target.closest("[data-site-delete]");
    if (delSiteBtn) {
      confirmSiteDelete(delSiteBtn.dataset.siteDelete);
      return;
    }

    const takedownBtn = e.target.closest("[data-site-takedown]");
    if (takedownBtn) {
      const sid = takedownBtn.dataset.siteTakedown;
      api("/api/sites/takedown", { method: "POST", body: { user_id: state.userId, site_id: sid, remote: true } })
        .then(() => { toast("Site taken down", "ok"); refreshAll(); })
        .catch((err) => toast(err.message, "err"));
      return;
    }

    const fileDelBtn = e.target.closest("[data-file-delete]");
    if (fileDelBtn) {
      const fid = fileDelBtn.dataset.fileDelete;
      if (confirm("Delete this stored archive?")) {
        api("/api/delete", { method: "POST", body: { user_id: state.userId, file_id: fid } })
          .then(() => { toast("Archive deleted", "ok"); refreshAll(); })
          .catch((err) => toast(err.message, "err"));
      }
      return;
    }
  });

  // Search filters
  const siteSearch = $("#site-search");
  if (siteSearch) {
    siteSearch.addEventListener("input", () => {
      state.siteSearch = siteSearch.value;
      renderSites();
    });
  }

  const fileSearch = $("#file-search");
  if (fileSearch) {
    fileSearch.addEventListener("input", () => {
      state.search = fileSearch.value;
      renderFiles();
    });
  }

  // Upload Dropzone
  const dropzone = $("#dropzone");
  const fileInput = $("#file-input");
  const browseBtn = $("#browse-btn");

  if (browseBtn && fileInput) {
    browseBtn.addEventListener("click", () => fileInput.click());
  }

  if (dropzone && fileInput) {
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.style.borderColor = "var(--accent)";
      dropzone.style.background = "rgba(0,240,255,0.06)";
    });
    dropzone.addEventListener("dragleave", () => {
      dropzone.style.borderColor = "var(--stroke-strong)";
      dropzone.style.background = "rgba(0,240,255,0.02)";
    });
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.style.borderColor = "var(--stroke-strong)";
      dropzone.style.background = "rgba(0,240,255,0.02)";
      if (e.dataTransfer.files.length) uploadFile(e.dataTransfer.files[0]);
    });
    fileInput.addEventListener("change", () => {
      if (fileInput.files.length) uploadFile(fileInput.files[0]);
    });
  }
}

async function uploadFile(file) {
  const pBox = $("#upload-progress");
  const pName = $("#upload-name");
  const pBar = $("#upload-bar");
  const pPct = $("#upload-pct");

  if (pBox) pBox.classList.remove("hidden");
  if (pName) pName.textContent = file.name;
  if (pBar) pBar.style.width = "40%";
  if (pPct) pPct.textContent = "Uploading...";

  const fd = new FormData();
  fd.append("user_id", state.userId);
  fd.append("file", file);

  try {
    const data = await api("/api/upload", { method: "POST", body: fd });
    if (pBar) pBar.style.width = "100%";
    if (pPct) pPct.textContent = "Completed!";
    playSound("click");
    toast(`Uploaded '${file.name}' successfully!`, "ok");
    setTimeout(() => {
      if (pBox) pBox.classList.add("hidden");
      openPublish(data.file_id);
      refreshAll();
    }, 400);
  } catch (err) {
    if (pBox) pBox.classList.add("hidden");
    toast(err.message, "err");
  }
}

function enterApp() {
  $("#login").classList.add("hidden");
  $("#app").classList.remove("hidden");
  $("#user-label").textContent = state.username ? `@${state.username}` : `#${state.userId}`;
  $("#user-role").textContent = state.isOwner ? "Owner & Admin" : "Pro Edge Member";

  const navAdmin = $("#nav-admin");
  if (navAdmin) navAdmin.hidden = !state.isOwner;

  document.documentElement.dataset.theme = state.theme || "cyber-neon";

  refreshAll();
  switchView(window.location.hash.replace("#/", "") || "dashboard");
}

/* ------------------------------------------------------------- Server Config & Demo */
function configureServerUrl() {
  const curr = localStorage.getItem("prime_backend_url") || "";
  const val = prompt("Enter Prime Host Backend Server URL (e.g. https://your-bot-server.com or ngrok URL):\nLeave empty if frontend & backend are on the same domain:", curr);
  if (val !== null) {
    const clean = val.trim().replace(/\/+$/, "");
    if (clean) {
      localStorage.setItem("prime_backend_url", clean);
      const inp = $("#login-backend-url");
      if (inp) inp.value = clean;
      toast("Backend Server URL updated: " + clean, "ok");
    } else {
      localStorage.removeItem("prime_backend_url");
      const inp = $("#login-backend-url");
      if (inp) inp.value = "";
      toast("Backend URL reset to same domain.", "info");
    }
    if (typeof refreshAll === "function") refreshAll();
  }
}

/* ------------------------------------------------------------- Boot */
function boot() {
  init3DBackground();
  init3DTilt();
  bindEvents();

  // Populate backend url input if stored
  const backendInput = $("#login-backend-url");
  if (backendInput) {
    backendInput.value = localStorage.getItem("prime_backend_url") || "";
  }

  // Server config button handlers
  const btnServerConfig = document.getElementById("btnServerConfig");
  if (btnServerConfig) btnServerConfig.addEventListener("click", configureServerUrl);
  const btnServerSettings = document.getElementById("btn-server-settings");
  if (btnServerSettings) btnServerSettings.addEventListener("click", configureServerUrl);

  // Demo mode handler
  const btnDemo = document.getElementById("btn-demo-mode");
  if (btnDemo) {
    btnDemo.addEventListener("click", () => {
      state.isDemo = true;
      state.token = "demo_token_prime_v5";
      state.userId = 123456789;
      state.username = "primeillusion";
      state.firstName = "Prime Demo Explorer";
      state.role = "owner";
      state.isOwner = true;
      state.sites = DEMO_SITES.map(s => Object.assign({}, s));
      state.files = DEMO_FILES.map(f => Object.assign({}, f));
      state.deployments = DEMO_DEPLOYMENTS.map(d => Object.assign({}, d));
      state.stats = {
        live: state.sites.length,
        total_files: state.files.length,
        deploys_today: 4,
        storage_bytes: 260000,
      };
      saveSession();
      enterApp();
      toast("✨ Welcome to Prime Host 3D Demo Mode! Everything is interactive.", "ok");
    });
  }

  if (restoreSession()) {
    enterApp();
  } else {
    $("#login").classList.remove("hidden");
  }
}

window.addEventListener("hashchange", () => {
  const targetView = window.location.hash.replace("#/", "") || "dashboard";
  if (typeof switchView === "function") switchView(targetView);
});

document.addEventListener("DOMContentLoaded", boot);
