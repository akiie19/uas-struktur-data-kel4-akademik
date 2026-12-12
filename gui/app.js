/* =========================================================================
   AKADEMIK // K4 — Observatorium Interaktif 7 Struktur Data (ES Module SPA)
   Seluruh operasi struktur data tetap dieksekusi murni di Python (gui_server.py).
   Frontend memadukan komponen design-taste-frontend (fx.js WebGL shader &
   diagram.js pulsing architecture) dengan visualisasi struktur data interaktif.
   ========================================================================= */

import fx from "./assets/effects/fx.js";
import dg from "./assets/diagrams/diagram.js";

const ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2 2 0 0 1 0-5H20"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>',
  history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>',
  ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>',
  graph: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.7 7.3 15.3 16.7"/><path d="M9 6h6"/></svg>',
  gauge: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  playSolid: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7 5 19 12 7 19 7 5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>',
};

const PALETTE_DEFS = {
  sand: {
    mode: "light",
    themeColor: "#F3EFE6",
    fxStage: { bg: "#131518", surface: "#1D2026", ink: "#EAE6DF", muted: "#928E86", accent: "#FF5B2E", accentInk: "#131518" },
  },
  graphite: {
    mode: "dark",
    themeColor: "#111316",
    fxStage: { bg: "#0B0D10", surface: "#151920", ink: "#F2EFE9", muted: "#949088", accent: "#FF5420", accentInk: "#0B0D10" },
  },
  sage: {
    mode: "light",
    themeColor: "#EAEFE8",
    fxStage: { bg: "#101814", surface: "#18251F", ink: "#E8F0E8", muted: "#8FA197", accent: "#39B98E", accentInk: "#101814" },
  },
};

const NAV_ITEMS = [
  { id: "beranda", idx: "00", label: "Observatorium", sub: "7 Struktur Data", countKey: null },
  { id: "mahasiswa", idx: "01", label: "Mahasiswa", sub: "DynamicArray · BST", countKey: "mahasiswa" },
  { id: "matkul", idx: "02", label: "Mata Kuliah", sub: "HashTable Prima", countKey: "matkul" },
  { id: "dosen", idx: "03", label: "Dosen", sub: "DynamicArray O(n)", countKey: "dosen" },
  { id: "krs", idx: "04", label: "Mesin KRS", sub: "Sirkuit 6 Struktur", countKey: "krs" },
  { id: "riwayat", idx: "05", label: "Riwayat & Undo", sub: "LinkedList · Stack", countKey: "riwayat" },
  { id: "antrean", idx: "06", label: "Loket Antrean", sub: "Queue FIFO O(1)", countKey: "antrean" },
  { id: "prasyarat", idx: "07", label: "Peta Kurikulum", sub: "DAG · BFS & DFS", countKey: "graph_e" },
  { id: "benchmark", idx: "08", label: "Lab Benchmark", sub: "100 – 10.000 Data", countKey: null },
];

const MODULE_LABELS = {
  beranda: "Observatorium Sistem",
  mahasiswa: "DynamicArray · BinarySearchTree",
  matkul: "HashTable · Separate Chaining",
  dosen: "DynamicArray · Sequential Scan",
  krs: "Integrasi Transaksi 6 Struktur Data",
  riwayat: "Singly LinkedList · Stack LIFO",
  antrean: "Queue FIFO · Pointer Front & Rear",
  prasyarat: "Directed Graph · BFS & DFS",
  benchmark: "Pengujian Empiris Skala 10.000",
};

const state = {
  palette: localStorage.getItem("k4_palette") || "sand",
  route: "beranda",
  overview: null,
  shaderPaused: false,

  // Kernel Telemetry Log
  opLogs: [],

  // Mahasiswa
  mhsTreeDepth: 4,
  mhsDarkCanvas: true,
  mhsTraversalMode: "inorder",
  mhsSearch: null,
  mhsFilter: "",
  mhsEdit: null,
  mhsShowTape: true,

  // Matkul
  mkFilterBucket: "all",
  mkSearch: null,
  mkEdit: null,
  mkLiveKey: "PIF201",

  // Dosen
  dosenSearch: null,
  dosenEdit: null,
  dosenScanTimers: [],

  // KRS
  krsFilterNim: "",
  krsFilterStatus: "ALL",
  krsLastStageState: null,

  // Antrean
  lastServed: null,

  // Graph
  graphMode: "bfs",
  graphStart: "PIF101",
  graphOrder: null,
  graphDarkCanvas: false,
  graphAnimTimers: [],

  // Benchmark
  benchResult: null,
  benchScaleMode: "log",

  // Command Spotlight cache
  cmdkOpen: false,
  cmdkIndex: 0,
  cmdkItems: [],
  cmdkCache: { mhs: [], mk: [], dosen: [] },
};

// Active mounted WebGL shader / pulsing diagram controllers
let activeFxCtrl = null;
let activeDiagramCtrl = null;

const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function destroyVisualControllers() {
  if (activeFxCtrl) {
    try { activeFxCtrl.destroy(); } catch (_) { /* ignore */ }
    activeFxCtrl = null;
  }
  if (activeDiagramCtrl) {
    try { activeDiagramCtrl.destroy(); } catch (_) { /* ignore */ }
    activeDiagramCtrl = null;
  }
}

function clearTimers() {
  state.graphAnimTimers.forEach((t) => clearTimeout(t));
  state.graphAnimTimers = [];
  state.dosenScanTimers.forEach((t) => clearTimeout(t));
  state.dosenScanTimers = [];
}

// ---------------------------------------------------------------------------
// Kernel Operation Telemetry Logger
// ---------------------------------------------------------------------------
function inferDsLabel(path, method) {
  if (path.startsWith("/api/mahasiswa/cari")) return "BST.search · O(log n)";
  if (path.startsWith("/api/mahasiswa/tree")) return "BST.snapshot";
  if (path.startsWith("/api/mahasiswa/traversal")) return "BST.traverse · O(n)";
  if (path.startsWith("/api/mahasiswa")) return method === "POST" ? "DynamicArray + BST" : "DynamicArray.read";
  if (path.startsWith("/api/matkul/cari")) return "HashTable.get · O(1)";
  if (path.startsWith("/api/matkul/hash")) return "HashTable.buckets";
  if (path.startsWith("/api/matkul")) return method === "POST" ? "HashTable + Graph" : "DynamicArray.read";
  if (path.startsWith("/api/dosen/cari")) return "DynamicArray.linearSearch · O(n)";
  if (path.startsWith("/api/dosen")) return "DynamicArray · Dosen";
  if (path.startsWith("/api/krs")) return "KRS Pipeline [6 DS]";
  if (path.startsWith("/api/undo")) return "Stack.pop · O(1)";
  if (path.startsWith("/api/riwayat")) return "LinkedList + Stack";
  if (path.startsWith("/api/antrean/daftar")) return "Queue.enqueue · O(1)";
  if (path.startsWith("/api/antrean/layani")) return "Queue.dequeue · O(1)";
  if (path.startsWith("/api/antrean")) return "Queue.peek";
  if (path.startsWith("/api/graph/telusuri")) return "Graph.traverse · O(V+E)";
  if (path.startsWith("/api/graph")) return "DirectedGraph (AdjList)";
  if (path.startsWith("/api/seed")) return "Kernel.seed(100+ records)";
  if (path.startsWith("/api/reset")) return "Kernel.reset()";
  if (path.startsWith("/api/benchmark")) return "Benchmark(100..10.000)";
  return "AcademicSystem";
}

function recordOpLog({ path, method, ms, ok, summary }) {
  // Skip noisy background overview reads unless it's the very first boot
  if (path === "/api/overview" && state.opLogs.length > 0) return;
  const now = new Date();
  const timeStr = now.toTimeString().slice(0, 8);
  state.opLogs.unshift({
    time: timeStr,
    ds: inferDsLabel(path, method),
    ms: ms.toFixed(1),
    ok,
    msg: summary || `${method} ${path}`,
  });
  if (state.opLogs.length > 60) state.opLogs.length = 60;

  const badge = document.getElementById("oplog-count");
  if (badge) badge.textContent = String(state.opLogs.length);

  const dot = document.getElementById("kernel-dot");
  if (dot) {
    dot.classList.add("live", "flash");
    setTimeout(() => dot.classList.remove("flash"), 420);
  }
  renderOpLogList();
}

function renderOpLogList() {
  const box = document.getElementById("oplog-list");
  if (!box) return;
  if (!state.opLogs.length) {
    box.innerHTML = `<div class="hint" style="padding:24px 8px;text-align:center;color:var(--dark-muted)">Belum ada jejak operasi pada sesi ini.</div>`;
    return;
  }
  box.innerHTML = state.opLogs
    .map(
      (l) => `
      <div class="op-entry ${l.ok ? "" : "err"}">
        <div class="op-top">
          <span class="op-ds">${esc(l.ds)}</span>
          <span>${esc(l.ms)} ms · ${esc(l.time)}</span>
        </div>
        <div class="op-msg">${esc(l.msg)}</div>
      </div>
    `
    )
    .join("");
}

// ---------------------------------------------------------------------------
// API Wrapper
// ---------------------------------------------------------------------------
async function api(path, body = undefined) {
  const method = body !== undefined ? "POST" : "GET";
  const opts =
    body !== undefined
      ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
      : { method: "GET" };
  const t0 = performance.now();
  const res = await fetch(path, opts);
  const elapsed = performance.now() - t0;
  let data = {};
  try {
    data = await res.json();
  } catch (_) {
    throw new Error("Respons server tidak dapat dibaca.");
  }

  const shouldLog =
    method === "POST" ||
    path.includes("/cari?") ||
    path.includes("/telusuri?") ||
    (path === "/api/overview" && state.opLogs.length === 0);

  if (!res.ok && data.ok === false) {
    if (shouldLog) {
      recordOpLog({ path, method, ms: elapsed, ok: false, summary: data.message || `HTTP ${res.status}` });
    }
    const err = new Error(data.message || `Kesalahan HTTP ${res.status}`);
    err.data = data;
    throw err;
  }

  if (shouldLog) {
    let summary = data.message || `${method} ${path}`;
    if (path.includes("/mahasiswa/cari") && data.found) {
      summary = `NIM ${data.item.nim} (${data.item.nama}) ditemukan dalam ${data.path.length} langkah BST.`;
    } else if (path.includes("/matkul/cari") && data.found) {
      summary = `Kode ${data.item.kode_mk} memetakan ke Bucket #${data.bucket} (simpul ke-${data.position}).`;
    } else if (path.includes("/dosen/cari") && data.found) {
      summary = `Dosen ${data.item.id_dosen} ditemukan pada indeks [${data.index}].`;
    } else if (path.includes("/graph/telusuri") && data.order) {
      summary = `${data.mode.toUpperCase()} dari ${data.start} mengunjungi ${data.order.length} mata kuliah.`;
    } else if (path === "/api/overview") {
      summary = "Kernel AcademicSystem terhubung.";
    }
    recordOpLog({ path, method, ms: elapsed, ok: data.ok !== false && data.found !== false, summary });
  }
  return data;
}

// ---------------------------------------------------------------------------
// Palette Management (OKLab Anti-Slop Palettes)
// ---------------------------------------------------------------------------
function applyPalette(id) {
  const key = PALETTE_DEFS[id] ? id : "sand";
  state.palette = key;
  localStorage.setItem("k4_palette", key);
  const def = PALETTE_DEFS[key];

  document.documentElement.dataset.palette = key;
  document.documentElement.dataset.mode = def.mode;
  const metaTheme = document.getElementById("meta-theme-color");
  if (metaTheme) metaTheme.setAttribute("content", def.themeColor);

  document.querySelectorAll("[data-set-palette]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.setPalette === key));
  });

  if (activeFxCtrl && typeof activeFxCtrl.setPalette === "function") {
    activeFxCtrl.setPalette(def.fxStage);
  }
}

// ---------------------------------------------------------------------------
// Toast & Confirm Modal
// ---------------------------------------------------------------------------
function toast(message, ok = true) {
  const box = document.getElementById("toasts");
  const el = document.createElement("div");
  el.className = `toast ${ok ? "ok" : "err"}`;
  el.innerHTML = `
    <span class="toast-icon">${ok ? ICONS.check : ICONS.x}</span>
    <span>${esc(message)}</span>
  `;
  box.appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 320);
  }, 3600);
}

function confirmModal({ title, body, confirmText = "Ya, Lanjutkan", danger = false }) {
  return new Promise((resolve) => {
    const root = document.getElementById("modal-root");
    root.innerHTML = `
      <div class="modal-scrim" data-close="1"></div>
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">${esc(title)}</h2>
        <p>${esc(body)}</p>
        <div class="modal-actions">
          <button type="button" class="btn" id="modal-cancel">Batal</button>
          <button type="button" class="btn ${danger ? "danger solid" : "primary"}" id="modal-ok">${esc(confirmText)}</button>
        </div>
      </div>
    `;
    requestAnimationFrame(() => root.classList.add("open"));

    const finish = (val) => {
      root.classList.remove("open");
      document.removeEventListener("keydown", onKey);
      setTimeout(() => {
        root.innerHTML = "";
      }, 250);
      resolve(val);
    };
    const onKey = (e) => {
      if (e.key === "Escape") finish(false);
    };
    document.addEventListener("keydown", onKey);
    root.querySelector(".modal-scrim").addEventListener("click", () => finish(false));
    document.getElementById("modal-cancel").addEventListener("click", () => finish(false));
    const okBtn = document.getElementById("modal-ok");
    okBtn.addEventListener("click", () => finish(true));
    okBtn.focus();
  });
}

// ---------------------------------------------------------------------------
// Navigation Spine & Masthead
// ---------------------------------------------------------------------------
function buildNav() {
  const nav = document.getElementById("nav");
  const itemsHtml = NAV_ITEMS.map(
    (item) => `
      <a href="#/${item.id}" class="nav-item" data-route="${item.id}" id="nav-${item.id}">
        <span class="nav-idx">${item.idx}</span>
        <span class="nav-title-wrap">
          <span class="nav-title">${esc(item.label)}</span>
          <span class="nav-sub">${esc(item.sub)}</span>
        </span>
        <span class="nav-count" data-nav-count="${item.id}" ${item.countKey ? "" : 'style="display:none"'}>0</span>
      </a>
    `
  ).join("");
  nav.insertAdjacentHTML("beforeend", itemsHtml);
}

function updateNavCounts() {
  const ov = state.overview;
  if (!ov) return;
  NAV_ITEMS.forEach((item) => {
    if (!item.countKey) return;
    const el = document.querySelector(`[data-nav-count="${item.id}"]`);
    if (el) el.textContent = String(ov[item.countKey] ?? 0);
  });
}

function updateNavIndicator() {
  const nav = document.getElementById("nav");
  const ind = document.getElementById("nav-indicator");
  const active = nav.querySelector(`.nav-item[data-route="${state.route}"]`);
  if (!active || !ind) return;
  nav.querySelectorAll(".nav-item").forEach((a) => a.classList.toggle("active", a === active));
  ind.style.opacity = "1";
  ind.style.width = `${active.offsetWidth}px`;
  ind.style.height = `${active.offsetHeight}px`;
  ind.style.transform = `translate(${active.offsetLeft - 10}px, ${active.offsetTop}px)`;
}

function closeMobileNav() {
  document.getElementById("spine")?.classList.remove("open");
  document.getElementById("spine-backdrop")?.classList.remove("open");
  document.getElementById("btn-mobile-nav")?.setAttribute("aria-expanded", "false");
}

async function refreshOverview() {
  state.overview = await api("/api/overview");
  updateNavCounts();
  renderSidebarFoot();
  return state.overview;
}

function renderSidebarFoot() {
  const foot = document.getElementById("sidebar-foot");
  const ov = state.overview;
  if (!foot || !ov) return;
  foot.innerHTML = `
    <div class="telemetry-box">
      <div class="tb-head">
        <span>MEMORI KERNEL</span>
        <span class="tb-status"><span class="dot ${ov.seeded ? "on" : ""}"></span>${ov.seeded ? "SEED AKTIF" : "KOSONG"}</span>
      </div>
      <div class="tb-bars">
        <div><b>${ov.mahasiswa}</b><span>Mhs</span></div>
        <div><b>${ov.matkul}</b><span>Matkul</span></div>
        <div><b>${ov.krs}</b><span>KRS</span></div>
      </div>
      ${
        !ov.seeded
          ? `<button type="button" class="btn accent sm" id="btn-quick-seed">${ICONS.spark}<span>Muat 100+ Data Simulasi</span></button>`
          : `<div class="mono" style="font-size:10.5px;color:var(--dark-muted)">BST Lv.${ov.bst_height} · Hash LF ${ov.hash_lf.toFixed(2)} · Undo ${ov.undo}</div>`
      }
    </div>
  `;
  document.getElementById("btn-quick-seed")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      const r = await api("/api/seed", {});
      toast(r.message, r.ok);
      await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
      btn.disabled = false;
    }
  });
}

function updateCrumb() {
  const crumb = document.getElementById("crumb");
  if (!crumb) return;
  const item = NAV_ITEMS.find((x) => x.id === state.route);
  if (!item) return;
  crumb.innerHTML = `
    <span class="c-idx">${item.idx}</span>
    <b>${esc(item.label)}</b>
    <span class="c-ds">${esc(MODULE_LABELS[state.route] || "")}</span>
  `;
}

function decoratePage(main) {
  const h1 = main.querySelector(".page-head h1");
  if (!h1 || h1.previousElementSibling?.classList.contains("eyebrow")) return;
  const item = NAV_ITEMS.find((x) => x.id === state.route);
  const badge = item ? `<em>MODUL ${item.idx}</em>` : "";
  h1.insertAdjacentHTML("beforebegin", `<div class="eyebrow">${badge}<span>${esc(MODULE_LABELS[state.route] || "")}</span></div>`);
}

function routeFromHash() {
  const raw = (location.hash || "#/beranda").replace(/^#\/?/, "").split("?")[0].trim();
  return NAV_ITEMS.some((x) => x.id === raw) ? raw : "beranda";
}

async function renderCurrentRoute(animate = true) {
  clearTimers();
  destroyVisualControllers();
  closeMobileNav();

  state.route = routeFromHash();
  updateNavIndicator();
  updateCrumb();

  const main = document.getElementById("view");
  main.dataset.page = state.route;
  if (animate) {
    window.scrollTo(0, 0);
    main.classList.remove("enter");
    main.innerHTML = `<div class="loading"><div class="spin"></div></div>`;
  }

  try {
    await refreshOverview();
    const renderers = {
      beranda: renderBeranda,
      mahasiswa: renderMahasiswa,
      matkul: renderMatkul,
      dosen: renderDosen,
      krs: renderKrs,
      riwayat: renderRiwayat,
      antrean: renderAntrean,
      prasyarat: renderPrasyarat,
      benchmark: renderBenchmark,
    };
    await renderers[state.route](main);
    decoratePage(main);
    if (animate) {
      void main.offsetWidth;
      main.classList.add("enter");
    }
    updateNavIndicator();
  } catch (e) {
    main.innerHTML = `
      <section class="panel">
        <div class="empty">
          <div class="empty-icon">${ICONS.x}</div>
          <strong>Gagal memuat modul</strong>
          <p>${esc(e.message)}</p>
          <button type="button" class="btn primary" id="btn-retry">Coba Lagi</button>
        </div>
      </section>
    `;
    document.getElementById("btn-retry")?.addEventListener("click", () => renderCurrentRoute(true));
  }
}

// =========================================================================
// COMMAND SPOTLIGHT (Ctrl+K / Omnibox across BST, HashTable & DynamicArray)
// =========================================================================
async function openCommandSpotlight() {
  const root = document.getElementById("cmdk-root");
  const inp = document.getElementById("cmdk-input");
  if (!root || !inp) return;

  state.cmdkOpen = true;
  root.classList.add("open");
  root.setAttribute("aria-hidden", "false");
  inp.value = "";
  state.cmdkIndex = 0;

  try {
    const [mhs, mk, dsn] = await Promise.all([api("/api/mahasiswa"), api("/api/matkul"), api("/api/dosen")]);
    state.cmdkCache = { mhs: mhs.items || [], mk: mk.items || [], dosen: dsn.items || [] };
  } catch (_) { /* keep existing cache */ }

  renderCmdkResults("");
  requestAnimationFrame(() => inp.focus());
}

function closeCommandSpotlight() {
  const root = document.getElementById("cmdk-root");
  if (!root) return;
  state.cmdkOpen = false;
  root.classList.remove("open");
  root.setAttribute("aria-hidden", "true");
}

function buildCmdkCandidates(query) {
  const q = query.trim().toLowerCase();
  const out = [];

  // Modules
  NAV_ITEMS.forEach((m) => {
    const hay = `${m.idx} ${m.label} ${m.sub}`.toLowerCase();
    if (!q || hay.includes(q)) {
      out.push({
        group: "Modul",
        tag: `MOD ${m.idx}`,
        title: m.label,
        sub: m.sub,
        run: () => { location.hash = `#/${m.id}`; },
      });
    }
  });

  // Quick Actions
  const actions = [
    {
      title: "Muat Paket Data Simulasi (100+ Record)",
      sub: "Kernel.seed()",
      show: !state.overview?.seeded,
      run: async () => {
        const r = await api("/api/seed", {});
        toast(r.message, r.ok);
        await renderCurrentRoute(false);
      },
    },
    {
      title: "Undo Aksi KRS Terakhir (Stack Pop)",
      sub: "Stack LIFO",
      show: (state.overview?.undo || 0) > 0,
      run: async () => {
        const r = await api("/api/undo", {});
        toast(r.message, r.ok);
        location.hash = "#/riwayat";
        await renderCurrentRoute(false);
      },
    },
    {
      title: "Buka Lab Benchmark 10.000 Data",
      sub: "time.perf_counter()",
      show: true,
      run: () => { location.hash = "#/benchmark"; },
    },
  ];
  actions.forEach((a) => {
    if (!a.show) return;
    if (!q || a.title.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q)) {
      out.push({ group: "Aksi Cepat", tag: "EXEC", title: a.title, sub: a.sub, run: a.run });
    }
  });

  // Mahasiswa (BST Search)
  state.cmdkCache.mhs
    .filter((m) => !q || m.nim.toLowerCase().includes(q) || m.nama.toLowerCase().includes(q))
    .slice(0, q ? 8 : 3)
    .forEach((m) => {
      out.push({
        group: "Mahasiswa (Inspeksi BST)",
        tag: "BST",
        title: `${m.nama}`,
        sub: `NIM ${m.nim} · Smt ${m.semester}`,
        run: async () => {
          const res = await api(`/api/mahasiswa/cari?nim=${encodeURIComponent(m.nim)}`);
          state.mhsSearch = { ...res, query: m.nim };
          if (state.route === "mahasiswa") await renderCurrentRoute(false);
          else location.hash = "#/mahasiswa";
        },
      });
    });

  // Mata Kuliah (HashTable Search)
  state.cmdkCache.mk
    .filter((m) => !q || m.kode_mk.toLowerCase().includes(q) || m.nama.toLowerCase().includes(q))
    .slice(0, q ? 8 : 3)
    .forEach((m) => {
      out.push({
        group: "Mata Kuliah (Inspeksi HashTable)",
        tag: "HASH",
        title: `${m.kode_mk} — ${m.nama}`,
        sub: `${m.sks} SKS`,
        run: async () => {
          const res = await api(`/api/matkul/cari?kode=${encodeURIComponent(m.kode_mk)}`);
          state.mkSearch = { ...res, query: m.kode_mk };
          state.mkLiveKey = m.kode_mk;
          if (state.route === "matkul") await renderCurrentRoute(false);
          else location.hash = "#/matkul";
        },
      });
    });

  // Dosen (Linear Search)
  if (q) {
    state.cmdkCache.dosen
      .filter((d) => d.id_dosen.toLowerCase().includes(q) || d.nama.toLowerCase().includes(q))
      .slice(0, 5)
      .forEach((d) => {
        out.push({
          group: "Dosen (Linear Scan)",
          tag: "ARR",
          title: d.nama,
          sub: d.id_dosen,
          run: async () => {
            const res = await api(`/api/dosen/cari?id=${encodeURIComponent(d.id_dosen)}`);
            state.dosenSearch = { ...res, query: d.id_dosen };
            if (state.route === "dosen") await renderCurrentRoute(false);
            else location.hash = "#/dosen";
          },
        });
      });
  }

  return out;
}

function renderCmdkResults(query) {
  const box = document.getElementById("cmdk-results");
  if (!box) return;
  const items = buildCmdkCandidates(query);
  state.cmdkItems = items;
  if (state.cmdkIndex >= items.length) state.cmdkIndex = 0;

  if (!items.length) {
    box.innerHTML = `<div class="empty" style="padding:26px"><p>Tidak ada modul, NIM, atau Kode MK yang cocok dengan "${esc(query)}".</p></div>`;
    return;
  }

  let lastGroup = "";
  const html = [];
  items.forEach((item, idx) => {
    if (item.group !== lastGroup) {
      lastGroup = item.group;
      html.push(`<div class="cmdk-group">${esc(item.group)}</div>`);
    }
    html.push(`
      <button type="button" class="cmdk-item ${idx === state.cmdkIndex ? "active" : ""}" data-cmdk-idx="${idx}">
        <span class="ci-left">
          <span class="ci-tag">${esc(item.tag)}</span>
          <span class="ci-title">${esc(item.title)}</span>
        </span>
        <span class="ci-sub">${esc(item.sub)}</span>
      </button>
    `);
  });
  box.innerHTML = html.join("");
}

// =========================================================================
// 00 // BERANDA (WebGL Topographic Shader + Pulsing Diagram + 7-DS Matrix)
// =========================================================================
function miniSpecimenViz(kind, ov) {
  if (kind === "array") {
    const ratio = ov.array_capacity ? ov.mahasiswa / ov.array_capacity : 0;
    const filled = Math.max(1, Math.round(ratio * 7));
    return Array.from({ length: 7 }, (_, i) => `<span class="sm-bar ${i < filled ? "acc" : "empty"}" style="height:${14 + (i % 3) * 5}px"></span>`).join("");
  }
  if (kind === "bst") {
    return [24, 16, 20, 11, 17, 13].map((h, i) => `<span class="sm-bar ${i === 0 ? "acc" : ""}" style="height:${h}px"></span>`).join("");
  }
  if (kind === "hash") {
    return [10, 22, 8, 24, 14, 18].map((h, i) => `<span class="sm-bar ${i === 1 || i === 3 ? "acc" : ""}" style="height:${h}px"></span>`).join("");
  }
  return [12, 18, 24, 16, 20].map((h, i) => `<span class="sm-bar ${i === 2 ? "acc" : ""}" style="height:${h}px"></span>`).join("");
}

async function renderBeranda(main) {
  const ov = state.overview;

  const specimens = [
    {
      id: "01 // DYNAMIC ARRAY",
      bigo: "Akses O(1) · Doubling",
      val: ov.mahasiswa,
      unit: `terisi dari ${ov.array_capacity} slot kontigu`,
      role: "Penyimpanan Master Mahasiswa, Dosen & KRS",
      desc: `Dosen: ${ov.dosen} · KRS: ${ov.krs} · Realokasi kapasitas ×2 otomatis`,
      href: "#/mahasiswa",
      viz: miniSpecimenViz("array", ov),
      wide: true,
    },
    {
      id: "02 // BINARY SEARCH TREE",
      bigo: "Cari O(log n)",
      val: ov.bst_height,
      unit: `level tinggi pohon (${ov.mahasiswa} simpul NIM)`,
      role: "Indeks Pencarian & Urutan NIM",
      desc: "Traversal Preorder, Inorder (urut menaik), dan Postorder",
      href: "#/mahasiswa",
      viz: miniSpecimenViz("bst", ov),
      wide: true,
    },
    {
      id: "03 // HASH TABLE",
      bigo: "Rata-rata O(1)",
      val: ov.matkul,
      unit: `MK dalam ${ov.hash_m} bucket prima`,
      role: "Pencarian Cepat Kode Mata Kuliah",
      desc: `Polynomial Rolling Hash (p=31) · Load Factor ${ov.hash_lf.toFixed(3)}`,
      href: "#/matkul",
      viz: miniSpecimenViz("hash", ov),
    },
    {
      id: "04 // DIRECTED GRAPH",
      bigo: "BFS/DFS O(V+E)",
      val: ov.graph_e,
      unit: `busur prasyarat (${ov.graph_v} simpul)`,
      role: "Peta Ketergantungan Kurikulum",
      desc: "Adjacency List dengan deteksi siklus & variasi berbobot SKS",
      href: "#/prasyarat",
      viz: miniSpecimenViz("other", ov),
    },
    {
      id: "05 // SINGLY LINKED LIST",
      bigo: "Append Tail O(1)",
      val: ov.riwayat,
      unit: "simpul log kronologis",
      role: "Jejak Audit Perubahan KRS",
      desc: "Rantai pointer searah dari HEAD menuju TAIL → NULL",
      href: "#/riwayat",
      viz: miniSpecimenViz("other", ov),
    },
    {
      id: "06 // STACK (LIFO)",
      bigo: "Push/Pop O(1)",
      val: ov.undo,
      unit: "snapshot pada tumpukan",
      role: "Mesin Pembatalan (Undo) KRS",
      desc: "Last-In First-Out memulihkan status transaksi terakhir",
      href: "#/riwayat",
      viz: miniSpecimenViz("other", ov),
      wide: true,
    },
    {
      id: "07 // QUEUE (FIFO)",
      bigo: "Enq/Deq O(1)",
      val: ov.antrean,
      unit: "tiket mahasiswa menunggu",
      role: "Loket Antrean Layanan Akademik",
      desc: "First-In First-Out dengan pointer FRONT dan REAR",
      href: "#/antrean",
      viz: miniSpecimenViz("other", ov),
      wide: true,
    },
  ];

  main.innerHTML = `
    <section class="beranda-hero">
      <div class="bh-copy">
        <div>
          <div class="eyebrow"><em>KELOMPOK 4</em><span>UAS STRUKTUR DATA · PIF251315</span></div>
          <h1>Tujuh struktur data murni dalam satu mesin akademik.</h1>
          <p>Setiap pencarian NIM, pemetaan bucket mata kuliah, validasi prasyarat KRS, pembatalan aksi, hingga antrean loket dijalankan oleh struktur data buatan sendiri tanpa pustaka eksternal.</p>
        </div>

        <div class="bh-facts">
          <div class="bh-fact"><b>7 Struktur</b><span>100% implementasi mandiri</span></div>
          <div class="bh-fact"><b>0 Library</b><span>Python stdlib + ES Module</span></div>
          <div class="bh-fact"><b>10.000 Data</b><span>Uji empiris waktu eksekusi</span></div>
        </div>

        <div class="bh-actions">
          ${
            !ov.seeded
              ? `<button type="button" class="btn accent" id="hero-seed">${ICONS.spark}<span>Muat 100+ Data Simulasi</span></button>
                 <a class="btn" href="#/benchmark">${ICONS.gauge}<span>Buka Lab Benchmark</span></a>`
              : `<a class="btn primary" href="#/krs">${ICONS.clipboard}<span>Uji Sirkuit Validasi KRS</span></a>
                 <a class="btn" href="#/prasyarat">${ICONS.graph}<span>Simulasi BFS &amp; DFS</span></a>
                 <button type="button" class="btn danger" id="hero-reset">${ICONS.refresh}<span>Reset Memori</span></button>`
          }
        </div>
      </div>

      <aside class="bh-stage" id="hero-fx-stage">
        <div class="bh-stage-top">
          <span class="stage-pill">
            <span class="dot ${ov.seeded ? "on" : ""}"></span>
            <span>${ov.seeded ? "KERNEL AKTIF · SEED=42" : "KERNEL SIAGA · MEMORI KOSONG"}</span>
          </span>
          <button type="button" class="cx-pause cx-pause--inline" id="btn-fx-pause" title="Jeda / jalankan latar kontur topografi" aria-label="Jeda animasi latar">
            <span class="cx-pause__off">${ICONS.pause}</span>
            <span class="cx-pause__on">${ICONS.playSolid}</span>
          </button>
        </div>

        <div class="bh-console">
          <div class="panel-kicker">TELEMETRI MEMORI LANGSUNG</div>
          <h2>${ov.seeded ? "Seluruh struktur terindeks dan siap diuji" : "Mulai dengan memuat paket simulasi"}</h2>
          <p>${
            ov.seeded
              ? "Klik salah satu kartu struktur di bawah atau tekan Ctrl+K untuk melompat langsung ke simpul NIM maupun bucket Kode MK."
              : "Paket simulasi membangkitkan 100 mahasiswa pada BST, 18 mata kuliah (memicu 2× prime resize 11 → 23 → 47), 5 dosen, dan 11 busur prasyarat."
          }</p>
          <div class="bh-metrics">
            <div><b>${ov.mahasiswa}</b><span>MHS / BST</span></div>
            <div><b>${ov.hash_m}</b><span>BUCKET PRIMA</span></div>
            <div><b>${ov.graph_e}</b><span>BUSUR DAG</span></div>
            <div><b>${ov.krs}</b><span>KRS AKTIF</span></div>
          </div>
        </div>
      </aside>
    </section>

    <section class="panel">
      <div class="panel-head">
        <div>
          <div class="panel-kicker">ARSITEKTUR ALIRAN DATA</div>
          <h2>Orkestrasi Permintaan Akademik ke 7 Struktur Data</h2>
        </div>
        <span class="hint">Arahkan kursor pada simpul untuk menyorot jalur struktur data terkait</span>
      </div>
      <div class="arch-diagram-box" id="arch-diagram"></div>
    </section>

    <section class="specimen-grid" aria-label="Matriks tujuh struktur data">
      ${specimens
        .map(
          (s) => `
        <a href="${s.href}" class="spec-card ${s.wide ? "wide" : ""}">
          <div class="spec-top">
            <span class="spec-id">${esc(s.id)}</span>
            <span class="spec-bigo">${esc(s.bigo)}</span>
          </div>
          <div class="spec-mid">
            <div class="spec-num">
              <b>${esc(s.val)}</b>
              <small>${esc(s.unit)}</small>
            </div>
            <div class="spec-mini-viz" aria-hidden="true">${s.viz}</div>
          </div>
          <div class="spec-foot">
            <div class="spec-role">${esc(s.role)}</div>
            <div class="spec-desc">${esc(s.desc)}</div>
          </div>
        </a>
      `
        )
        .join("")}
    </section>

    <section class="panel">
      <div class="panel-head">
        <div>
          <div class="panel-kicker">KOLOFON PENGEMBANG</div>
          <h2>Tim Arsitek Struktur Data — Kelompok 4</h2>
        </div>
        <span class="hint">Teknik Informatika · Fakultas Sains dan Teknologi · UIN Sultan Syarif Kasim Riau</span>
      </div>
      <div class="roster-grid">
        <article class="roster-card">
          <div class="rc-top"><span class="rc-no">ARSITEK // 01</span><span class="mono muted">12550112081</span></div>
          <div class="rc-name">Abdul Malik Hakim</div>
          <div class="rc-role">Ketua Tim — Arsitektur Sistem, Struktur Linear (<code>DynamicArray</code>, <code>LinkedList</code>, <code>Stack</code>, <code>Queue</code>) &amp; Integrasi</div>
        </article>
        <article class="roster-card">
          <div class="rc-top"><span class="rc-no">ARSITEK // 02</span><span class="mono muted">12550112178</span></div>
          <div class="rc-name">M. Aldho Saputra</div>
          <div class="rc-role"><code>BinarySearchTree</code>, <code>HashTable</code> (Separate Chaining &amp; Prime Resizing), serta Pengujian Benchmark</div>
        </article>
        <article class="roster-card">
          <div class="rc-top"><span class="rc-no">ARSITEK // 03</span><span class="mono muted">12550112224</span></div>
          <div class="rc-name">Rustyawan</div>
          <div class="rc-role"><code>DirectedGraph</code> (Adjacency List, Traversal BFS &amp; DFS, Variasi Graph), Pengujian QA &amp; Dokumentasi</div>
        </article>
      </div>
    </section>
  `;

  // Mount design-taste-frontend WebGL Topographic Contour Shader
  const stageEl = document.getElementById("hero-fx-stage");
  if (stageEl) {
    const pal = PALETTE_DEFS[state.palette]?.fxStage || PALETTE_DEFS.sand.fxStage;
    fx.mount(stageEl, "contour-lines", {
      palette: pal,
      seed: 42,
      params: { levels: 22, opacity: 0.42, speed: 0.022, calm: 0.82, calmX: 0.5, calmY: 0.72 },
    })
      .then((ctrl) => {
        if (state.route !== "beranda") {
          ctrl.destroy();
          return;
        }
        activeFxCtrl = ctrl;
        if (state.shaderPaused) ctrl.pause();
      })
      .catch(() => { /* CSS fallback handled internally */ });
  }

  const pauseBtn = document.getElementById("btn-fx-pause");
  if (pauseBtn) {
    pauseBtn.classList.toggle("is-paused", state.shaderPaused);
    pauseBtn.addEventListener("click", () => {
      state.shaderPaused = !state.shaderPaused;
      pauseBtn.classList.toggle("is-paused", state.shaderPaused);
      if (activeFxCtrl) {
        if (state.shaderPaused) activeFxCtrl.pause();
        else activeFxCtrl.resume();
      }
    });
  }

  // Mount design-taste-frontend Pulsing Architecture Diagram
  const dgHolder = document.getElementById("arch-diagram");
  if (dgHolder) {
    const dgEl = document.createElement("div");
    dgEl.className = "dg";
    dgHolder.appendChild(dgEl);
    try {
      activeDiagramCtrl = dg.mount(
        dgEl,
        {
          layout: "bowtie",
          ground: "dots",
          alt: "Aliran operasi akademik dari Mahasiswa, KRS, dan Loket menuju AcademicSystem lalu terdistribusi ke tujuh struktur data.",
          sources: [
            { label: "Data Master", sub: "Mhs · MK · Dosen", icon: "ui:user" },
            { label: "Transaksi KRS", sub: "Ambil · Batal · Lulus", icon: "ui:layers" },
            { label: "Loket Akademik", sub: "Pendaftaran Layanan", icon: "ui:ticket" },
          ],
          core: { label: "AcademicSystem", icon: "ui:cpu" },
          targets: [
            { label: "DynamicArray + BST", sub: `${ov.mahasiswa} Mhs · Lv.${ov.bst_height}`, icon: "ui:git-branch" },
            { label: "HashTable Prima", sub: `${ov.matkul} MK · m=${ov.hash_m}`, icon: "ui:hash" },
            { label: "DirectedGraph", sub: `${ov.graph_e} Prasyarat`, icon: "ui:network" },
            { label: "LinkedList · Stack · Queue", sub: `${ov.riwayat} Log · ${ov.undo} Undo`, icon: "ui:history" },
          ],
        },
        { iconBase: new URL("./assets/icons/", location.href).href }
      );
    } catch (_) { /* ignore */ }
  }

  document.getElementById("hero-seed")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      const r = await api("/api/seed", {});
      toast(r.message, r.ok);
      await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
      btn.disabled = false;
    }
  });

  document.getElementById("hero-reset")?.addEventListener("click", async () => {
    const ok = await confirmModal({
      title: "Reset Seluruh Struktur Data?",
      body: "Semua data mahasiswa, mata kuliah, dosen, KRS, riwayat LinkedList, Stack undo, dan Queue antrean di memori akan dikosongkan.",
      confirmText: "Reset Sekarang",
      danger: true,
    });
    if (!ok) return;
    const r = await api("/api/reset", {});
    state.mhsSearch = state.mkSearch = state.dosenSearch = state.lastServed = state.graphOrder = null;
    toast(r.message, r.ok);
    await renderCurrentRoute(false);
  });
}

// =========================================================================
// 01 // MAHASISWA (DynamicArray Contiguous Memory Tape + BST Observatory)
// =========================================================================
function renderBstSvg(root, highlightPath = [], foundHit = false) {
  if (!root) {
    return `<div class="empty"><div class="empty-icon">${ICONS.users}</div><p>BST masih kosong. Tambahkan mahasiswa atau muat data simulasi terlebih dahulu.</p></div>`;
  }

  const pathSet = new Set(highlightPath);
  const lastKey = highlightPath.length ? highlightPath[highlightPath.length - 1] : null;

  function measure(n) {
    if (!n) return 0;
    const lw = measure(n.left);
    const rw = measure(n.right);
    n._units = Math.max(1, lw + rw);
    return n._units;
  }
  measure(root);

  const unitPx = 90;
  const rowPx = 78;
  const padX = 48;
  const padY = 40;
  let maxDepthSeen = 0;
  const nodes = [];
  const edges = [];

  function assign(n, depth, leftUnit, side) {
    if (!n) return;
    maxDepthSeen = Math.max(maxDepthSeen, depth);
    const lw = n.left ? n.left._units : 0;
    let cxUnit;
    if (n.left && n.right) cxUnit = leftUnit + lw;
    else if (n.left) cxUnit = leftUnit + n._units - 0.35;
    else if (n.right) cxUnit = leftUnit + 0.35;
    else cxUnit = leftUnit + n._units / 2;

    const x = padX + cxUnit * unitPx;
    const y = padY + depth * rowPx;
    n._x = x;
    n._y = y;
    nodes.push({ ...n, x, y, depth, side });

    if (n.left) {
      assign(n.left, depth + 1, leftUnit, "L");
      edges.push({
        x1: x,
        y1: y,
        x2: n.left._x,
        y2: n.left._y,
        on: pathSet.has(n.key) && pathSet.has(n.left.key),
        label: "< L",
        side: "L",
      });
    }
    if (n.right) {
      assign(n.right, depth + 1, leftUnit + (lw || 0.35), "R");
      edges.push({
        x1: x,
        y1: y,
        x2: n.right._x,
        y2: n.right._y,
        on: pathSet.has(n.key) && pathSet.has(n.right.key),
        label: "R >",
        side: "R",
      });
    }
  }
  assign(root, 0, 0, "");

  const width = Math.max(540, Math.ceil(root._units * unitPx + padX * 2));
  const height = (maxDepthSeen + 1) * rowPx + padY + 28;

  const edgesSvg = edges
    .map((e) => {
      const mx = (e.x1 + e.x2) / 2 + (e.side === "L" ? -12 : 12);
      const my = (e.y1 + e.y2) / 2 - 4;
      return `
        <line class="edge ${e.on ? "on" : ""}" x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}"/>
        <text class="side" x="${mx}" y="${my}">${esc(e.label)}</text>
      `;
    })
    .join("");

  const nodesSvg = nodes
    .map((n) => {
      const isRoot = n.depth === 0;
      const inPath = pathSet.has(n.key);
      const isHit = foundHit && n.key === lastKey;
      const shortKey = n.key.length > 6 ? "…" + n.key.slice(-4) : n.key;
      const cls = ["node", isRoot ? "root" : "", inPath ? "on" : "", isHit ? "hit" : ""].filter(Boolean).join(" ");
      return `
        <g class="${cls}" data-nim="${esc(n.key)}" transform="translate(${n.x},${n.y})">
          <title>${esc(n.key)} — ${esc(n.nama)}</title>
          ${n.more ? `<line class="more" x1="0" y1="20" x2="0" y2="38"/>` : ""}
          <rect x="-30" y="-17" width="60" height="34" rx="7"/>
          <text>${esc(shortKey)}</text>
        </g>
      `;
    })
    .join("");

  return `
    <div class="blueprint-well ${state.mhsDarkCanvas ? "dark" : ""}">
      <svg class="bst" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        ${edgesSvg}
        ${nodesSvg}
      </svg>
    </div>
  `;
}

function renderDynamicArrayTape(items, capacity, hitNim) {
  const cap = Math.max(capacity || 4, items.length);
  const pct = cap ? Math.min(100, (items.length / cap) * 100) : 0;
  const maxShow = Math.min(cap, 128);
  const cells = [];
  for (let i = 0; i < maxShow; i++) {
    if (i < items.length) {
      const m = items[i];
      const isHit = hitNim && m.nim === hitNim;
      const tail = m.nim.slice(-3);
      cells.push(
        `<button type="button" class="mem-cell ${isHit ? "hit" : ""}" data-tape-nim="${esc(m.nim)}" title="[${i}] ${esc(m.nim)} — ${esc(m.nama)}"><small>[${i}]</small><span>${esc(tail)}</span></button>`
      );
    } else {
      cells.push(`<div class="mem-cell free" title="Slot [${i}] telah dialokasikan namun kosong"><small>[${i}]</small><span>—</span></div>`);
    }
  }

  return `
    <div class="mem-header">
      <span class="hint">Terisi <strong>${items.length}</strong> elemen dari <strong>${cap}</strong> kapasitas blok kontigu (${pct.toFixed(1)}% utilisasi · <em>capacity doubling</em> ×2)</span>
      <span class="mono muted" style="font-size:11px">${cap > 128 ? `Menampilkan 128 slot pertama dari ${cap}` : `Indeks [0] s.d. [${cap - 1}]`}</span>
    </div>
    <div class="mem-meter-bar"><div class="mem-meter-fill" style="width:${pct}%"></div></div>
    <div class="mem-tape" id="mhs-mem-tape">${cells.join("")}</div>
  `;
}

async function renderMahasiswa(main) {
  const [listData, treeData, travData] = await Promise.all([
    api("/api/mahasiswa"),
    api(`/api/mahasiswa/tree?depth=${state.mhsTreeDepth}`),
    api("/api/mahasiswa/traversal"),
  ]);

  const ed = state.mhsEdit;
  const items = listData.items;
  const q = state.mhsFilter.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (m) =>
          m.nim.toLowerCase().includes(q) ||
          m.nama.toLowerCase().includes(q) ||
          m.prodi.toLowerCase().includes(q)
      )
    : items;

  const travList = travData[state.mhsTraversalMode] || [];
  const sr = state.mhsSearch;
  const hitNim = sr?.found ? sr.item.nim : null;

  main.innerHTML = `
    <header class="page-head">
      <div>
        <h1>Data Mahasiswa</h1>
        <p class="lead">Blok memori kontigu pada <strong>DynamicArray</strong> dipasangkan dengan pohon biner terurut <strong>BinarySearchTree</strong> berindeks NIM untuk pencarian logaritmik.</p>
        <div class="ds-row">
          <span class="ds-chip accent">DynamicArray: ${items.length} / ${listData.capacity} slot</span>
          <span class="ds-chip">BST: tinggi ${treeData.height} level</span>
          <span class="ds-chip">Traversal Inorder = Terurut NIM</span>
        </div>
      </div>
    </header>

    <section class="panel">
      <div class="panel-head">
        <div>
          <div class="panel-kicker">INSPEKSI MEMORI KONTIGU</div>
          <h2>Pita Alokasi DynamicArray (Size vs Capacity)</h2>
        </div>
        <button type="button" class="btn sm" id="btn-toggle-tape">${state.mhsShowTape ? "Sembunyikan Sel" : "Tampilkan Sel Memori"}</button>
      </div>
      ${
        state.mhsShowTape
          ? renderDynamicArrayTape(items, listData.capacity, hitNim)
          : `<div class="mem-meter-bar" style="margin:0"><div class="mem-meter-fill" style="width:${listData.capacity ? (items.length / listData.capacity) * 100 : 0}%"></div></div>`
      }
    </section>

    <div class="grid-side">
      <div class="col span-5">
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">OPERASI MUTASI</div>
              <h2>${ed ? "Ubah Data Mahasiswa" : "Tambah Mahasiswa Baru"}</h2>
            </div>
            ${ed ? `<span class="badge s-terdaftar">MODE UBAH</span>` : ""}
          </div>
          <form class="form" id="form-mhs">
            <label class="field">
              <span>NIM (Kunci BST)</span>
              <input class="input mono" id="mhs-nim" name="nim" placeholder="Contoh: 12550110105" value="${esc(ed?.nim || "")}" ${ed ? "readonly" : ""} required>
            </label>
            <label class="field">
              <span>Nama Lengkap</span>
              <input class="input" id="mhs-nama" name="nama" placeholder="Nama lengkap mahasiswa" value="${esc(ed?.nama || "")}" required>
            </label>
            <div class="row2">
              <label class="field">
                <span>Program Studi</span>
                <input class="input" id="mhs-prodi" name="prodi" placeholder="Teknik Informatika" value="${esc(ed?.prodi || "Teknik Informatika")}" required>
              </label>
              <label class="field">
                <span>Semester (1–14)</span>
                <input class="input" type="number" min="1" max="14" id="mhs-smt" name="semester" value="${esc(ed?.semester ?? 1)}" required>
              </label>
            </div>
            <div class="form-actions">
              ${ed ? `<button type="button" class="btn" id="mhs-cancel-edit">Batal</button>` : ""}
              <button type="submit" class="btn primary" id="mhs-submit">${ed ? ICONS.check : ICONS.plus}<span>${ed ? "Simpan Perubahan" : "Sisipkan ke Array & BST"}</span></button>
            </div>
          </form>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">PENELUSURAN KUNCI</div>
              <h2>Pencarian Jalur BST</h2>
            </div>
            <span class="badge">O(log n)</span>
          </div>
          <p class="hint">Ketik NIM atau klik simpul pada kanvas BST / sel memori di atas untuk melacak perbandingan dari <code>ROOT</code>.</p>
          <form class="inline-form" id="form-mhs-cari">
            <input class="input mono" id="mhs-cari-nim" placeholder="NIM (mis. 12550110001)" value="${esc(sr?.query || "")}" required>
            <button type="submit" class="btn accent" id="btn-mhs-cari">${ICONS.search}<span>Lacak</span></button>
          </form>
          ${
            sr
              ? sr.found
                ? `
                  <div class="found ok">
                    <div class="found-title">${esc(sr.item.nama)} <span class="mono muted">(${esc(sr.item.nim)})</span></div>
                    <div class="found-meta">${esc(sr.item.prodi)} · Semester ${esc(sr.item.semester)} · Ditemukan dalam <strong>${sr.path.length} perbandingan</strong></div>
                    <div class="trail">
                      ${sr.path
                        .map(
                          (k, idx) =>
                            `${idx > 0 ? '<span class="sep">→</span>' : ""}<span class="step ${idx === sr.path.length - 1 ? "last" : ""}">${esc(k)}</span>`
                        )
                        .join("")}
                    </div>
                  </div>
                `
                : `
                  <div class="found err">
                    <div class="found-title" style="color:var(--danger)">NIM Tidak Ditemukan</div>
                    <div class="found-meta">${esc(sr.message)}</div>
                    ${
                      sr.path?.length
                        ? `<div class="trail">${sr.path.map((k, idx) => `${idx > 0 ? '<span class="sep">→</span>' : ""}<span class="step">${esc(k)}</span>`).join("")}</div>`
                        : ""
                    }
                  </div>
                `
              : ""
          }
        </section>
      </div>

      <section class="panel span-7">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">OBSERVATORIUM POHON BINER</div>
            <h2>Topologi Binary Search Tree</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <button type="button" class="btn sm" id="bst-theme-btn">${state.mhsDarkCanvas ? "Kanvas Terang" : "Blueprint Gelap"}</button>
            <div class="seg" id="bst-depth-seg" role="group" aria-label="Kedalaman BST">
              ${[3, 4, 5, 6]
                .map((d) => `<button type="button" data-depth="${d}" class="${state.mhsTreeDepth === d ? "on" : ""}">${d} Lv</button>`)
                .join("")}
            </div>
          </div>
        </div>
        <div id="bst-canvas">
          ${renderBstSvg(treeData.root, sr?.path || [], Boolean(sr?.found))}
        </div>
      </section>

      <section class="panel span-5">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">URUTAN KUNJUNGAN</div>
            <h2>Traversal Pohon (${travList.length})</h2>
          </div>
          <div class="seg" id="bst-trav-seg">
            ${[
              ["inorder", "Inorder"],
              ["preorder", "Preorder"],
              ["postorder", "Postorder"],
            ]
              .map(([k, lbl]) => `<button type="button" data-mode="${k}" class="${state.mhsTraversalMode === k ? "on" : ""}">${lbl}</button>`)
              .join("")}
          </div>
        </div>
        <p class="hint">Klik chip NIM untuk menyorot lokasinya di pohon BST.</p>
        ${
          travList.length
            ? `<div class="chips" id="trav-chips">
                ${travList
                  .map(
                    (m, i) => `<button type="button" class="chip ${hitNim === m.nim ? "hit" : ""}" data-chip-nim="${esc(m.nim)}" title="${esc(m.nama)}"><b>${i + 1}</b><span class="mono">${esc(m.nim)}</span></button>`
                  )
                  .join("")}
              </div>`
            : `<div class="hint">Belum ada simpul untuk ditelusuri.</div>`
        }
      </section>

      <section class="panel span-7">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">TABEL DATA MASTER</div>
            <h2>Elemen DynamicArray (${filtered.length} / ${items.length})</h2>
          </div>
          <input class="input" id="mhs-filter" style="max-width:240px;height:34px" placeholder="Saring NIM / nama / prodi…" value="${esc(state.mhsFilter)}">
        </div>
        ${
          filtered.length
            ? `
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr><th>Idx</th><th>NIM</th><th>Nama Mahasiswa</th><th>Program Studi</th><th class="num">Smt</th><th class="num">Aksi</th></tr>
                  </thead>
                  <tbody>
                    ${filtered
                      .map(
                        (m, idx) => `
                      <tr class="${hitNim === m.nim ? "hl" : ""}">
                        <td class="muted mono">[${idx}]</td>
                        <td class="mono"><strong>${esc(m.nim)}</strong></td>
                        <td>${esc(m.nama)}</td>
                        <td>${esc(m.prodi)}</td>
                        <td class="num mono">${m.semester}</td>
                        <td class="num">
                          <div class="row-actions">
                            <button type="button" class="icon-btn" title="Lacak di BST" data-inspect-mhs="${esc(m.nim)}">${ICONS.search}</button>
                            <button type="button" class="icon-btn" title="Ubah" data-edit-mhs="${esc(m.nim)}">${ICONS.edit}</button>
                            <button type="button" class="icon-btn danger" title="Hapus" data-del-mhs="${esc(m.nim)}">${ICONS.trash}</button>
                          </div>
                        </td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
            : `<div class="empty"><div class="empty-icon">${ICONS.users}</div><p>${items.length ? "Tidak ada mahasiswa yang cocok dengan saringan." : "Belum ada data mahasiswa."}</p></div>`
        }
      </section>
    </div>
  `;

  const runBstSearch = async (nim) => {
    const clean = (nim || "").trim();
    if (!clean) return;
    try {
      const res = await api(`/api/mahasiswa/cari?nim=${encodeURIComponent(clean)}`);
      state.mhsSearch = { ...res, query: clean };
      await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
    }
  };

  document.getElementById("btn-toggle-tape")?.addEventListener("click", () => {
    state.mhsShowTape = !state.mhsShowTape;
    renderCurrentRoute(false);
  });

  document.getElementById("bst-theme-btn")?.addEventListener("click", () => {
    state.mhsDarkCanvas = !state.mhsDarkCanvas;
    renderCurrentRoute(false);
  });

  document.getElementById("mhs-mem-tape")?.addEventListener("click", (e) => {
    const cell = e.target.closest("[data-tape-nim]");
    if (cell) runBstSearch(cell.dataset.tapeNim);
  });

  document.getElementById("trav-chips")?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-chip-nim]");
    if (chip) runBstSearch(chip.dataset.chipNim);
  });

  document.getElementById("form-mhs").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      nim: document.getElementById("mhs-nim").value,
      nama: document.getElementById("mhs-nama").value,
      prodi: document.getElementById("mhs-prodi").value,
      semester: document.getElementById("mhs-smt").value,
    };
    try {
      const url = state.mhsEdit ? "/api/mahasiswa/ubah" : "/api/mahasiswa/tambah";
      const r = await api(url, payload);
      toast(r.message, r.ok);
      if (r.ok) {
        state.mhsEdit = null;
        await renderCurrentRoute(false);
      }
    } catch (err) {
      toast(err.message, false);
    }
  });

  document.getElementById("mhs-cancel-edit")?.addEventListener("click", () => {
    state.mhsEdit = null;
    renderCurrentRoute(false);
  });

  document.getElementById("form-mhs-cari").addEventListener("submit", (e) => {
    e.preventDefault();
    runBstSearch(document.getElementById("mhs-cari-nim").value);
  });

  document.getElementById("bst-canvas").addEventListener("click", (e) => {
    const g = e.target.closest("g.node[data-nim]");
    if (g) runBstSearch(g.dataset.nim);
  });

  document.getElementById("bst-depth-seg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-depth]");
    if (!btn) return;
    state.mhsTreeDepth = Number(btn.dataset.depth);
    renderCurrentRoute(false);
  });

  document.getElementById("bst-trav-seg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-mode]");
    if (!btn) return;
    state.mhsTraversalMode = btn.dataset.mode;
    renderCurrentRoute(false);
  });

  document.getElementById("mhs-filter").addEventListener("input", (e) => {
    state.mhsFilter = e.target.value;
    const pos = e.target.selectionStart;
    renderCurrentRoute(false).then(() => {
      const inp = document.getElementById("mhs-filter");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    });
  });

  main.querySelectorAll("[data-inspect-mhs]").forEach((btn) => {
    btn.addEventListener("click", () => runBstSearch(btn.dataset.inspectMhs));
  });

  main.querySelectorAll("[data-edit-mhs]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = items.find((x) => x.nim === btn.dataset.editMhs);
      if (m) {
        state.mhsEdit = { ...m };
        renderCurrentRoute(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  main.querySelectorAll("[data-del-mhs]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const nim = btn.dataset.delMhs;
      const ok = await confirmModal({
        title: `Hapus Mahasiswa ${nim}?`,
        body: "Data akan dihapus dari DynamicArray dan BinarySearchTree (ditolak otomatis bila mahasiswa masih memiliki KRS atau tiket antrean).",
        confirmText: "Hapus",
        danger: true,
      });
      if (!ok) return;
      const r = await api("/api/mahasiswa/hapus", { nim });
      toast(r.message, r.ok);
      if (r.ok && state.mhsSearch?.item?.nim === nim) state.mhsSearch = null;
      await renderCurrentRoute(false);
    });
  });
}

// =========================================================================
// 02 // MATA KULIAH (Live Polynomial Rolling Hash Calculator + Bucket Matrix)
// =========================================================================
function computePolyHashBreakdown(rawKey, m) {
  const key = (rawKey || "").trim().toUpperCase();
  if (!key || !m) return { key: "", terms: [], bucket: 0 };
  let hashVal = 0;
  const p = 31;
  let pPow = 1;
  const terms = [];
  for (let i = 0; i < key.length; i++) {
    const code = key.charCodeAt(i);
    const contrib = (code * pPow) % m;
    hashVal = (hashVal + contrib) % m;
    terms.push({ ch: key[i], code, powIdx: i, contrib });
    pPow = (pPow * p) % m;
  }
  return { key, terms, bucket: hashVal };
}

function renderHashFormulaHtml(rawKey, m) {
  const info = computePolyHashBreakdown(rawKey, m);
  if (!info.key) {
    return `<div class="hf-top"><span>POLYNOMIAL ROLLING HASH · h(k) = Σ (ord(cᵢ) · 31ⁱ) mod ${m}</span></div><div class="hint" style="color:var(--dark-muted)">Ketik Kode MK untuk melihat perhitungan indeks bucket secara langsung.</div>`;
  }
  return `
    <div class="hf-top">
      <span>RUMUS PYTHON: h("${esc(info.key)}") = Σ (ord(cᵢ) · 31ⁱ) mod ${m}</span>
      <span>KAPASITAS PRIMA m = ${m}</span>
    </div>
    <div class="hf-terms">
      ${info.terms
        .map(
          (t, idx) =>
            `${idx > 0 ? '<span style="color:var(--dark-muted)">+</span>' : ""}<span class="hf-char">'<b>${esc(t.ch)}</b>'(${t.code})·31<sup>${t.powIdx}</sup></span>`
        )
        .join("")}
      <span class="hf-res">mod ${m} = Bucket #${String(info.bucket).padStart(2, "0")}</span>
    </div>
  `;
}

async function renderMatkul(main) {
  const [mkData, hashData] = await Promise.all([api("/api/matkul"), api("/api/matkul/hash")]);
  const items = mkData.items;
  const ed = state.mkEdit;
  const sr = state.mkSearch;
  const liveKey = sr?.query || state.mkLiveKey || (items[0]?.kode_mk ?? "PIF201");
  const collisionCount = hashData.buckets.filter((b) => b.length >= 2).length;
  const lfPct = Math.min(100, hashData.load_factor * 100);
  const maxPct = Math.min(100, hashData.max_load_factor * 100);

  const bucketEntries = hashData.buckets
    .map((chain, idx) => ({ idx, chain }))
    .filter(({ chain }) => {
      if (state.mkFilterBucket === "filled") return chain.length >= 1;
      if (state.mkFilterBucket === "collision") return chain.length >= 2;
      return true;
    });

  main.innerHTML = `
    <header class="page-head">
      <div>
        <h1>Data Mata Kuliah</h1>
        <p class="lead">Pemetaan kunci berkecepatan rata-rata <code>O(1)</code> menggunakan <strong>HashTable</strong> dengan <em>Polynomial Rolling Hash</em> (<code>p = 31</code>), rantai <em>Separate Chaining</em>, dan ekspansi kapasitas bilangan prima.</p>
        <div class="ds-row">
          <span class="ds-chip accent">n = ${hashData.n} Mata Kuliah</span>
          <span class="ds-chip">m = ${hashData.m} Bucket Prima</span>
          <span class="ds-chip">Load Factor = ${hashData.load_factor.toFixed(3)} / ${hashData.max_load_factor}</span>
        </div>
      </div>
    </header>

    <div class="grid-side">
      <div class="col span-5">
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">REGISTRASI KURIKULUM</div>
              <h2>${ed ? "Ubah Mata Kuliah" : "Tambah Mata Kuliah"}</h2>
            </div>
            ${ed ? `<span class="badge s-terdaftar">MODE UBAH</span>` : ""}
          </div>
          <form class="form" id="form-mk">
            <div class="row2">
              <label class="field">
                <span>Kode MK</span>
                <input class="input mono" id="mk-kode" placeholder="PIF104" value="${esc(ed?.kode_mk || "")}" ${ed ? "readonly" : ""} required>
              </label>
              <label class="field">
                <span>Bobot SKS (1–6)</span>
                <input class="input" type="number" min="1" max="6" id="mk-sks" value="${esc(ed?.sks ?? 3)}" required>
              </label>
            </div>
            <label class="field">
              <span>Nama Mata Kuliah</span>
              <input class="input" id="mk-nama" placeholder="Contoh: Pemrograman Sistem" value="${esc(ed?.nama || "")}" required>
            </label>
            <div class="form-actions">
              ${ed ? `<button type="button" class="btn" id="mk-cancel-edit">Batal</button>` : ""}
              <button type="submit" class="btn primary">${ed ? ICONS.check : ICONS.plus}<span>${ed ? "Simpan Perubahan" : "Masukkan ke HashTable"}</span></button>
            </div>
          </form>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">INSPEKSI BUCKET</div>
              <h2>Kalkulator &amp; Pencarian Hash</h2>
            </div>
            <span class="badge">O(1) avg</span>
          </div>
          <p class="hint">Ketik Kode MK untuk melihat evaluasi fungsi hash secara langsung dan melacak posisi rantainya.</p>
          <form class="inline-form" id="form-mk-cari">
            <input class="input mono" id="mk-cari-kode" placeholder="Kode MK (mis. PIF201)" value="${esc(sr?.query || "")}" required>
            <button type="submit" class="btn accent">${ICONS.search}<span>Cari</span></button>
          </form>
          ${
            sr
              ? sr.found
                ? `
                  <div class="found ok">
                    <div class="found-title">${esc(sr.item.nama)} <span class="mono muted">(${esc(sr.item.kode_mk)})</span></div>
                    <div class="found-meta">${sr.item.sks} SKS · Dipetakan ke <strong>Bucket #${String(sr.bucket).padStart(2, "0")}</strong> (simpul ke-${sr.position} pada rantai)</div>
                  </div>
                `
                : `
                  <div class="found err">
                    <div class="found-title" style="color:var(--danger)">Kode MK Tidak Ditemukan</div>
                    <div class="found-meta">${esc(sr.message)}</div>
                  </div>
                `
              : ""
          }
        </section>
      </div>

      <section class="panel span-7">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">VISUALISASI HASH TABLE</div>
            <h2>Matriks Bucket Prima &amp; Separate Chaining</h2>
          </div>
          <div class="seg" id="mk-bucket-seg">
            <button type="button" data-f="all" class="${state.mkFilterBucket === "all" ? "on" : ""}">Semua (${hashData.m})</button>
            <button type="button" data-f="filled" class="${state.mkFilterBucket === "filled" ? "on" : ""}">Terisi</button>
            <button type="button" data-f="collision" class="${state.mkFilterBucket === "collision" ? "on" : ""}">Collision (${collisionCount})</button>
          </div>
        </div>

        <div class="hash-formula-box" id="hash-formula-box">
          ${renderHashFormulaHtml(liveKey, hashData.m)}
        </div>

        <div class="stats">
          <div class="stat">
            <div class="stat-label">Elemen (n)</div>
            <div class="stat-value">${hashData.n}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Kapasitas Prima (m)</div>
            <div class="stat-value">${hashData.m}</div>
          </div>
          <div class="stat">
            <div class="stat-label">Load Factor (Ambang ${hashData.max_load_factor})</div>
            <div class="stat-value">${hashData.load_factor.toFixed(3)}</div>
            <div class="meter" title="Load factor terhadap batas resize 0.75">
              <i class="${hashData.load_factor > 0.6 ? "high" : ""}" style="width:${lfPct}%"></i>
              <b style="left:${maxPct}%"></b>
            </div>
          </div>
        </div>

        ${
          hashData.resize_logs.length
            ? `<ul class="logs">${hashData.resize_logs.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`
            : ""
        }

        <div class="legend">
          <span><i style="background:var(--bg);border:1px solid var(--line-strong)"></i>1 Simpul</span>
          <span><i style="background:var(--warn-soft);border:1px solid var(--warn)"></i>Collision (Rantai ≥ 2)</span>
          <span><i style="background:var(--accent)"></i>Target Pencarian</span>
        </div>

        <div class="buckets" id="bucket-grid">
          ${
            bucketEntries.length
              ? bucketEntries
                  .map(({ idx, chain }) => {
                    const isHitBucket = sr && sr.bucket === idx;
                    const cls = [
                      "bucket",
                      chain.length === 0 ? "empty" : "filled",
                      chain.length >= 2 ? "collide" : "",
                      isHitBucket ? "hit" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");
                    return `
                      <div class="${cls}">
                        <span class="idx">#${String(idx).padStart(2, "0")}</span>
                        ${
                          chain.length === 0
                            ? `<span class="muted mono" style="font-size:10.5px">NULL</span>`
                            : chain
                                .map(
                                  (k, ci) =>
                                    `${ci > 0 ? '<span class="arr">→</span>' : ""}<span class="key ${sr?.found && sr.item.kode_mk === k ? "hit" : ""}" data-kode="${esc(k)}">${esc(k)}</span>`
                                )
                                .join("")
                        }
                      </div>
                    `;
                  })
                  .join("")
              : `<div class="hint">Tidak ada bucket untuk filter ini.</div>`
          }
        </div>
      </section>

      <section class="panel span-12">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">KATALOG MATA KULIAH</div>
            <h2>Daftar Mata Kuliah Tersimpan (${items.length})</h2>
          </div>
          <span class="hint">Tersinkronisasi otomatis pada DynamicArray, HashTable, dan simpul PrerequisiteGraph</span>
        </div>
        ${
          items.length
            ? `
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr><th>#</th><th>Kode MK</th><th>Nama Mata Kuliah</th><th class="num">Bucket</th><th class="num">SKS</th><th class="num">Aksi</th></tr>
                  </thead>
                  <tbody>
                    ${items
                      .map((m, idx) => {
                        const bIdx = computePolyHashBreakdown(m.kode_mk, hashData.m).bucket;
                        return `
                          <tr class="${sr?.found && sr.item.kode_mk === m.kode_mk ? "hl" : ""}">
                            <td class="muted mono">${idx + 1}</td>
                            <td class="mono"><strong>${esc(m.kode_mk)}</strong></td>
                            <td class="wrap">${esc(m.nama)}</td>
                            <td class="num mono muted">#${String(bIdx).padStart(2, "0")}</td>
                            <td class="num mono">${m.sks}</td>
                            <td class="num">
                              <div class="row-actions">
                                <button type="button" class="icon-btn" title="Inspeksi Bucket" data-inspect-mk="${esc(m.kode_mk)}">${ICONS.search}</button>
                                <button type="button" class="icon-btn" title="Ubah" data-edit-mk="${esc(m.kode_mk)}">${ICONS.edit}</button>
                                <button type="button" class="icon-btn danger" title="Hapus" data-del-mk="${esc(m.kode_mk)}">${ICONS.trash}</button>
                              </div>
                            </td>
                          </tr>
                        `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
            : `<div class="empty"><div class="empty-icon">${ICONS.book}</div><p>Belum ada data mata kuliah.</p></div>`
        }
      </section>
    </div>
  `;

  // Live hash calculator while typing in either Kode MK field
  const formulaBox = document.getElementById("hash-formula-box");
  const bindLiveFormula = (inputEl) => {
    inputEl?.addEventListener("input", () => {
      const v = inputEl.value.trim();
      state.mkLiveKey = v;
      if (formulaBox) formulaBox.innerHTML = renderHashFormulaHtml(v || liveKey, hashData.m);
    });
  };
  bindLiveFormula(document.getElementById("mk-cari-kode"));
  bindLiveFormula(document.getElementById("mk-kode"));

  const runMkSearch = async (kode) => {
    const clean = (kode || "").trim().toUpperCase();
    if (!clean) return;
    try {
      const res = await api(`/api/matkul/cari?kode=${encodeURIComponent(clean)}`);
      state.mkSearch = { ...res, query: clean };
      state.mkLiveKey = clean;
      await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
    }
  };

  document.getElementById("form-mk").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      kode_mk: document.getElementById("mk-kode").value,
      nama: document.getElementById("mk-nama").value,
      sks: document.getElementById("mk-sks").value,
    };
    try {
      const url = state.mkEdit ? "/api/matkul/ubah" : "/api/matkul/tambah";
      const r = await api(url, payload);
      toast(r.message, r.ok);
      if (r.ok) {
        state.mkEdit = null;
        state.mkLiveKey = payload.kode_mk;
        await renderCurrentRoute(false);
      }
    } catch (err) {
      toast(err.message, false);
    }
  });

  document.getElementById("mk-cancel-edit")?.addEventListener("click", () => {
    state.mkEdit = null;
    renderCurrentRoute(false);
  });

  document.getElementById("form-mk-cari").addEventListener("submit", (e) => {
    e.preventDefault();
    runMkSearch(document.getElementById("mk-cari-kode").value);
  });

  document.getElementById("bucket-grid").addEventListener("click", (e) => {
    const k = e.target.closest(".key[data-kode]");
    if (k) runMkSearch(k.dataset.kode);
  });

  document.getElementById("mk-bucket-seg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-f]");
    if (!btn) return;
    state.mkFilterBucket = btn.dataset.f;
    renderCurrentRoute(false);
  });

  main.querySelectorAll("[data-inspect-mk]").forEach((btn) => {
    btn.addEventListener("click", () => runMkSearch(btn.dataset.inspectMk));
  });

  main.querySelectorAll("[data-edit-mk]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = items.find((x) => x.kode_mk === btn.dataset.editMk);
      if (m) {
        state.mkEdit = { ...m };
        renderCurrentRoute(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  main.querySelectorAll("[data-del-mk]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const kode = btn.dataset.delMk;
      const ok = await confirmModal({
        title: `Hapus Mata Kuliah ${kode}?`,
        body: "Mata kuliah akan dihapus dari DynamicArray, HashTable, dan PrerequisiteGraph bila tidak sedang dipakai di KRS maupun menjadi prasyarat.",
        confirmText: "Hapus",
        danger: true,
      });
      if (!ok) return;
      const r = await api("/api/matkul/hapus", { kode_mk: kode });
      toast(r.message, r.ok);
      if (r.ok && state.mkSearch?.item?.kode_mk === kode) state.mkSearch = null;
      await renderCurrentRoute(false);
    });
  });
}

// =========================================================================
// 03 // DOSEN (DynamicArray Sequential Linear Search O(n) Step Scanner)
// =========================================================================
function animateDosenLinearScan(targetIndex, found) {
  state.dosenScanTimers.forEach((t) => clearTimeout(t));
  state.dosenScanTimers = [];
  const boxes = Array.from(document.querySelectorAll(".scan-box"));
  boxes.forEach((b) => {
    b.classList.remove("scanning", "miss", "hit");
    const st = b.querySelector("[data-scan-status]");
    if (st) st.textContent = "";
  });

  const limit = found ? targetIndex : boxes.length - 1;
  boxes.forEach((box, idx) => {
    if (idx > limit) return;
    const t = setTimeout(() => {
      box.classList.add("scanning");
      const st = box.querySelector("[data-scan-status]");
      if (found && idx === targetIndex) {
        box.classList.remove("scanning");
        box.classList.add("hit");
        if (st) st.textContent = "== HIT";
      } else {
        setTimeout(() => {
          box.classList.remove("scanning");
          box.classList.add("miss");
          if (st) st.textContent = "≠";
        }, 90);
      }
    }, idx * 120);
    state.dosenScanTimers.push(t);
  });
}

async function renderDosen(main) {
  const data = await api("/api/dosen");
  const items = data.items;
  const ed = state.dosenEdit;
  const sr = state.dosenSearch;

  main.innerHTML = `
    <header class="page-head">
      <div>
        <h1>Data Dosen Pengampu</h1>
        <p class="lead">Pengelolaan elemen sekuensial pada <strong>DynamicArray</strong> dengan demonstrasi pemindaian <em>Linear Search</em> <code>O(n)</code> sel demi sel dari indeks <code>[0]</code> serta pergeseran elemen saat penghapusan.</p>
        <div class="ds-row">
          <span class="ds-chip accent">DynamicArray: ${items.length} dosen aktif</span>
          <span class="ds-chip">Linear Search: O(n) perbandingan sekuensial</span>
        </div>
      </div>
    </header>

    <section class="panel">
      <div class="panel-head">
        <div>
          <div class="panel-kicker">SIMULATOR PEMINDAIAN SEKUENSIAL</div>
          <h2>Blok Indeks DynamicArray [0 .. ${Math.max(0, items.length - 1)}]</h2>
        </div>
        <span class="hint">Klik salah satu blok dosen untuk menjalankan animasi Linear Search dari indeks [0]</span>
      </div>
      ${
        items.length
          ? `<div class="scan-track" id="dosen-scan-track">
              ${items
                .map(
                  (d, idx) => `
                <div class="scan-box" data-scan-id="${esc(d.id_dosen)}" title="${esc(d.nama)} — ${esc(d.bidang_keahlian)}">
                  <div class="sb-top"><span>[${idx}]</span><span data-scan-status></span></div>
                  <div class="sb-id">${esc(d.id_dosen)}</div>
                  <div class="sb-name">${esc(d.nama)}</div>
                </div>
              `
                )
                .join("")}
            </div>`
          : `<div class="hint" style="margin-bottom:8px">Belum ada blok memori dosen untuk dipindai.</div>`
      }
    </section>

    <div class="grid-side">
      <div class="col span-5">
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">FORMULIR DOSEN</div>
              <h2>${ed ? "Ubah Data Dosen" : "Tambah Dosen"}</h2>
            </div>
            ${ed ? `<span class="badge s-terdaftar">MODE UBAH</span>` : ""}
          </div>
          <form class="form" id="form-dosen">
            <label class="field">
              <span>ID Dosen</span>
              <input class="input mono" id="dsn-id" placeholder="DSN006" value="${esc(ed?.id_dosen || "")}" ${ed ? "readonly" : ""} required>
            </label>
            <label class="field">
              <span>Nama Lengkap &amp; Gelar</span>
              <input class="input" id="dsn-nama" placeholder="Nama lengkap beserta gelar" value="${esc(ed?.nama || "")}" required>
            </label>
            <label class="field">
              <span>Bidang Keahlian</span>
              <input class="input" id="dsn-bidang" placeholder="Contoh: Algoritma & Struktur Data" value="${esc(ed?.bidang_keahlian || "")}" required>
            </label>
            <div class="form-actions">
              ${ed ? `<button type="button" class="btn" id="dsn-cancel-edit">Batal</button>` : ""}
              <button type="submit" class="btn primary">${ed ? ICONS.check : ICONS.plus}<span>${ed ? "Simpan Perubahan" : "Tambah ke DynamicArray"}</span></button>
            </div>
          </form>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">PENCARIAN SEKUENSIAL</div>
              <h2>Linear Search ID Dosen</h2>
            </div>
            <span class="badge">O(n)</span>
          </div>
          <form class="inline-form" id="form-dsn-cari">
            <input class="input mono" id="dsn-cari-id" placeholder="ID Dosen (mis. DSN003)" value="${esc(sr?.query || "")}" required>
            <button type="submit" class="btn accent">${ICONS.search}<span>Pindai</span></button>
          </form>
          ${
            sr
              ? sr.found
                ? `
                  <div class="found ok">
                    <div class="found-title">${esc(sr.item.nama)} <span class="mono muted">(${esc(sr.item.id_dosen)})</span></div>
                    <div class="found-meta">Bidang: ${esc(sr.item.bidang_keahlian)} · Ditemukan pada <strong>indeks [${sr.index}]</strong> setelah ${sr.index + 1} langkah sekuensial</div>
                  </div>
                `
                : `
                  <div class="found err">
                    <div class="found-title" style="color:var(--danger)">Tidak Ditemukan</div>
                    <div class="found-meta">${esc(sr.message)}</div>
                  </div>
                `
              : ""
          }
        </section>
      </div>

      <section class="panel span-7">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">DIREKTORI PENGAJAR</div>
            <h2>Tabel Elemen Dosen (${items.length})</h2>
          </div>
          <span class="hint">Penghapusan menggeser elemen sebelah kanan ke kiri</span>
        </div>
        ${
          items.length
            ? `
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr><th>Indeks</th><th>ID Dosen</th><th>Nama Dosen</th><th>Bidang Keahlian</th><th class="num">Aksi</th></tr>
                  </thead>
                  <tbody>
                    ${items
                      .map(
                        (d, idx) => `
                      <tr class="${sr?.found && sr.item.id_dosen === d.id_dosen ? "hl" : ""}">
                        <td class="mono muted">[${idx}]</td>
                        <td class="mono"><strong>${esc(d.id_dosen)}</strong></td>
                        <td class="wrap">${esc(d.nama)}</td>
                        <td class="wrap">${esc(d.bidang_keahlian)}</td>
                        <td class="num">
                          <div class="row-actions">
                            <button type="button" class="icon-btn" title="Pindai Linear" data-scan-btn="${esc(d.id_dosen)}">${ICONS.search}</button>
                            <button type="button" class="icon-btn" title="Ubah" data-edit-dsn="${esc(d.id_dosen)}">${ICONS.edit}</button>
                            <button type="button" class="icon-btn danger" title="Hapus" data-del-dsn="${esc(d.id_dosen)}">${ICONS.trash}</button>
                          </div>
                        </td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
            : `<div class="empty"><div class="empty-icon">${ICONS.award}</div><p>Belum ada data dosen.</p></div>`
        }
      </section>
    </div>
  `;

  if (sr && items.length) {
    animateDosenLinearScan(sr.found ? sr.index : items.length - 1, Boolean(sr.found));
  }

  const runDosenSearch = async (idRaw) => {
    const q = (idRaw || "").trim().toUpperCase();
    if (!q) return;
    const res = await api(`/api/dosen/cari?id=${encodeURIComponent(q)}`);
    state.dosenSearch = { ...res, query: q };
    await renderCurrentRoute(false);
  };

  document.getElementById("dosen-scan-track")?.addEventListener("click", (e) => {
    const box = e.target.closest("[data-scan-id]");
    if (box) runDosenSearch(box.dataset.scanId);
  });

  main.querySelectorAll("[data-scan-btn]").forEach((btn) => {
    btn.addEventListener("click", () => runDosenSearch(btn.dataset.scanBtn));
  });

  document.getElementById("form-dosen").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      id_dosen: document.getElementById("dsn-id").value,
      nama: document.getElementById("dsn-nama").value,
      bidang_keahlian: document.getElementById("dsn-bidang").value,
    };
    try {
      const url = state.dosenEdit ? "/api/dosen/ubah" : "/api/dosen/tambah";
      const r = await api(url, payload);
      toast(r.message, r.ok);
      if (r.ok) {
        state.dosenEdit = null;
        await renderCurrentRoute(false);
      }
    } catch (err) {
      toast(err.message, false);
    }
  });

  document.getElementById("dsn-cancel-edit")?.addEventListener("click", () => {
    state.dosenEdit = null;
    renderCurrentRoute(false);
  });

  document.getElementById("form-dsn-cari").addEventListener("submit", (e) => {
    e.preventDefault();
    runDosenSearch(document.getElementById("dsn-cari-id").value);
  });

  main.querySelectorAll("[data-edit-dsn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = items.find((x) => x.id_dosen === btn.dataset.editDsn);
      if (d) {
        state.dosenEdit = { ...d };
        renderCurrentRoute(false);
      }
    });
  });

  main.querySelectorAll("[data-del-dsn]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.delDsn;
      const ok = await confirmModal({
        title: `Hapus Dosen ${id}?`,
        body: "Elemen akan dihapus dari DynamicArray dan seluruh elemen setelahnya digeser satu posisi ke kiri.",
        confirmText: "Hapus",
        danger: true,
      });
      if (!ok) return;
      const r = await api("/api/dosen/hapus", { id_dosen: id });
      toast(r.message, r.ok);
      if (r.ok && state.dosenSearch?.item?.id_dosen === id) state.dosenSearch = null;
      await renderCurrentRoute(false);
    });
  });
}

// =========================================================================
// 04 // PENGELOLAAN KRS (Live Pre-Flight Readiness & 6-Structure Circuit)
// =========================================================================
async function renderKrs(main) {
  const [krsData, mhsData, mkData, graphData] = await Promise.all([
    api("/api/krs"),
    api("/api/mahasiswa"),
    api("/api/matkul"),
    api("/api/graph"),
  ]);

  const mhsMap = new Map(mhsData.items.map((m) => [m.nim, m]));
  const mkMap = new Map(mkData.items.map((m) => [m.kode_mk, m]));
  const prereqMap = new Map(graphData.vertices.map((v) => [v.kode, v.prasyarat]));

  const qNim = state.krsFilterNim.trim().toLowerCase();
  const filtered = krsData.items.filter((k) => {
    if (state.krsFilterStatus !== "ALL" && k.status !== state.krsFilterStatus) return false;
    if (qNim && !k.nim.toLowerCase().includes(qNim) && !k.nama_mhs.toLowerCase().includes(qNim)) return false;
    return true;
  });

  const circuitStages = [
    { no: "01", ds: "BinarySearchTree", bigo: "O(log n)", desc: "Verifikasi eksistensi NIM mahasiswa" },
    { no: "02", ds: "HashTable", bigo: "O(1)", desc: "Resolusi cepat objek Kode MK" },
    { no: "03", ds: "DynamicArray", bigo: "O(k)", desc: "Cek duplikasi MK aktif mahasiswa" },
    { no: "04", ds: "DirectedGraph", bigo: "O(deg)", desc: "Validasi seluruh prasyarat berstatus LULUS" },
    { no: "05", ds: "Singly LinkedList", bigo: "O(1)", desc: "Catat jejak transaksi di pointer tail" },
    { no: "06", ds: "Stack (LIFO)", bigo: "O(1)", desc: "Simpan frame snapshot untuk Undo" },
  ];

  main.innerHTML = `
    <header class="page-head">
      <div>
        <h1>Mesin Pengelolaan KRS</h1>
        <p class="lead">Titik temu enam struktur data: setiap pengambilan mata kuliah melewati validasi berantai sebelum ditulis ke penyimpanan master, log riwayat, dan tumpukan undo.</p>
        <div class="ds-row">
          <span class="ds-chip accent">Sirkuit 6 Struktur Data</span>
          <span class="ds-chip">${krsData.items.length} Transaksi Tersimpan</span>
        </div>
      </div>
    </header>

    <div class="grid-side">
      <div class="col span-4">
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">EKSEKUSI TRANSAKSI</div>
              <h2>Formulir &amp; Pra-Validasi KRS</h2>
            </div>
          </div>
          <form class="form" id="form-krs">
            <label class="field">
              <span>NIM Mahasiswa (BST Lookup)</span>
              <input class="input mono" id="krs-nim" list="dl-nim" placeholder="Contoh: 12550110001" required>
              <datalist id="dl-nim">
                ${mhsData.items.map((m) => `<option value="${esc(m.nim)}">${esc(m.nama)} (Smt ${m.semester})</option>`).join("")}
              </datalist>
            </label>
            <label class="field">
              <span>Kode Mata Kuliah (HashTable Lookup)</span>
              <input class="input mono" id="krs-mk" list="dl-mk" placeholder="Contoh: PIF201" required>
              <datalist id="dl-mk">
                ${mkData.items.map((m) => `<option value="${esc(m.kode_mk)}">${esc(m.nama)} (${m.sks} SKS)</option>`).join("")}
              </datalist>
            </label>

            <div class="krs-readiness" id="krs-readiness">
              <div class="hint">Pilih NIM dan Kode MK untuk memeriksa kelayakan prasyarat secara langsung sebelum eksekusi.</div>
            </div>

            <div class="btn-grid">
              <button type="submit" class="btn primary" data-act="tambah">${ICONS.plus}<span>Ambil KRS (TERDAFTAR)</span></button>
              <button type="button" class="btn success" id="btn-krs-lulus">${ICONS.check}<span>Tandai LULUS</span></button>
              <button type="button" class="btn danger" id="btn-krs-batal">${ICONS.x}<span>Batalkan KRS</span></button>
            </div>
          </form>

          <div class="circuit-grid" id="krs-circuit">
            ${circuitStages
              .map(
                (s, idx) => {
                  const st = state.krsLastStageState?.[idx] || "";
                  return `
                    <div class="circuit-step ${st}" data-stage-idx="${idx}">
                      <div class="cs-head"><span class="cs-no">TAHAP ${s.no}</span><span>${esc(s.bigo)}</span></div>
                      <div class="cs-ds">${esc(s.ds)}</div>
                      <div class="cs-desc">${esc(s.desc)}</div>
                    </div>
                  `;
                }
              )
              .join("")}
          </div>
        </section>
      </div>

      <section class="panel span-8">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">REKAMAN KARTU RENCANA STUDI</div>
            <h2>Daftar Transaksi KRS (${filtered.length} / ${krsData.items.length})</h2>
          </div>
          <div class="seg" id="krs-status-seg">
            ${[
              ["ALL", "Semua"],
              ["TERDAFTAR", "Terdaftar"],
              ["LULUS", "Lulus"],
              ["DIBATALKAN", "Batal"],
            ]
              .map(([k, lbl]) => `<button type="button" data-st="${k}" class="${state.krsFilterStatus === k ? "on" : ""}">${lbl}</button>`)
              .join("")}
          </div>
        </div>

        <div class="filter-bar">
          <input class="input" id="krs-filter-nim" placeholder="Saring berdasarkan NIM atau nama mahasiswa…" value="${esc(state.krsFilterNim)}">
        </div>

        ${
          filtered.length
            ? `
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr><th>ID KRS</th><th>Mahasiswa</th><th>Mata Kuliah</th><th>Status</th><th class="num">Aksi</th></tr>
                  </thead>
                  <tbody>
                    ${filtered
                      .map((k) => {
                        const stCls =
                          k.status === "LULUS" ? "s-lulus" : k.status === "DIBATALKAN" ? "s-dibatalkan" : "s-terdaftar";
                        return `
                          <tr>
                            <td class="mono"><strong>${esc(k.id_krs)}</strong></td>
                            <td>
                              <div class="mono">${esc(k.nim)}</div>
                              <div class="muted" style="font-size:11.5px">${esc(k.nama_mhs)} · Smt ${k.semester}</div>
                            </td>
                            <td class="wrap">
                              <div class="mono"><strong>${esc(k.kode_mk)}</strong></div>
                              <div class="muted" style="font-size:11.5px">${esc(k.nama_mk)}</div>
                            </td>
                            <td><span class="badge ${stCls}">${esc(k.status)}</span></td>
                            <td class="num">
                              <div class="row-actions">
                                ${
                                  k.status === "TERDAFTAR"
                                    ? `
                                      <button type="button" class="btn sm" data-quick-lulus="${esc(k.nim)}|${esc(k.kode_mk)}">Luluskan</button>
                                      <button type="button" class="btn sm danger" data-quick-batal="${esc(k.nim)}|${esc(k.kode_mk)}">Batal</button>
                                    `
                                    : `<span class="muted mono" style="font-size:11px">—</span>`
                                }
                              </div>
                            </td>
                          </tr>
                        `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
            : `<div class="empty"><div class="empty-icon">${ICONS.clipboard}</div><p>${krsData.items.length ? "Tidak ada KRS untuk saringan ini." : "Belum ada transaksi KRS."}</p></div>`
        }
      </section>
    </div>
  `;

  const nimInp = document.getElementById("krs-nim");
  const mkInp = document.getElementById("krs-mk");
  const readyBox = document.getElementById("krs-readiness");

  const updateReadiness = () => {
    const nim = nimInp.value.trim();
    const kode = mkInp.value.trim().toUpperCase();
    if (!nim && !kode) {
      readyBox.innerHTML = `<div class="hint">Pilih NIM dan Kode MK untuk memeriksa kelayakan prasyarat secara langsung sebelum eksekusi.</div>`;
      return;
    }

    const mhs = mhsMap.get(nim);
    const mk = mkMap.get(kode);
    const studentKrs = krsData.items.filter((k) => k.nim === nim && k.status !== "DIBATALKAN");
    const lulusSet = new Set(studentKrs.filter((k) => k.status === "LULUS").map((k) => k.kode_mk));
    const prereqs = prereqMap.get(kode) || [];

    const mhsLine = nim
      ? mhs
        ? `<div class="kr-row"><span><strong>1. BST:</strong> ${esc(mhs.nama)} (Smt ${mhs.semester})</span><span class="badge s-lulus">VALID</span></div>`
        : `<div class="kr-row"><span><strong>1. BST:</strong> NIM ${esc(nim)} tidak terdaftar</span><span class="badge s-dibatalkan">GAGAL</span></div>`
      : "";

    const mkLine = kode
      ? mk
        ? `<div class="kr-row"><span><strong>2. HashTable:</strong> ${esc(mk.nama)} (${mk.sks} SKS)</span><span class="badge s-lulus">O(1) HIT</span></div>`
        : `<div class="kr-row"><span><strong>2. HashTable:</strong> Kode ${esc(kode)} tidak ditemukan</span><span class="badge s-dibatalkan">GAGAL</span></div>`
      : "";

    let prereqLine = "";
    if (mk) {
      if (!prereqs.length) {
        prereqLine = `<div class="kr-row"><span><strong>4. DirectedGraph:</strong> Tanpa prasyarat wajib</span><span class="badge s-lulus">SIAP DIAMBIL</span></div>`;
      } else {
        const badges = prereqs
          .map((p) => {
            const ok = lulusSet.has(p);
            return `<span class="badge ${ok ? "s-lulus" : "s-dibatalkan"}">${esc(p)} ${ok ? "✓ LULUS" : "✗ BELUM"}</span>`;
          })
          .join(" ");
        prereqLine = `<div class="kr-row"><span><strong>4. Prasyarat ${esc(kode)}:</strong></span><span>${badges}</span></div>`;
      }
    }

    readyBox.innerHTML = mhsLine + mkLine + prereqLine || `<div class="hint">Lengkapi NIM &amp; Kode MK.</div>`;
  };

  nimInp.addEventListener("input", updateReadiness);
  mkInp.addEventListener("input", updateReadiness);

  const submitKrs = async (endpoint) => {
    const nim = nimInp.value.trim();
    const kode_mk = mkInp.value.trim().toUpperCase();
    if (!nim || !kode_mk) {
      toast("Isi NIM dan Kode MK terlebih dahulu.", false);
      return;
    }
    try {
      const r = await api(endpoint, { nim, kode_mk });
      state.krsLastStageState = r.ok
        ? ["active", "active", "active", "active", "active", endpoint.endsWith("/lulus") ? "" : "active"]
        : ["active", "active", "fail", "fail", "", ""];
      toast(r.message, r.ok);
      await renderCurrentRoute(false);
    } catch (err) {
      const msg = (err.message || "").toLowerCase();
      let failIdx = 3;
      if (msg.includes("nim")) failIdx = 0;
      else if (msg.includes("mata kuliah") && msg.includes("tidak")) failIdx = 1;
      else if (msg.includes("sudah")) failIdx = 2;
      else if (msg.includes("prasyarat")) failIdx = 3;
      state.krsLastStageState = Array.from({ length: 6 }, (_, i) => (i < failIdx ? "active" : i === failIdx ? "fail" : ""));
      toast(err.message, false);
      await renderCurrentRoute(false);
    }
  };

  document.getElementById("form-krs").addEventListener("submit", (e) => {
    e.preventDefault();
    submitKrs("/api/krs/tambah");
  });
  document.getElementById("btn-krs-lulus").addEventListener("click", () => submitKrs("/api/krs/lulus"));
  document.getElementById("btn-krs-batal").addEventListener("click", () => submitKrs("/api/krs/batal"));

  document.getElementById("krs-status-seg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-st]");
    if (!btn) return;
    state.krsFilterStatus = btn.dataset.st;
    renderCurrentRoute(false);
  });

  document.getElementById("krs-filter-nim").addEventListener("input", (e) => {
    state.krsFilterNim = e.target.value;
    const pos = e.target.selectionStart;
    renderCurrentRoute(false).then(() => {
      const inp = document.getElementById("krs-filter-nim");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    });
  });

  main.querySelectorAll("[data-quick-lulus]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const [nim, kode_mk] = btn.dataset.quickLulus.split("|");
      const r = await api("/api/krs/lulus", { nim, kode_mk });
      toast(r.message, r.ok);
      await renderCurrentRoute(false);
    });
  });

  main.querySelectorAll("[data-quick-batal]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const [nim, kode_mk] = btn.dataset.quickBatal.split("|");
      const r = await api("/api/krs/batal", { nim, kode_mk });
      toast(r.message, r.ok);
      await renderCurrentRoute(false);
    });
  });
}

// =========================================================================
// 05 // RIWAYAT (Singly LinkedList Pointer Tape) & UNDO (Dark LIFO Chamber)
// =========================================================================
async function renderRiwayat(main) {
  const data = await api("/api/riwayat");
  const { riwayat, stack } = data;

  main.innerHTML = `
    <header class="page-head">
      <div>
        <h1>Riwayat Audit &amp; Mesin Undo KRS</h1>
        <p class="lead">Catatan kronologis dirangkai searah pada <strong>Singly LinkedList</strong> (<code>HEAD → TAIL → NULL</code>), sedangkan pembatalan aksi terakhir dieksekusi oleh <strong>Stack LIFO</strong> pada panggung instrumen gelap.</p>
        <div class="ds-row">
          <span class="ds-chip accent">Stack LIFO: ${stack.length} frame</span>
          <span class="ds-chip">Singly LinkedList: ${riwayat.length} node</span>
        </div>
      </div>
    </header>

    <div class="grid-side">
      <section class="panel panel-dark span-5">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">SILO MEMORI LIFO</div>
            <h2>Stack Undo (Top → Bottom)</h2>
          </div>
          <span class="mono muted" style="font-size:11px">Pop O(1)</span>
        </div>
        <p class="hint">Frame paling atas (<code>TOP</code>) selalu di-<em>pop</em> lebih dulu untuk membalikkan status KRS terakhir.</p>
        <button type="button" class="btn accent block" id="btn-undo" ${stack.length === 0 ? "disabled" : ""}>
          ${ICONS.undo}<span>Pop &amp; Undo Transaksi Terakhir</span>
        </button>

        ${
          stack.length
            ? `
              <div class="lifo-chamber">
                ${stack
                  .map(
                    (a, idx) => `
                  <div class="stk-frame ${idx === 0 ? "is-top" : ""}">
                    ${idx === 0 ? '<span class="ptr-flag tail" style="right:12px">TOP POINTER</span>' : ""}
                    <div class="stk-row">
                      <span class="badge ${a.tipe === "BATAL" ? "a-batal" : "a-tambah"}">${esc(a.tipe)}</span>
                      <span class="mono"><strong>${esc(a.id_krs)}</strong></span>
                    </div>
                    <div class="stk-sub">NIM <span class="mono" style="color:#fff">${esc(a.nim)}</span> · MK <span class="mono" style="color:#fff">${esc(a.kode_mk)}</span></div>
                    <div class="stk-sub">Snapshot: ${esc(a.sebelum || "(baru)")} → <strong>${esc(a.sesudah)}</strong></div>
                  </div>
                `
                  )
                  .join("")}
                <div class="stk-base">═══ DASAR STACK (BOTTOM) ═══</div>
              </div>
            `
            : `<div class="empty" style="padding:28px 12px;color:var(--dark-muted)"><div class="empty-icon" style="background:var(--dark-card);border-color:var(--dark-line);color:var(--dark-ink)">${ICONS.undo}</div><p>Stack LIFO kosong. Tambahkan atau batalkan KRS di modul Mesin KRS untuk mengisi tumpukan.</p></div>`
        }
      </section>

      <section class="panel span-7">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">RANTAI POINTER SEARAH</div>
            <h2>Pita Node Singly LinkedList</h2>
          </div>
          <span class="hint">Setiap simpul menyimpan <code>[data | •next]</code></span>
        </div>
        ${
          riwayat.length
            ? `
              <div class="ll-tape">
                ${riwayat
                  .map((r, idx) => {
                    const cls = r.aksi === "BATAL" ? "a-batal" : r.aksi === "UNDO" ? "a-undo" : "a-tambah";
                    const isHead = idx === 0;
                    const isTail = idx === riwayat.length - 1;
                    return `
                      <div class="ll-card">
                        ${isHead ? '<span class="ptr-flag">HEAD</span>' : ""}
                        ${isTail ? '<span class="ptr-flag tail">TAIL</span>' : ""}
                        <div class="ll-data">
                          <div class="ll-top">
                            <span class="badge ${cls}">${esc(r.aksi)}</span>
                            <span class="mono muted" style="font-size:11px">${esc(r.id_krs)}</span>
                          </div>
                          <div class="ll-body mono">${esc(r.kode_mk)} · ${esc(r.nim)}</div>
                          <div class="ll-meta">${esc(r.keterangan)}</div>
                          <div class="ll-time">${esc(r.timestamp)}</div>
                        </div>
                        <div class="ll-next-cell" title="Pointer next">•</div>
                      </div>
                      <span class="ll-arrow" aria-hidden="true">${ICONS.arrow}</span>
                    `;
                  })
                  .join("")}
                <span class="ll-null">NULL</span>
              </div>
            `
            : `<div class="empty"><div class="empty-icon">${ICONS.history}</div><p>Singly LinkedList riwayat masih kosong.</p></div>`
        }
      </section>

      ${
        riwayat.length
          ? `
            <section class="panel span-12">
              <div class="panel-head">
                <div>
                  <div class="panel-kicker">LOG KRONOLOGIS</div>
                  <h2>Tabel Audit Riwayat (${riwayat.length})</h2>
                </div>
              </div>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr><th>#</th><th>Waktu</th><th>Aksi</th><th>ID KRS</th><th>NIM</th><th>Kode MK</th><th>Keterangan</th></tr>
                  </thead>
                  <tbody>
                    ${riwayat
                      .map((r, i) => {
                        const cls = r.aksi === "BATAL" ? "a-batal" : r.aksi === "UNDO" ? "a-undo" : "a-tambah";
                        return `
                          <tr>
                            <td class="muted mono">${i + 1}</td>
                            <td class="mono muted">${esc(r.timestamp)}</td>
                            <td><span class="badge ${cls}">${esc(r.aksi)}</span></td>
                            <td class="mono">${esc(r.id_krs)}</td>
                            <td class="mono">${esc(r.nim)}</td>
                            <td class="mono"><strong>${esc(r.kode_mk)}</strong></td>
                            <td class="wrap">${esc(r.keterangan)}</td>
                          </tr>
                        `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
            </section>
          `
          : ""
      }
    </div>
  `;

  document.getElementById("btn-undo")?.addEventListener("click", async () => {
    try {
      const r = await api("/api/undo", {});
      toast(r.message, r.ok);
      await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
    }
  });
}

// =========================================================================
// 06 // ANTREAN LAYANAN (Campus LED Counter Display Board + Ticket Stubs)
// =========================================================================
async function renderAntrean(main) {
  const [qData, mhsData] = await Promise.all([api("/api/antrean"), api("/api/mahasiswa")]);
  const items = qData.items;
  const served = state.lastServed;
  const frontTicket = items[0] || null;
  const rearTicket = items.length ? items[items.length - 1] : null;

  main.innerHTML = `
    <header class="page-head">
      <div>
        <h1>Loket Antrean Layanan Akademik</h1>
        <p class="lead">Simulasi loket pelayanan fakultas menggunakan struktur <strong>Queue (FIFO — First-In, First-Out)</strong> berbasis rantai pointer <code>FRONT</code> dan <code>REAR</code> berbiaya konstan <code>O(1)</code>.</p>
        <div class="ds-row">
          <span class="ds-chip accent">Queue FIFO: ${items.length} menunggu</span>
          <span class="ds-chip">Enqueue Rear O(1) · Dequeue Front O(1)</span>
        </div>
      </div>
    </header>

    <!-- High-Contrast Campus Counter LED Board -->
    <section class="counter-board" aria-label="Layar pemanggil loket akademik">
      <div class="cb-cell ${served ? "active" : ""}">
        <span class="cb-label">LOKET 01 // SEDANG DILAYANI</span>
        <div class="cb-num">${served ? `#${String(served.no_antrean).padStart(3, "0")}` : "— — —"}</div>
        <div class="cb-sub">${served ? `${esc(served.nama)} (${esc(served.nim)}) · ${esc(served.keperluan)}` : "Belum ada panggilan loket"}</div>
      </div>
      <div class="cb-cell">
        <span class="cb-label">POINTER FRONT // GILIRAN BERIKUTNYA</span>
        <div class="cb-num">${frontTicket ? `#${String(frontTicket.no_antrean).padStart(3, "0")}` : "KOSONG"}</div>
        <div class="cb-sub">${frontTicket ? `${esc(frontTicket.nama)} · ${esc(frontTicket.keperluan)}` : "Tidak ada antrean menunggu"}</div>
      </div>
      <div class="cb-cell">
        <span class="cb-label">POINTER REAR // EKOR ANTREAN</span>
        <div class="cb-num">${rearTicket ? `#${String(rearTicket.no_antrean).padStart(3, "0")}` : "000"}</div>
        <div class="cb-sub">${items.length} mahasiswa dalam antrean aktif</div>
      </div>
    </section>

    <div class="grid-side">
      <div class="col span-5">
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">CETAK TIKET BARU</div>
              <h2>Pendaftaran Antrean (Enqueue)</h2>
            </div>
            <span class="badge">REAR O(1)</span>
          </div>
          <form class="form" id="form-antrean">
            <label class="field">
              <span>NIM Mahasiswa</span>
              <input class="input mono" id="ant-nim" list="dl-ant-nim" placeholder="Pilih atau ketik NIM" required>
              <datalist id="dl-ant-nim">
                ${mhsData.items.map((m) => `<option value="${esc(m.nim)}">${esc(m.nama)}</option>`).join("")}
              </datalist>
            </label>
            <label class="field">
              <span>Keperluan Layanan</span>
              <input class="input" id="ant-keperluan" placeholder="Contoh: Konsultasi & Validasi KRS" required>
              <div class="preset-row" id="ant-presets">
                ${["Validasi KRS", "Konsultasi Dosen PA", "Revisi SKS", "Cetak Kartu Studi"]
                  .map((p) => `<button type="button" class="preset-chip" data-preset="${esc(p)}">${esc(p)}</button>`)
                  .join("")}
              </div>
            </label>
            <button type="submit" class="btn primary block">${ICONS.plus}<span>Ambil Nomor Antrean (Enqueue)</span></button>
          </form>
        </section>

        <section class="panel panel-band">
          <div class="panel-head">
            <div>
              <div class="panel-kicker">PANGGILAN PETUGAS</div>
              <h2>Panggil Mahasiswa Terdepan (Dequeue)</h2>
            </div>
            <span class="badge">FRONT O(1)</span>
          </div>
          <button type="button" class="btn success block" id="btn-layani" ${items.length === 0 ? "disabled" : ""}>
            ${ICONS.check}<span>Layani Tiket FRONT Sekarang</span>
          </button>
        </section>
      </div>

      <section class="panel span-7">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">JALUR ANTREAN FIFO</div>
            <h2>Kupon Tiket Antrean (FRONT → REAR)</h2>
          </div>
          <span class="hint">${items.length ? `${items.length} kupon menunggu panggilan` : "Jalur antrean lengang"}</span>
        </div>
        ${
          items.length
            ? `
              <div class="ticket-conveyor">
                ${items
                  .map((t, idx) => {
                    const isFront = idx === 0;
                    const isRear = idx === items.length - 1;
                    return `
                      ${idx > 0 ? `<span class="ll-arrow" aria-hidden="true">${ICONS.arrow}</span>` : ""}
                      <article class="ticket-stub ${isFront ? "is-front" : ""}">
                        ${isFront ? '<span class="ptr-flag">FRONT</span>' : ""}
                        ${isRear ? '<span class="ptr-flag tail" style="right:12px">REAR</span>' : ""}
                        <div class="ts-top">
                          <span class="ts-no">#${String(t.no_antrean).padStart(3, "0")}</span>
                          <span class="ts-time">${esc(t.waktu_daftar)}</span>
                        </div>
                        <div class="ts-body">
                          <div class="ts-name" title="${esc(t.nama)}">${esc(t.nama)}</div>
                          <div class="ts-nim">${esc(t.nim)}</div>
                          <span class="ts-need">${esc(t.keperluan)}</span>
                        </div>
                      </article>
                    `;
                  })
                  .join("")}
              </div>
            `
            : `<div class="empty"><div class="empty-icon">${ICONS.ticket}</div><p>Belum ada mahasiswa di jalur antrean loket.</p></div>`
        }
      </section>
    </div>
  `;

  document.getElementById("ant-presets").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-preset]");
    if (!chip) return;
    const inp = document.getElementById("ant-keperluan");
    inp.value = chip.dataset.preset;
    inp.focus();
  });

  document.getElementById("form-antrean").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const r = await api("/api/antrean/daftar", {
        nim: document.getElementById("ant-nim").value,
        keperluan: document.getElementById("ant-keperluan").value,
      });
      toast(r.message, r.ok);
      if (r.ok) await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
    }
  });

  document.getElementById("btn-layani")?.addEventListener("click", async () => {
    try {
      const r = await api("/api/antrean/layani", {});
      toast(r.message, r.ok);
      if (r.ok && r.tiket) state.lastServed = r.tiket;
      await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
    }
  });
}

// =========================================================================
// 07 // GRAPH PRASYARAT (Topological DAG Blueprint + Hover Edges + BFS/DFS)
// =========================================================================
function renderGraphSvg(vertices, edges) {
  const connectedSet = new Set();
  edges.forEach(([u, v]) => {
    connectedSet.add(u);
    connectedSet.add(v);
  });

  const activeVerts = vertices.filter((v) => connectedSet.has(v.kode));
  const isolatedVerts = vertices.filter((v) => !connectedSet.has(v.kode));

  if (activeVerts.length === 0) {
    return {
      svg: `<div class="empty"><div class="empty-icon">${ICONS.graph}</div><p>Belum ada busur relasi prasyarat pada graph. Muat data simulasi atau tambahkan relasi di bawah.</p></div>`,
      isolated: isolatedVerts,
    };
  }

  const level = new Map();
  activeVerts.forEach((v) => level.set(v.kode, 0));
  for (let iter = 0; iter < activeVerts.length; iter++) {
    let changed = false;
    for (const [u, v] of edges) {
      if (level.has(u) && level.has(v)) {
        const cand = level.get(u) + 1;
        if (cand > level.get(v)) {
          level.set(v, cand);
          changed = true;
        }
      }
    }
    if (!changed) break;
  }

  const cols = new Map();
  let maxCol = 0;
  for (const v of activeVerts) {
    const c = level.get(v.kode) || 0;
    maxCol = Math.max(maxCol, c);
    if (!cols.has(c)) cols.set(c, []);
    cols.get(c).push(v);
  }
  cols.forEach((arr) => arr.sort((a, b) => a.kode.localeCompare(b.kode)));

  const maxRows = Math.max(...Array.from(cols.values()).map((a) => a.length));
  const boxW = 122;
  const boxH = 52;
  const gapX = 162;
  const gapY = 82;
  const padX = 24;
  const padTop = 44;
  const padBottom = 26;
  const width = padX * 2 + maxCol * gapX + boxW;
  const height = Math.max(230, padTop + padBottom + (maxRows - 1) * gapY + boxH);

  const pos = new Map();
  const colHeaders = [];
  for (let c = 0; c <= maxCol; c++) {
    const arr = cols.get(c) || [];
    const colX = padX + c * gapX;
    colHeaders.push(`<text class="g-col-label" x="${colX + boxW / 2}" y="22">TINGKAT 0${c + 1}</text>`);
    const availH = height - padTop - padBottom;
    const colHeight = (arr.length - 1) * gapY + boxH;
    const startY = padTop + (availH - colHeight) / 2;
    arr.forEach((v, r) => {
      pos.set(v.kode, { x: colX, y: startY + r * gapY });
    });
  }

  const edgesSvg = edges
    .map(([u, v]) => {
      const p1 = pos.get(u);
      const p2 = pos.get(v);
      if (!p1 || !p2) return "";
      const x1 = p1.x + boxW;
      const y1 = p1.y + boxH / 2;
      const x2 = p2.x - 6;
      const y2 = p2.y + boxH / 2;
      const dx = Math.max(46, (x2 - x1) * 0.5);
      return `<path class="g-edge" data-u="${esc(u)}" data-v="${esc(v)}" d="M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}" marker-end="url(#arrow)"/>`;
    })
    .join("");

  const nodesSvg = activeVerts
    .map((v) => {
      const p = pos.get(v.kode);
      const shortName = v.nama.length > 18 ? v.nama.slice(0, 17) + "…" : v.nama;
      return `
        <g class="g-node" id="gnode-${esc(v.kode)}" data-kode="${esc(v.kode)}" transform="translate(${p.x},${p.y})">
          <title>${esc(v.kode)} — ${esc(v.nama)} (Prasyarat: ${v.prasyarat.length ? v.prasyarat.join(", ") : "Tidak ada"})</title>
          <rect width="${boxW}" height="${boxH}" rx="8"/>
          <text class="g-code" x="${boxW / 2}" y="22">${esc(v.kode)}</text>
          <text class="g-name" x="${boxW / 2}" y="38">${esc(shortName)}</text>
          <g class="g-step" transform="translate(${boxW - 6}, 4)">
            <circle r="11"/>
            <text id="gstep-${esc(v.kode)}"></text>
          </g>
        </g>
      `;
    })
    .join("");

  return {
    svg: `
      <div class="blueprint-well ${state.graphDarkCanvas ? "dark" : ""}">
        <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z"/>
            </marker>
          </defs>
          ${colHeaders.join("")}
          ${edgesSvg}
          ${nodesSvg}
        </svg>
      </div>
    `,
    isolated: isolatedVerts,
  };
}

function animateGraphTraversal(order, start) {
  state.graphAnimTimers.forEach((t) => clearTimeout(t));
  state.graphAnimTimers = [];
  document.querySelectorAll(".g-node").forEach((el) => {
    el.classList.remove("visited", "start");
    const txt = el.querySelector(".g-step text");
    if (txt) txt.textContent = "";
  });
  if (!order || !order.length) return;
  order.forEach((kode, idx) => {
    const t = setTimeout(() => {
      const g = document.getElementById(`gnode-${kode}`);
      const stepTxt = document.getElementById(`gstep-${kode}`);
      if (g) {
        g.classList.add("visited");
        if (kode === start) g.classList.add("start");
      }
      if (stepTxt) stepTxt.textContent = String(idx + 1);
    }, idx * 140);
    state.graphAnimTimers.push(t);
  });
}

async function renderPrasyarat(main) {
  const [graphData, demoData] = await Promise.all([api("/api/graph"), api("/api/graph/demo")]);
  const { vertices, edges } = graphData;

  if (vertices.length && !vertices.some((v) => v.kode === state.graphStart)) {
    state.graphStart = vertices[0].kode;
  }

  const { svg, isolated } = renderGraphSvg(vertices, edges);
  const go = state.graphOrder;

  main.innerHTML = `
    <header class="page-head">
      <div>
        <h1>Peta Kurikulum &amp; Graph Prasyarat</h1>
        <p class="lead">Ketergantungan mata kuliah dimodelkan sebagai <strong>Directed Acyclic Graph</strong> berbasis <em>Adjacency List</em> (<code>HashTable</code> + <code>DynamicArray</code>) dengan simulator gelombang <strong>BFS</strong>, <strong>DFS</strong>, dan pencegah siklus otomatis.</p>
        <div class="ds-row">
          <span class="ds-chip accent">${vertices.length} Simpul (Vertex)</span>
          <span class="ds-chip">${edges.length} Busur Prasyarat (Edge)</span>
          <span class="ds-chip">Deteksi Siklus DFS Aktif</span>
        </div>
      </div>
    </header>

    <section class="panel">
      <div class="panel-head">
        <div>
          <div class="panel-kicker">KANVAS TOPOLOGIS DAG</div>
          <h2>Simulator Penelusuran BFS (Queue) &amp; DFS (Stack)</h2>
        </div>
        <div class="graph-tools">
          <button type="button" class="btn sm" id="graph-theme-btn">${state.graphDarkCanvas ? "Kanvas Terang" : "Blueprint Gelap"}</button>
          <div class="seg" id="graph-mode-seg">
            <button type="button" data-m="bfs" class="${state.graphMode === "bfs" ? "on" : ""}">BFS (Queue)</button>
            <button type="button" data-m="dfs" class="${state.graphMode === "dfs" ? "on" : ""}">DFS (Stack)</button>
          </div>
          <select class="select" id="graph-start-sel" aria-label="Simpul awal">
            ${
              vertices.length
                ? vertices
                    .map(
                      (v) => `<option value="${esc(v.kode)}" ${v.kode === state.graphStart ? "selected" : ""}>${esc(v.kode)} — ${esc(v.nama)}</option>`
                    )
                    .join("")
                : `<option value="">(Graph kosong)</option>`
            }
          </select>
          <button type="button" class="btn accent" id="btn-run-trav" ${vertices.length === 0 ? "disabled" : ""}>
            ${ICONS.play}<span>Telusuri</span>
          </button>
        </div>
      </div>

      <p class="hint">Arahkan kursor ke simpul untuk menyorot busur prasyarat masuk (amber) &amp; MK lanjutan keluar (hijau), atau klik simpul untuk memulai BFS/DFS.</p>

      <div id="graph-canvas">${svg}</div>

      ${
        go
          ? `
            <div class="order">
              <span class="badge s-terdaftar">${esc(go.mode.toUpperCase())} DARI ${esc(go.start)}</span>
              ${go.order
                .map(
                  (k, i) => `${i > 0 ? '<span class="muted mono">→</span>' : ""}<span class="chip"><b>${i + 1}</b><span class="mono">${esc(k)}</span></span>`
                )
                .join("")}
            </div>
          `
          : ""
      }

      ${
        isolated.length
          ? `
            <div class="iso">
              <span>Simpul mandiri (tanpa busur prasyarat):</span>
              ${isolated.map((v) => `<span class="ds-chip" title="${esc(v.nama)}">${esc(v.kode)}</span>`).join("")}
            </div>
          `
          : ""
      }
    </section>

    <div class="grid-2">
      <section class="panel">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">EDITOR ADJACENCY LIST</div>
            <h2>Kelola Busur Prasyarat (u → v)</h2>
          </div>
          <span class="badge">Anti-Cycle</span>
        </div>
        <form class="form" id="form-edge" style="margin-bottom:16px">
          <div class="row2">
            <label class="field">
              <span>MK Prasyarat (u)</span>
              <select class="select" id="edge-u" required>
                ${vertices.map((v) => `<option value="${esc(v.kode)}">${esc(v.kode)} — ${esc(v.nama)}</option>`).join("")}
              </select>
            </label>
            <label class="field">
              <span>MK Lanjutan (v)</span>
              <select class="select" id="edge-v" required>
                ${vertices
                  .map((v, idx) => `<option value="${esc(v.kode)}" ${idx === 1 ? "selected" : ""}>${esc(v.kode)} — ${esc(v.nama)}</option>`)
                  .join("")}
              </select>
            </label>
          </div>
          <button type="submit" class="btn primary block" ${vertices.length < 2 ? "disabled" : ""}>${ICONS.plus}<span>Tambah Busur Prasyarat (u → v)</span></button>
        </form>

        ${
          vertices.length
            ? `
              <div class="table-wrap" style="max-height:300px">
                <table>
                  <thead>
                    <tr><th>Simpul (u)</th><th>Tetangga Keluar / MK Lanjutan (v)</th></tr>
                  </thead>
                  <tbody>
                    ${vertices
                      .map(
                        (v) => `
                      <tr>
                        <td class="mono"><strong>${esc(v.kode)}</strong></td>
                        <td class="wrap">
                          ${
                            v.keluar.length
                              ? `<div class="nb">${v.keluar
                                  .map(
                                    (nb) =>
                                      `<span class="key">${esc(nb)}<button type="button" class="del-edge" title="Hapus busur ${esc(v.kode)} -> ${esc(nb)}" data-del-edge="${esc(v.kode)}|${esc(nb)}">×</button></span>`
                                  )
                                  .join("")}</div>`
                              : `<span class="muted mono" style="font-size:11px">∅</span>`
                          }
                        </td>
                      </tr>
                    `
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
            `
            : `<div class="hint">Tambahkan mata kuliah terlebih dahulu untuk membentuk relasi.</div>`
        }
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">DEMONSTRASI FLEKSIBILITAS KELAS</div>
            <h2>Variasi Undirected &amp; Weighted Graph</h2>
          </div>
          <span class="badge">4 Mode Graph</span>
        </div>
        <p class="hint">Kelas <code>PrerequisiteGraph</code> yang sama mendukung konfigurasi tak-berarah (<em>co-requisite</em>) maupun berbobot SKS.</p>

        <div class="panel-kicker" style="margin:10px 0 6px">1. UNDIRECTED GRAPH (CO-REQUISITE DUA ARAH)</div>
        <ul class="demo-list" style="margin-bottom:14px">
          ${Object.entries(demoData.undirected)
            .map(
              ([v, nbs]) => `<li><span class="mono"><strong>${esc(v)}</strong></span><span class="muted mono">↔</span><span>${nbs.map((n) => `<code class="mono">${esc(n)}</code>`).join(", ")}</span></li>`
            )
            .join("")}
        </ul>

        <div class="panel-kicker" style="margin:10px 0 6px">2. WEIGHTED DIRECTED GRAPH (BOBOT SKS)</div>
        <ul class="demo-list">
          ${Object.entries(demoData.weighted)
            .map(
              ([v, nbs]) =>
                `<li><span class="mono"><strong>${esc(v)}</strong></span><span class="muted mono">→</span><span>${
                  nbs.length
                    ? nbs.map(([t, w]) => `<code class="mono">${esc(t)}</code> <span class="badge">${esc(w)} SKS</span>`).join(" ")
                    : '<span class="muted">(simpul terminal)</span>'
                }</span></li>`
            )
            .join("")}
        </ul>
      </section>
    </div>
  `;

  if (go) animateGraphTraversal(go.order, go.start);

  // Interactive edge highlight on node hover
  const canvasEl = document.getElementById("graph-canvas");
  canvasEl?.addEventListener("mouseover", (e) => {
    const node = e.target.closest("g.g-node[data-kode]");
    if (!node) return;
    const kode = node.dataset.kode;
    canvasEl.querySelectorAll(".g-edge").forEach((edge) => {
      const isOut = edge.dataset.u === kode;
      const isIn = edge.dataset.v === kode;
      edge.classList.toggle("hl-out", isOut);
      edge.classList.toggle("hl-in", isIn);
      edge.classList.toggle("dim", !isOut && !isIn);
    });
  });
  canvasEl?.addEventListener("mouseleave", () => {
    canvasEl.querySelectorAll(".g-edge").forEach((edge) => {
      edge.classList.remove("hl-out", "hl-in", "dim");
    });
  });

  document.getElementById("graph-theme-btn")?.addEventListener("click", () => {
    state.graphDarkCanvas = !state.graphDarkCanvas;
    renderCurrentRoute(false);
  });

  const runTraversal = async () => {
    const start = document.getElementById("graph-start-sel").value;
    if (!start) return;
    state.graphStart = start;
    try {
      const res = await api(`/api/graph/telusuri?start=${encodeURIComponent(start)}&mode=${state.graphMode}`);
      state.graphOrder = res;
      await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
    }
  };

  document.getElementById("graph-mode-seg").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-m]");
    if (!btn) return;
    state.graphMode = btn.dataset.m;
    if (state.graphOrder) runTraversal();
    else renderCurrentRoute(false);
  });

  document.getElementById("graph-start-sel").addEventListener("change", (e) => {
    state.graphStart = e.target.value;
  });

  document.getElementById("btn-run-trav")?.addEventListener("click", runTraversal);

  canvasEl?.addEventListener("click", (e) => {
    const g = e.target.closest("g.g-node[data-kode]");
    if (!g) return;
    state.graphStart = g.dataset.kode;
    const sel = document.getElementById("graph-start-sel");
    if (sel) sel.value = state.graphStart;
    runTraversal();
  });

  document.getElementById("form-edge").addEventListener("submit", async (e) => {
    e.preventDefault();
    const prasyarat = document.getElementById("edge-u").value;
    const lanjutan = document.getElementById("edge-v").value;
    try {
      const r = await api("/api/graph/tambah", { prasyarat, lanjutan });
      toast(r.message, r.ok);
      if (r.ok) {
        state.graphOrder = null;
        await renderCurrentRoute(false);
      }
    } catch (err) {
      toast(err.message, false);
    }
  });

  main.querySelectorAll("[data-del-edge]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const [prasyarat, lanjutan] = btn.dataset.delEdge.split("|");
      const r = await api("/api/graph/hapus", { prasyarat, lanjutan });
      toast(r.message, r.ok);
      if (r.ok) {
        state.graphOrder = null;
        await renderCurrentRoute(false);
      }
    });
  });
}

// =========================================================================
// 08 // SIMULASI & BENCHMARK (Empirical Telemetry Charts + Speedup Matrix)
// =========================================================================
const SERIES_NAMES = ["Array Dinamis", "Linked List", "BST", "Hash Table"];

function renderBenchChart(title, scales, seriesObj, logScale) {
  const w = 340;
  const h = 198;
  const padL = 54;
  const padR = 16;
  const padT = 14;
  const padB = 28;
  const pw = w - padL - padR;
  const ph = h - padT - padB;

  const allVals = SERIES_NAMES.flatMap((n) => seriesObj[n] || []).filter((v) => v > 0);
  const minV = Math.min(...allVals, 1e-6);
  const maxV = Math.max(...allVals, 1e-3);

  const yOf = (v) => {
    const safe = Math.max(v, minV);
    const t = logScale
      ? (Math.log10(safe) - Math.log10(minV)) / Math.max(1e-9, Math.log10(maxV) - Math.log10(minV))
      : safe / maxV;
    return padT + ph * (1 - Math.min(1, Math.max(0, t)));
  };
  const xOf = (i) => padL + (i / Math.max(1, scales.length - 1)) * pw;

  const ticks = [0, 0.5, 1].map((t) => {
    const val = logScale ? Math.pow(10, Math.log10(minV) + t * (Math.log10(maxV) - Math.log10(minV))) : t * maxV;
    const y = padT + ph * (1 - t);
    return { y, label: val < 0.01 ? `${(val * 1000).toFixed(2)}ms` : `${val.toFixed(3)}s` };
  });

  // Compute winner at n=10.000
  const lastIdx = scales.length - 1;
  let bestName = SERIES_NAMES[0];
  let bestVal = Infinity;
  let worstVal = 0;
  SERIES_NAMES.forEach((name) => {
    const v = (seriesObj[name] || [])[lastIdx] ?? Infinity;
    if (v < bestVal) { bestVal = v; bestName = name; }
    if (v < Infinity && v > worstVal) worstVal = v;
  });
  const speedup = bestVal > 0 && worstVal > 0 ? (worstVal / bestVal).toFixed(1) : "1.0";

  const linesSvg = SERIES_NAMES.map((name, sIdx) => {
    const vals = seriesObj[name] || [];
    const pts = vals.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
    const dots = vals
      .map(
        (v, i) =>
          `<circle class="c${sIdx}" cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="4"><title>${esc(name)} (n=${scales[i]}): ${v.toFixed(6)} dtk</title></circle>`
      )
      .join("");
    return `<polyline class="line c${sIdx}" points="${pts}"/>${dots}`;
  }).join("");

  return `
    <div class="chart">
      <div class="chart-head">
        <h3>${esc(title)}</h3>
        <span class="badge s-lulus" title="Struktur tercepat pada n=10.000">${esc(bestName)} (${speedup}×)</span>
      </div>
      <svg viewBox="0 0 ${w} ${h}">
        <g class="grid">
          ${ticks.map((tk) => `<line x1="${padL}" y1="${tk.y.toFixed(1)}" x2="${w - padR}" y2="${tk.y.toFixed(1)}"/>`).join("")}
        </g>
        <g class="axis">
          ${ticks.map((tk) => `<text x="${padL - 6}" y="${(tk.y + 3).toFixed(1)}" text-anchor="end">${esc(tk.label)}</text>`).join("")}
          ${scales.map((s, i) => `<text x="${xOf(i).toFixed(1)}" y="${h - 6}" text-anchor="middle">${s.toLocaleString("id-ID")}</text>`).join("")}
        </g>
        ${linesSvg}
      </svg>
    </div>
  `;
}

function renderBenchRows(opLabel, seriesObj) {
  const colBest = [0, 1, 2].map((c) => Math.min(...SERIES_NAMES.map((n) => seriesObj[n][c])));
  return SERIES_NAMES.map((name, rIdx) => {
    const vals = seriesObj[name];
    return `
      <tr>
        <td>${rIdx === 0 ? `<strong>${esc(opLabel)}</strong>` : `<span class="muted">${esc(opLabel)}</span>`}</td>
        <td><strong>${esc(name)}</strong></td>
        ${vals.map((v, c) => `<td class="num mono ${v === colBest[c] ? "best" : ""}">${v.toFixed(6)}</td>`).join("")}
      </tr>
    `;
  }).join("");
}

async function renderBenchmark(main) {
  const ov = state.overview;
  const br = state.benchResult;
  const logScale = state.benchScaleMode === "log";

  let searchSpeedup = null;
  if (br) {
    const arrSearch10k = br.search["Array Dinamis"]?.[2] || 0;
    const hashSearch10k = br.search["Hash Table"]?.[2] || 1e-6;
    searchSpeedup = (arrSearch10k / Math.max(hashSearch10k, 1e-9)).toFixed(0);
  }

  main.innerHTML = `
    <header class="page-head">
      <div>
        <h1>Laboratorium Simulasi &amp; Benchmark</h1>
        <p class="lead">Pengukuran waktu eksekusi murni operasi <strong>Insert</strong>, <strong>Search</strong>, dan <strong>Delete</strong> pada skala 100, 1.000, hingga 10.000 rekaman acak menggunakan <code>gc.disable()</code> dan <code>time.perf_counter()</code>.</p>
      </div>
    </header>

    <div class="grid-2">
      <section class="panel">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">GENERATOR DATA UJI</div>
            <h2>Paket Data Simulasi Akademik</h2>
          </div>
          <span class="badge ${ov.seeded ? "s-lulus" : ""}">${ov.seeded ? "SEED AKTIF" : "BELUM DIMUAT"}</span>
        </div>
        <p class="hint">Membangkitkan 100 mahasiswa acak (<code>seed=42</code>), 18 mata kuliah (memicu 2× resize prima 11 → 23 → 47 serta 2 collision alami), 5 dosen, 11 busur prasyarat kurikulum, dan 3 KRS awal.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button type="button" class="btn primary" id="btn-seed" ${ov.seeded ? "disabled" : ""}>
            ${ICONS.spark}<span>${ov.seeded ? "Data Simulasi Telah Aktif" : "Muat Data Simulasi"}</span>
          </button>
          <button type="button" class="btn danger" id="btn-reset">
            ${ICONS.refresh}<span>Reset Seluruh Memori</span>
          </button>
        </div>
      </section>

      <section class="panel panel-dark">
        <div class="panel-head">
          <div>
            <div class="panel-kicker">PENGUJIAN SKALA 10.000</div>
            <h2>Benchmark Empiris 4 Struktur Data</h2>
          </div>
          <span class="mono muted" style="font-size:11px">n = 100 · 1.000 · 10.000</span>
        </div>
        <p class="hint">Menguji <code>DynamicArray</code>, <code>LinkedList</code>, <code>BinarySearchTree</code>, dan <code>HashTable</code> pada instans terisolasi tanpa mengubah data akademik aktif.</p>
        <button type="button" class="btn accent" id="btn-run-bench">
          ${ICONS.gauge}<span>${br ? "Jalankan Ulang Benchmark" : "Mulai Benchmark Sekarang"}</span>
        </button>
      </section>
    </div>

    ${
      br
        ? `
          <section class="panel">
            <div class="panel-head">
              <div>
                <div class="panel-kicker">LAPORAN EMPIRIS — TABEL 5.3</div>
                <h2>Perbandingan Waktu Eksekusi (Detik)</h2>
              </div>
              <div class="seg" id="bench-scale-seg">
                <button type="button" data-sc="log" class="${logScale ? "on" : ""}">Skala Logaritmik</button>
                <button type="button" data-sc="lin" class="${!logScale ? "on" : ""}">Skala Linear</button>
              </div>
            </div>

            <div class="specs">
              <div class="stat"><div class="stat-label">Sistem Operasi</div><div class="stat-value" style="font-size:16px">${esc(br.specs.os)}</div></div>
              <div class="stat"><div class="stat-label">Arsitektur CPU</div><div class="stat-value" style="font-size:16px">${esc(br.specs.cpu)}</div></div>
              <div class="stat"><div class="stat-label">Runtime</div><div class="stat-value" style="font-size:16px">Python ${esc(br.specs.python)}</div></div>
              <div class="stat"><div class="stat-label">Akselerasi Hash O(1)</div><div class="stat-value" style="font-size:16px;color:var(--ok)">${esc(searchSpeedup)}× lebih cepat</div></div>
            </div>

            <div class="legend">
              ${SERIES_NAMES.map((n, i) => `<span><i class="c${i}"></i><strong>${esc(n)}</strong></span>`).join("")}
            </div>

            <div class="charts">
              ${renderBenchChart("Insert Total (n Data)", br.scales, br.insert, logScale)}
              ${renderBenchChart("Search (100 Kunci Acak)", br.scales, br.search, logScale)}
              ${renderBenchChart("Delete (100 Kunci Acak)", br.scales, br.delete, logScale)}
            </div>

            <div class="table-wrap" style="margin-top:18px">
              <table>
                <thead>
                  <tr><th>Operasi</th><th>Struktur Data</th><th class="num">100 Data (dtk)</th><th class="num">1.000 Data (dtk)</th><th class="num">10.000 Data (dtk)</th></tr>
                </thead>
                <tbody>
                  ${renderBenchRows("Insert total (n data)", br.insert)}
                  ${renderBenchRows("Search (100 kunci acak)", br.search)}
                  ${renderBenchRows("Delete (100 kunci acak)", br.delete)}
                </tbody>
              </table>
            </div>
          </section>
        `
        : ""
    }
  `;

  document.getElementById("btn-seed")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    try {
      const r = await api("/api/seed", {});
      toast(r.message, r.ok);
      await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
      btn.disabled = false;
    }
  });

  document.getElementById("btn-reset")?.addEventListener("click", async () => {
    const ok = await confirmModal({
      title: "Reset Seluruh Data?",
      body: "Seluruh data simulasi maupun transaksi yang ada di memori akan dihapus kembali ke kondisi awal.",
      confirmText: "Reset",
      danger: true,
    });
    if (!ok) return;
    const r = await api("/api/reset", {});
    toast(r.message, r.ok);
    await renderCurrentRoute(false);
  });

  document.getElementById("btn-run-bench")?.addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.innerHTML = `<span class="spin"></span><span>Menguji hingga 10.000 data…</span>`;
    try {
      const res = await api("/api/benchmark", {});
      state.benchResult = res;
      toast(res.message, true);
      await renderCurrentRoute(false);
    } catch (err) {
      toast(err.message, false);
      btn.disabled = false;
      btn.innerHTML = `${ICONS.gauge}<span>Mulai Benchmark Sekarang</span>`;
    }
  });

  document.getElementById("bench-scale-seg")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-sc]");
    if (!btn) return;
    state.benchScaleMode = btn.dataset.sc;
    renderCurrentRoute(false);
  });
}

// =========================================================================
// GLOBAL SHELL BINDINGS & INITIALIZATION
// =========================================================================
function bindShellControls() {
  // Palette switcher
  document.getElementById("palette-swatches")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-set-palette]");
    if (btn) applyPalette(btn.dataset.setPalette);
  });

  // Mobile nav drawer
  const mobileBtn = document.getElementById("btn-mobile-nav");
  const spine = document.getElementById("spine");
  const backdrop = document.getElementById("spine-backdrop");
  mobileBtn?.addEventListener("click", () => {
    const isOpen = spine.classList.toggle("open");
    backdrop.classList.toggle("open", isOpen);
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
  });
  backdrop?.addEventListener("click", closeMobileNav);

  // Live Kernel Telemetry Log drawer
  const oplogBtn = document.getElementById("btn-oplog");
  const oplogDrawer = document.getElementById("oplog-drawer");
  const toggleOpLog = (force) => {
    const open = typeof force === "boolean" ? force : !oplogDrawer.classList.contains("open");
    oplogDrawer.classList.toggle("open", open);
    oplogDrawer.setAttribute("aria-hidden", String(!open));
    oplogBtn.setAttribute("aria-expanded", String(open));
  };
  oplogBtn?.addEventListener("click", () => toggleOpLog());
  document.getElementById("btn-oplog-close")?.addEventListener("click", () => toggleOpLog(false));
  document.getElementById("btn-oplog-clear")?.addEventListener("click", () => {
    state.opLogs = [];
    const badge = document.getElementById("oplog-count");
    if (badge) badge.textContent = "0";
    renderOpLogList();
  });

  // Command Spotlight (Ctrl+K)
  document.getElementById("btn-cmdk")?.addEventListener("click", openCommandSpotlight);
  document.querySelector("[data-cmdk-close]")?.addEventListener("click", closeCommandSpotlight);

  const cmdkInput = document.getElementById("cmdk-input");
  cmdkInput?.addEventListener("input", () => {
    state.cmdkIndex = 0;
    renderCmdkResults(cmdkInput.value);
  });

  document.getElementById("cmdk-results")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmdk-idx]");
    if (!btn) return;
    const item = state.cmdkItems[Number(btn.dataset.cmdkIdx)];
    closeCommandSpotlight();
    item?.run();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (state.cmdkOpen) closeCommandSpotlight();
      else openCommandSpotlight();
      return;
    }
    if (!state.cmdkOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeCommandSpotlight();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (state.cmdkItems.length) {
        state.cmdkIndex = (state.cmdkIndex + 1) % state.cmdkItems.length;
        renderCmdkResults(cmdkInput.value);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (state.cmdkItems.length) {
        state.cmdkIndex = (state.cmdkIndex - 1 + state.cmdkItems.length) % state.cmdkItems.length;
        renderCmdkResults(cmdkInput.value);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = state.cmdkItems[state.cmdkIndex];
      if (item) {
        closeCommandSpotlight();
        item.run();
      }
    }
  });
}

function init() {
  applyPalette(state.palette);
  buildNav();
  bindShellControls();
  renderOpLogList();

  window.addEventListener("hashchange", () => renderCurrentRoute(true));
  window.addEventListener("resize", updateNavIndicator);
  if (!location.hash) {
    history.replaceState(null, "", "#/beranda");
  }
  renderCurrentRoute(true);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
