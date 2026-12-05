/* =========================================================================
   Aplikasi Frontend SPA (Modern Academic Elegance) — Sistem Akademik Kelompok 4
   Seluruh pemrosesan struktur data dijalankan oleh Python (gui_server.py).
   ========================================================================= */
(() => {
  "use strict";

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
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
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>',
  };

  const NAV_ITEMS = [
    { id: "beranda", label: "Beranda", icon: "home" },
    { id: "mahasiswa", label: "Mahasiswa", icon: "users" },
    { id: "matkul", label: "Mata Kuliah", icon: "book" },
    { id: "dosen", label: "Dosen", icon: "award" },
    { id: "krs", label: "Pengelolaan KRS", icon: "clipboard" },
    { id: "riwayat", label: "Riwayat & Undo", icon: "history" },
    { id: "antrean", label: "Antrean Layanan", icon: "ticket" },
    { id: "prasyarat", label: "Graph Prasyarat", icon: "graph" },
    { id: "benchmark", label: "Simulasi & Benchmark", icon: "gauge" },
  ];

  const state = {
    route: "beranda",
    overview: null,
    // Mahasiswa
    mhsTreeDepth: 4,
    mhsTraversalMode: "inorder",
    mhsSearch: null,
    mhsFilter: "",
    mhsEdit: null,
    // Matkul
    mkFilterBucket: "all",
    mkSearch: null,
    mkEdit: null,
    // Dosen
    dosenSearch: null,
    dosenEdit: null,
    // KRS
    krsFilterNim: "",
    krsFilterStatus: "ALL",
    // Antrean
    lastServed: null,
    // Graph
    graphMode: "bfs",
    graphStart: "PIF101",
    graphOrder: null,
    graphAnimTimers: [],
    // Benchmark
    benchResult: null,
    benchScaleMode: "log",
  };

  const esc = (v) =>
    String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  async function api(path, body = undefined) {
    const opts = body !== undefined
      ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
      : { method: "GET" };
    const res = await fetch(path, opts);
    let data = {};
    try {
      data = await res.json();
    } catch (_) {
      throw new Error("Respons server tidak dapat dibaca.");
    }
    if (!res.ok && data.ok === false) {
      const err = new Error(data.message || `Kesalahan HTTP ${res.status}`);
      err.data = data;
      throw err;
    }
    return data;
  }

  function toast(message, ok = true) {
    const box = document.getElementById("toasts");
    const el = document.createElement("div");
    el.className = `toast glass ${ok ? "ok" : "err"}`;
    el.innerHTML = `
      <span class="toast-icon">${ok ? ICONS.check : ICONS.x}</span>
      <span>${esc(message)}</span>
    `;
    box.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => el.remove(), 380);
    }, 3800);
  }

  function confirmModal({ title, body, confirmText = "Ya, Lanjutkan", danger = false }) {
    return new Promise((resolve) => {
      const root = document.getElementById("modal-root");
      root.innerHTML = `
        <div class="modal-scrim" data-close="1"></div>
        <div class="modal glass" role="dialog" aria-modal="true" aria-labelledby="modal-title">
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
        }, 280);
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

  // -------------------------------------------------------------------------
  // Sidebar & Navigasi
  // -------------------------------------------------------------------------
  function buildNav() {
    const nav = document.getElementById("nav");
    const itemsHtml = NAV_ITEMS.map(
      (item) => `
        <a href="#/${item.id}" class="nav-item" data-route="${item.id}" id="nav-${item.id}">
          ${ICONS[item.icon]}
          <span>${esc(item.label)}</span>
        </a>
      `
    ).join("");
    nav.insertAdjacentHTML("beforeend", itemsHtml);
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
    ind.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
  }

  async function refreshOverview() {
    state.overview = await api("/api/overview");
    renderSidebarFoot();
    return state.overview;
  }

  function renderSidebarFoot() {
    const foot = document.getElementById("sidebar-foot");
    const ov = state.overview;
    if (!ov) return;
    foot.innerHTML = `
      <div class="status">
        <span class="dot ${ov.seeded ? "on" : ""}"></span>
        <span>${ov.seeded ? "Data simulasi aktif" : "Belum ada data simulasi"}</span>
      </div>
      ${
        !ov.seeded
          ? `<button type="button" class="btn primary sm block" id="btn-quick-seed">${ICONS.spark}<span>Muat Data Simulasi</span></button>`
          : `<div class="mono" style="font-size:11.5px">${ov.mahasiswa} Mhs · ${ov.matkul} MK · ${ov.krs} KRS</div>`
      }
    `;
    const btn = document.getElementById("btn-quick-seed");
    if (btn) {
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        try {
          const r = await api("/api/seed", {});
          toast(r.message, r.ok);
          await renderCurrentRoute(false);
        } catch (e) {
          toast(e.message, false);
          btn.disabled = false;
        }
      });
    }
  }

  // Label modul di atas judul halaman dan breadcrumb di topbar
  const MODULE_LABELS = {
    beranda: "Ringkasan",
    mahasiswa: "DynamicArray · Binary Search Tree",
    matkul: "Hash Table",
    dosen: "DynamicArray",
    krs: "Validasi & Transaksi",
    riwayat: "Linked List · Stack",
    antrean: "Queue",
    prasyarat: "Directed Graph",
    benchmark: "Pengujian",
  };

  function updateCrumb() {
    const crumb = document.getElementById("crumb");
    if (!crumb) return;
    const item = NAV_ITEMS.find((x) => x.id === state.route);
    crumb.innerHTML = `<span>Sistem Akademik</span><i>/</i><b>${esc(item ? item.label : "")}</b>`;
  }

  function decoratePage(main) {
    const h1 = main.querySelector(".page-head h1");
    if (!h1 || h1.previousElementSibling?.classList.contains("eyebrow")) return;
    const idx = NAV_ITEMS.findIndex((x) => x.id === state.route);
    const no = idx > 0 ? `<em>Modul ${String(idx).padStart(2, "0")}</em> · ` : "";
    h1.insertAdjacentHTML("beforebegin", `<div class="eyebrow">${no}${esc(MODULE_LABELS[state.route] || "")}</div>`);
  }

  function clearGraphTimers() {
    state.graphAnimTimers.forEach((t) => clearTimeout(t));
    state.graphAnimTimers = [];
  }

  function routeFromHash() {
    const raw = (location.hash || "#/beranda").replace(/^#\/?/, "").split("?")[0].trim();
    return NAV_ITEMS.some((x) => x.id === raw) ? raw : "beranda";
  }

  async function renderCurrentRoute(animate = true) {
    clearGraphTimers();
    state.route = routeFromHash();
    updateNavIndicator();

    const main = document.getElementById("view");
    main.dataset.page = state.route;
    updateCrumb();
    if (animate) {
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
        <section class="panel glass">
          <div class="empty">
            <div class="empty-icon">${ICONS.x}</div>
            <strong>Gagal memuat halaman</strong>
            <p>${esc(e.message)}</p>
            <button type="button" class="btn primary" id="btn-retry">Coba Lagi</button>
          </div>
        </section>
      `;
      document.getElementById("btn-retry")?.addEventListener("click", () => renderCurrentRoute(true));
    }
  }

  // =========================================================================
  // 0. BERANDA
  // =========================================================================
  async function renderBeranda(main) {
    const ov = state.overview;
    const cards = [
      {
        ds: "DynamicArray",
        val: ov.mahasiswa,
        unit: `/ ${ov.array_capacity} slot`,
        role: "Data Master Mahasiswa",
        detail: `Dosen: ${ov.dosen} · Transaksi KRS: ${ov.krs} (capacity doubling)`,
        href: "#/mahasiswa",
      },
      {
        ds: "BinarySearchTree",
        val: ov.mahasiswa,
        unit: "simpul",
        role: "Indeks Pencarian NIM",
        detail: `Tinggi pohon saat ini: ${ov.bst_height} level`,
        href: "#/mahasiswa",
      },
      {
        ds: "HashTable",
        val: ov.matkul,
        unit: `/ ${ov.hash_m} bucket`,
        role: "Indeks Cepat Kode MK",
        detail: `Separate Chaining · Load factor: ${ov.hash_lf.toFixed(3)}`,
        href: "#/matkul",
      },
      {
        ds: "Directed Graph",
        val: ov.graph_e,
        unit: "relasi",
        role: "Peta Prasyarat Mata Kuliah",
        detail: `${ov.graph_v} simpul MK · Traversal BFS & DFS + deteksi siklus`,
        href: "#/prasyarat",
      },
      {
        ds: "LinkedList",
        val: ov.riwayat,
        unit: "catatan",
        role: "Riwayat Perubahan KRS",
        detail: "Singly Linked List kronologis (head → tail)",
        href: "#/riwayat",
      },
      {
        ds: "Stack (LIFO)",
        val: ov.undo,
        unit: "aksi",
        role: "Pembatalan (Undo) KRS",
        detail: "Push snapshot aksi & Pop pemulihan status terakhir",
        href: "#/riwayat",
      },
      {
        ds: "Queue (FIFO)",
        val: ov.antrean,
        unit: "tiket",
        role: "Antrean Layanan Akademik",
        detail: "Enqueue pendaftaran & Dequeue loket terdepan",
        href: "#/antrean",
      },
    ];

    main.innerHTML = `
      <section class="hero">
        <div class="panel glass hero-main">
          <header class="page-head">
            <div>
              <h1>Sistem Manajemen Akademik</h1>
              <p class="lead">Kelola registrasi mahasiswa, mata kuliah, KRS, dan antrean layanan. Setiap operasi menampilkan struktur data buatan sendiri yang bekerja di belakangnya.</p>
              <div class="ds-row">
                <span class="ds-chip">DynamicArray</span>
                <span class="ds-chip">LinkedList</span>
                <span class="ds-chip">Stack LIFO</span>
                <span class="ds-chip">Queue FIFO</span>
                <span class="ds-chip">BinarySearchTree</span>
                <span class="ds-chip">HashTable</span>
                <span class="ds-chip">DirectedGraph</span>
              </div>
            </div>
          </header>
          ${
            ov.seeded
              ? `<div class="hero-actions">
                  <a class="btn primary" href="#/krs">${ICONS.clipboard}<span>Uji Validasi KRS</span></a>
                  <a class="btn" href="#/prasyarat">${ICONS.graph}<span>Jelajahi Graph</span></a>
                  <button type="button" class="btn danger" id="hero-reset">${ICONS.refresh}<span>Reset Data</span></button>
                </div>`
              : ""
          }
        </div>

        <aside class="panel glass hero-status">
          ${
            !ov.seeded
              ? `
              <div>
                <div class="hs-state"><span class="dot"></span>Belum ada data</div>
                <h2>Mulai dengan data simulasi</h2>
                <p>Memuat 100 mahasiswa acak, 18 mata kuliah (resize prima 11 → 23 → 47), 5 dosen, 11 relasi prasyarat, dan 3 KRS awal.</p>
              </div>
              <button type="button" class="btn primary" id="hero-seed">${ICONS.spark}<span>Muat Data Simulasi</span></button>`
              : `
              <div>
                <div class="hs-state"><span class="dot on"></span>Data simulasi aktif</div>
                <h2>Semua struktur data terisi</h2>
                <p>Pilih salah satu modul di bawah untuk menguji pencarian, validasi prasyarat, undo, dan traversal graph.</p>
              </div>
              <div class="hs-nums">
                <div><b>${esc(ov.mahasiswa)}</b><span>Mahasiswa</span></div>
                <div><b>${esc(ov.matkul)}</b><span>Mata kuliah</span></div>
                <div><b>${esc(ov.krs)}</b><span>Transaksi KRS</span></div>
              </div>`
          }
        </aside>
      </section>

      <section class="ds-grid">
        ${cards
          .map(
            (c, i) => `
          <a href="${c.href}" class="ds-card glass${i === 0 ? " feature" : ""}">
            <span class="ds-name">${esc(c.ds)}</span>
            <div class="ds-value"><span>${esc(c.val)}</span><small>${esc(c.unit)}</small></div>
            <div class="ds-role">${esc(c.role)}</div>
            <div class="ds-detail">${esc(c.detail)}</div>
          </a>
        `
          )
          .join("")}
      </section>

      <section class="panel glass team">
        <div class="panel-head">
          <h2>Tim Pengembang — Kelompok 4</h2>
          <span class="hint">PIF251315 Struktur Data · Teknik Informatika UIN Suska Riau</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>No</th><th>Nama Mahasiswa</th><th>NIM</th><th>Fokus Implementasi</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Abdul Malik Hakim</strong></td><td class="mono">12550112081</td><td class="wrap">Ketua — Arsitektur Sistem, Struktur Linear (DynamicArray, LinkedList, Stack, Queue), Integrasi</td></tr>
              <tr><td>2</td><td><strong>M. Aldho Saputra</strong></td><td class="mono">12550112178</td><td class="wrap">Binary Search Tree, Hash Table (Separate Chaining &amp; Prime Resizing), Pengujian Benchmark</td></tr>
              <tr><td>3</td><td><strong>Rustyawan</strong></td><td class="mono">12550112224</td><td class="wrap">Directed Graph (Adjacency List, BFS, DFS, Variasi Graph), Pengujian QA &amp; Dokumentasi</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    `;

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
        title: "Reset Seluruh Data?",
        body: "Semua data mahasiswa, mata kuliah, dosen, KRS, riwayat, stack undo, dan antrean di memori akan dikosongkan kembali.",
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
  // 1. MAHASISWA (DynamicArray + BinarySearchTree)
  // =========================================================================
  function renderBstSvg(root, highlightPath = [], foundHit = false) {
    if (!root) {
      return `<div class="empty"><div class="empty-icon">${ICONS.users}</div><p>BST masih kosong. Tambahkan mahasiswa atau muat data simulasi terlebih dahulu.</p></div>`;
    }

    const pathSet = new Set(highlightPath);
    const lastKey = highlightPath.length ? highlightPath[highlightPath.length - 1] : null;

    // Hitung lebar daun setiap subpohon agar simpul tidak pernah bertumpuk
    function measure(n) {
      if (!n) return 0;
      const lw = measure(n.left);
      const rw = measure(n.right);
      n._units = Math.max(1, lw + rw);
      return n._units;
    }
    measure(root);

    const unitPx = 88;
    const rowPx = 76;
    const padX = 48;
    const padY = 38;
    let maxDepthSeen = 0;
    const nodes = [];
    const edges = [];

    function assign(n, depth, leftUnit, side) {
      if (!n) return;
      maxDepthSeen = Math.max(maxDepthSeen, depth);
      const lw = n.left ? n.left._units : 0;
      const rw = n.right ? n.right._units : 0;
      let cxUnit;
      if (n.left && n.right) {
        cxUnit = leftUnit + lw;
      } else if (n.left) {
        cxUnit = leftUnit + n._units - 0.35;
      } else if (n.right) {
        cxUnit = leftUnit + 0.35;
      } else {
        cxUnit = leftUnit + n._units / 2;
      }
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
          side: "R",
        });
      }
    }
    assign(root, 0, 0, "");

    const width = Math.max(520, Math.ceil(root._units * unitPx + padX * 2));
    const height = (maxDepthSeen + 1) * rowPx + padY + 26;

    const edgesSvg = edges
      .map((e) => {
        const mx = (e.x1 + e.x2) / 2 + (e.side === "L" ? -8 : 8);
        const my = (e.y1 + e.y2) / 2 - 4;
        return `
          <line class="edge ${e.on ? "on" : ""}" x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}"/>
          <text class="side" x="${mx}" y="${my}">${e.side}</text>
        `;
      })
      .join("");

    const nodesSvg = nodes
      .map((n) => {
        const isRoot = n.depth === 0;
        const inPath = pathSet.has(n.key);
        const isHit = foundHit && n.key === lastKey;
        const shortKey = n.key.length > 6 ? "…" + n.key.slice(-4) : n.key;
        const cls = ["node", isRoot ? "root" : "", inPath ? "on" : "", isHit ? "hit" : ""]
          .filter(Boolean)
          .join(" ");
        return `
          <g class="${cls}" data-nim="${esc(n.key)}" transform="translate(${n.x},${n.y})">
            <title>${esc(n.key)} — ${esc(n.nama)}</title>
            ${n.more ? `<line class="more" x1="0" y1="22" x2="0" y2="38"/>` : ""}
            <circle r="22"/>
            <text>${esc(shortKey)}</text>
          </g>
        `;
      })
      .join("");

    return `
      <div class="viz-scroll">
        <svg class="bst" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
          ${edgesSvg}
          ${nodesSvg}
        </svg>
      </div>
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

    main.innerHTML = `
      <header class="page-head">
        <div>
          <h1>Data Mahasiswa</h1>
          <p class="lead">Penyimpanan blok kontigu pada <strong>DynamicArray</strong> dipadukan dengan indeks pencarian terurut berbasis <strong>BinarySearchTree</strong> menggunakan kunci NIM.</p>
          <div class="ds-row">
            <span class="ds-chip">DynamicArray: ${items.length} / ${listData.capacity} kapasitas</span>
            <span class="ds-chip">BST: tinggi ${treeData.height} level</span>
          </div>
        </div>
      </header>

      <div class="grid-side">
        <div class="col">
          <section class="panel glass">
            <div class="panel-head">
              <h2>${ed ? "Ubah Data Mahasiswa" : "Tambah Mahasiswa"}</h2>
              ${ed ? `<span class="badge s-terdaftar">Mode Ubah</span>` : ""}
            </div>
            <form class="form" id="form-mhs">
              <label class="field">
                <span>NIM</span>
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
                <button type="submit" class="btn primary" id="mhs-submit">${ed ? ICONS.check : ICONS.plus}<span>${ed ? "Simpan Perubahan" : "Tambah ke Array & BST"}</span></button>
              </div>
            </form>
          </section>

          <section class="panel glass">
            <div class="panel-head">
              <h2>Pencarian Cepat BST</h2>
              <span class="hint">O(log n) rata-rata</span>
            </div>
            <p class="hint">Masukkan NIM atau klik simpul pada diagram BST untuk menyorot jalur perbandingan dari root.</p>
            <form class="inline-form" id="form-mhs-cari">
              <input class="input mono" id="mhs-cari-nim" placeholder="NIM (mis. 12550110001)" value="${esc(sr?.query || "")}" required>
              <button type="submit" class="btn primary" id="btn-mhs-cari">${ICONS.search}<span>Cari</span></button>
            </form>
            ${
              sr
                ? sr.found
                  ? `
                    <div class="found">
                      <div class="found-title">${esc(sr.item.nama)} <span class="mono muted">(${esc(sr.item.nim)})</span></div>
                      <div class="found-meta">Prodi ${esc(sr.item.prodi)} · Semester ${esc(sr.item.semester)} · Ditemukan dalam <strong>${sr.path.length}</strong> langkah perbandingan</div>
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
                    <div class="found">
                      <div class="found-title" style="color:var(--danger)">Tidak Ditemukan</div>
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

        <div class="col">
          <section class="panel glass">
            <div class="panel-head">
              <div>
                <h2>Visualisasi Struktur Binary Search Tree</h2>
                <span class="hint">Klik simpul mana saja untuk menginspeksi mahasiswa &amp; jalur pencariannya</span>
              </div>
              <div class="seg" id="bst-depth-seg" role="group" aria-label="Kedalaman BST">
                ${[3, 4, 5, 6]
                  .map(
                    (d) => `<button type="button" data-depth="${d}" class="${state.mhsTreeDepth === d ? "on" : ""}">${d} Level</button>`
                  )
                  .join("")}
              </div>
            </div>
            <div id="bst-canvas">
              ${renderBstSvg(treeData.root, sr?.path || [], Boolean(sr?.found))}
            </div>
          </section>

          <section class="panel glass">
            <div class="panel-head">
              <div>
                <h2>Penelusuran (Traversal) BST</h2>
                <span class="hint">${travList.length} simpul · Inorder menghasilkan urutan NIM menaik secara otomatis</span>
              </div>
              <div class="seg" id="bst-trav-seg">
                ${[
                  ["inorder", "Inorder"],
                  ["preorder", "Preorder"],
                  ["postorder", "Postorder"],
                ]
                  .map(
                    ([k, lbl]) => `<button type="button" data-mode="${k}" class="${state.mhsTraversalMode === k ? "on" : ""}">${lbl}</button>`
                  )
                  .join("")}
              </div>
            </div>
            ${
              travList.length
                ? `<div class="chips" id="trav-chips">
                    ${travList
                      .map(
                        (m, i) => `<span class="chip" title="${esc(m.nama)}"><b>${i + 1}</b><span class="mono">${esc(m.nim)}</span></span>`
                      )
                      .join("")}
                  </div>`
                : `<div class="hint">Belum ada simpul untuk ditelusuri.</div>`
            }
          </section>

          <section class="panel glass">
            <div class="panel-head">
              <h2>Daftar Mahasiswa pada DynamicArray (${filtered.length} dari ${items.length})</h2>
              <input class="input" id="mhs-filter" style="max-width:250px;height:36px" placeholder="Saring NIM / nama / prodi…" value="${esc(state.mhsFilter)}">
            </div>
            ${
              filtered.length
                ? `
                  <div class="table-wrap">
                    <table>
                      <thead>
                        <tr><th>#</th><th>NIM</th><th>Nama Mahasiswa</th><th>Program Studi</th><th class="num">Smt</th><th class="num">Aksi</th></tr>
                      </thead>
                      <tbody>
                        ${filtered
                          .map(
                            (m, idx) => `
                          <tr class="${sr?.found && sr.item.nim === m.nim ? "hl" : ""}">
                            <td class="muted mono">${idx + 1}</td>
                            <td class="mono"><strong>${esc(m.nim)}</strong></td>
                            <td>${esc(m.nama)}</td>
                            <td>${esc(m.prodi)}</td>
                            <td class="num mono">${m.semester}</td>
                            <td class="num">
                              <div class="row-actions">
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
                : `<div class="empty"><div class="empty-icon">${ICONS.users}</div><p>${items.length ? "Tidak ada mahasiswa yang cocok dengan kata kunci saring." : "Belum ada data mahasiswa."}</p></div>`
            }
          </section>
        </div>
      </div>
    `;

    // Event handlers Mahasiswa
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

    const runBstSearch = async (nim) => {
      const clean = nim.trim();
      if (!clean) return;
      try {
        const res = await api(`/api/mahasiswa/cari?nim=${encodeURIComponent(clean)}`);
        state.mhsSearch = { ...res, query: clean };
        await renderCurrentRoute(false);
      } catch (err) {
        toast(err.message, false);
      }
    };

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
  // 2. MATA KULIAH (DynamicArray + HashTable)
  // =========================================================================
  async function renderMatkul(main) {
    const [mkData, hashData] = await Promise.all([api("/api/matkul"), api("/api/matkul/hash")]);
    const items = mkData.items;
    const ed = state.mkEdit;
    const sr = state.mkSearch;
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
          <p class="lead">Pencarian instan rata-rata <code>O(1)</code> menggunakan <strong>HashTable</strong> murni berbasis <em>Polynomial Rolling Hash</em>, penanganan benturan <em>Separate Chaining</em>, dan <em>Prime Resizing</em> otomatis.</p>
          <div class="ds-row">
            <span class="ds-chip">n = ${hashData.n} MK</span>
            <span class="ds-chip">m = ${hashData.m} bucket prima</span>
            <span class="ds-chip">Load Factor = ${hashData.load_factor.toFixed(3)}</span>
          </div>
        </div>
      </header>

      <div class="grid-side">
        <div class="col">
          <section class="panel glass">
            <div class="panel-head">
              <h2>${ed ? "Ubah Mata Kuliah" : "Tambah Mata Kuliah"}</h2>
              ${ed ? `<span class="badge s-terdaftar">Mode Ubah</span>` : ""}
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
                <input class="input" id="mk-nama" placeholder="Contoh: Pemrograman Mobile" value="${esc(ed?.nama || "")}" required>
              </label>
              <div class="form-actions">
                ${ed ? `<button type="button" class="btn" id="mk-cancel-edit">Batal</button>` : ""}
                <button type="submit" class="btn primary">${ed ? ICONS.check : ICONS.plus}<span>${ed ? "Simpan Perubahan" : "Tambah MK"}</span></button>
              </div>
            </form>
          </section>

          <section class="panel glass">
            <div class="panel-head">
              <h2>Pencarian Hash Table</h2>
              <span class="hint">O(1) rata-rata</span>
            </div>
            <p class="hint">Hitung indeks bucket dari Kode MK dan sorot posisinya pada peta bucket.</p>
            <form class="inline-form" id="form-mk-cari">
              <input class="input mono" id="mk-cari-kode" placeholder="Kode MK (mis. PIF201)" value="${esc(sr?.query || "")}" required>
              <button type="submit" class="btn primary">${ICONS.search}<span>Cari</span></button>
            </form>
            ${
              sr
                ? sr.found
                  ? `
                    <div class="found">
                      <div class="found-title">${esc(sr.item.nama)} <span class="mono muted">(${esc(sr.item.kode_mk)})</span></div>
                      <div class="found-meta">${sr.item.sks} SKS · Memetakan ke <strong>Bucket #${String(sr.bucket).padStart(2, "0")}</strong> (simpul ke-${sr.position} pada rantai)</div>
                    </div>
                  `
                  : `
                    <div class="found">
                      <div class="found-title" style="color:var(--danger)">Tidak Ditemukan</div>
                      <div class="found-meta">${esc(sr.message)}</div>
                    </div>
                  `
                : ""
            }
          </section>
        </div>

        <div class="col">
          <section class="panel glass">
            <div class="panel-head">
              <div>
                <h2>Peta Bucket &amp; Separate Chaining</h2>
                <span class="hint">${collisionCount} bucket mengalami collision · Klik kode MK pada bucket untuk menginspeksi</span>
              </div>
              <div class="seg" id="mk-bucket-seg">
                <button type="button" data-f="all" class="${state.mkFilterBucket === "all" ? "on" : ""}">Semua (${hashData.m})</button>
                <button type="button" data-f="filled" class="${state.mkFilterBucket === "filled" ? "on" : ""}">Terisi</button>
                <button type="button" data-f="collision" class="${state.mkFilterBucket === "collision" ? "on" : ""}">Collision (${collisionCount})</button>
              </div>
            </div>

            <div class="stats">
              <div class="stat">
                <div class="stat-label">Elemen Tersimpan (n)</div>
                <div class="stat-value">${hashData.n}</div>
              </div>
              <div class="stat">
                <div class="stat-label">Kapasitas Prima (m)</div>
                <div class="stat-value">${hashData.m}</div>
              </div>
              <div class="stat">
                <div class="stat-label">Load Factor (batas ${hashData.max_load_factor})</div>
                <div class="stat-value">${hashData.load_factor.toFixed(3)}</div>
                <div class="meter" title="Load factor saat ini vs ambang resize 0.75">
                  <i style="width:${lfPct}%"></i>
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
              <span><i style="background:hsl(0 0% 100% / 0.7);border:1px solid var(--line)"></i>Bucket terisi (1 item)</span>
              <span><i style="background:var(--warn-soft)"></i>Collision (rantai ≥ 2)</span>
              <span><i style="background:var(--accent)"></i>Target pencarian</span>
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
                                ? `<span class="muted" style="font-size:11px">kosong</span>`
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

          <section class="panel glass">
            <div class="panel-head">
              <h2>Daftar Mata Kuliah (${items.length})</h2>
              <span class="hint">Tersimpan di DynamicArray, HashTable, &amp; simpul PrerequisiteGraph</span>
            </div>
            ${
              items.length
                ? `
                  <div class="table-wrap">
                    <table>
                      <thead>
                        <tr><th>#</th><th>Kode MK</th><th>Nama Mata Kuliah</th><th class="num">SKS</th><th class="num">Aksi</th></tr>
                      </thead>
                      <tbody>
                        ${items
                          .map(
                            (m, idx) => `
                          <tr class="${sr?.found && sr.item.kode_mk === m.kode_mk ? "hl" : ""}">
                            <td class="muted mono">${idx + 1}</td>
                            <td class="mono"><strong>${esc(m.kode_mk)}</strong></td>
                            <td class="wrap">${esc(m.nama)}</td>
                            <td class="num mono">${m.sks}</td>
                            <td class="num">
                              <div class="row-actions">
                                <button type="button" class="icon-btn" title="Ubah" data-edit-mk="${esc(m.kode_mk)}">${ICONS.edit}</button>
                                <button type="button" class="icon-btn danger" title="Hapus" data-del-mk="${esc(m.kode_mk)}">${ICONS.trash}</button>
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
                : `<div class="empty"><div class="empty-icon">${ICONS.book}</div><p>Belum ada data mata kuliah.</p></div>`
            }
          </section>
        </div>
      </div>
    `;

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

    const runMkSearch = async (kode) => {
      const clean = kode.trim().toUpperCase();
      if (!clean) return;
      try {
        const res = await api(`/api/matkul/cari?kode=${encodeURIComponent(clean)}`);
        state.mkSearch = { ...res, query: clean };
        await renderCurrentRoute(false);
      } catch (err) {
        toast(err.message, false);
      }
    };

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
          body: "Mata kuliah akan dihapus dari DynamicArray, HashTable, dan PrerequisiteGraph apabila tidak sedang dipakai di KRS maupun menjadi prasyarat MK lain.",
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
  // 3. DOSEN (DynamicArray)
  // =========================================================================
  async function renderDosen(main) {
    const data = await api("/api/dosen");
    const items = data.items;
    const ed = state.dosenEdit;
    const sr = state.dosenSearch;

    main.innerHTML = `
      <header class="page-head">
        <div>
          <h1>Data Dosen</h1>
          <p class="lead">Pengelolaan data dosen pengampu pada struktur <strong>DynamicArray</strong> lengkap dengan operasi tambah, ubah, hapus geser indeks, dan <em>Linear Search</em> <code>O(n)</code>.</p>
          <div class="ds-row">
            <span class="ds-chip">DynamicArray: ${items.length} dosen</span>
          </div>
        </div>
      </header>

      <div class="grid-side">
        <div class="col">
          <section class="panel glass">
            <div class="panel-head">
              <h2>${ed ? "Ubah Data Dosen" : "Tambah Dosen"}</h2>
              ${ed ? `<span class="badge s-terdaftar">Mode Ubah</span>` : ""}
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
                <button type="submit" class="btn primary">${ed ? ICONS.check : ICONS.plus}<span>${ed ? "Simpan Perubahan" : "Tambah Dosen"}</span></button>
              </div>
            </form>
          </section>

          <section class="panel glass">
            <div class="panel-head">
              <h2>Linear Search pada DynamicArray</h2>
              <span class="hint">O(n) sekuensial</span>
            </div>
            <form class="inline-form" id="form-dsn-cari">
              <input class="input mono" id="dsn-cari-id" placeholder="ID Dosen (mis. DSN001)" value="${esc(sr?.query || "")}" required>
              <button type="submit" class="btn primary">${ICONS.search}<span>Cari</span></button>
            </form>
            ${
              sr
                ? sr.found
                  ? `
                    <div class="found">
                      <div class="found-title">${esc(sr.item.nama)} <span class="mono muted">(${esc(sr.item.id_dosen)})</span></div>
                      <div class="found-meta">Bidang: ${esc(sr.item.bidang_keahlian)} · Ditemukan pada <strong>indeks ke-${sr.index}</strong> (${sr.index + 1} perbandingan)</div>
                    </div>
                  `
                  : `
                    <div class="found">
                      <div class="found-title" style="color:var(--danger)">Tidak Ditemukan</div>
                      <div class="found-meta">${esc(sr.message)}</div>
                    </div>
                  `
                : ""
            }
          </section>
        </div>

        <section class="panel glass">
          <div class="panel-head">
            <h2>Daftar Dosen pada DynamicArray (${items.length})</h2>
            <span class="hint">Indeks kontigu mulai dari [0]</span>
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

    document.getElementById("form-dsn-cari").addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = document.getElementById("dsn-cari-id").value.trim().toUpperCase();
      if (!q) return;
      const res = await api(`/api/dosen/cari?id=${encodeURIComponent(q)}`);
      state.dosenSearch = { ...res, query: q };
      await renderCurrentRoute(false);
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
          body: "Elemen akan dihapus dari DynamicArray dan elemen setelahnya digeser ke kiri.",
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
  // 4. PENGELOLAAN KRS (Integrasi 6 Struktur Data)
  // =========================================================================
  async function renderKrs(main) {
    const [krsData, mhsData, mkData, graphData] = await Promise.all([
      api("/api/krs"),
      api("/api/mahasiswa"),
      api("/api/matkul"),
      api("/api/graph"),
    ]);

    const prereqMap = new Map(graphData.vertices.map((v) => [v.kode, v.prasyarat]));
    const qNim = state.krsFilterNim.trim().toLowerCase();
    const filtered = krsData.items.filter((k) => {
      if (state.krsFilterStatus !== "ALL" && k.status !== state.krsFilterStatus) return false;
      if (qNim && !k.nim.toLowerCase().includes(qNim) && !k.nama_mhs.toLowerCase().includes(qNim)) return false;
      return true;
    });

    main.innerHTML = `
      <header class="page-head">
        <div>
          <h1>Pengelolaan KRS Mahasiswa</h1>
          <p class="lead">Setiap pengambilan mata kuliah divalidasi melintasi enam struktur data sekaligus sebelum disimpan dan dicatat ke riwayat serta stack undo.</p>
          <div class="ds-row">
            <span class="ds-chip">1. BST (NIM)</span>
            <span class="ds-chip">2. HashTable (MK)</span>
            <span class="ds-chip">3. DynamicArray (Duplikasi)</span>
            <span class="ds-chip">4. DirectedGraph (Prasyarat)</span>
            <span class="ds-chip">5. LinkedList (Log)</span>
            <span class="ds-chip">6. Stack (Undo)</span>
          </div>
        </div>
      </header>

      <div class="grid-side">
        <div class="col">
          <section class="panel glass">
            <div class="panel-head">
              <h2>Transaksi KRS</h2>
            </div>
            <form class="form" id="form-krs">
              <label class="field">
                <span>NIM Mahasiswa</span>
                <input class="input mono" id="krs-nim" list="dl-nim" placeholder="Contoh: 12550110001" required>
                <datalist id="dl-nim">
                  ${mhsData.items.map((m) => `<option value="${esc(m.nim)}">${esc(m.nama)} (Smt ${m.semester})</option>`).join("")}
                </datalist>
              </label>
              <label class="field">
                <span>Kode Mata Kuliah</span>
                <input class="input mono" id="krs-mk" list="dl-mk" placeholder="Contoh: PIF301" required>
                <datalist id="dl-mk">
                  ${mkData.items.map((m) => `<option value="${esc(m.kode_mk)}">${esc(m.nama)} (${m.sks} SKS)</option>`).join("")}
                </datalist>
                <small class="hint" id="krs-prereq-hint">Pilih Kode MK untuk melihat prasyarat langsungnya pada DirectedGraph.</small>
              </label>

              <div class="btn-grid">
                <button type="submit" class="btn primary" data-act="tambah">${ICONS.plus}<span>Ambil KRS (TERDAFTAR)</span></button>
                <button type="button" class="btn success" id="btn-krs-lulus">${ICONS.check}<span>Tandai LULUS</span></button>
                <button type="button" class="btn danger" id="btn-krs-batal">${ICONS.x}<span>Batalkan KRS</span></button>
              </div>
            </form>

            <ol class="pipeline">
              <li><span><b>BinarySearchTree</b> memverifikasi NIM mahasiswa terdaftar.</span></li>
              <li><span><b>HashTable</b> memastikan Kode MK valid dalam waktu rata-rata O(1).</span></li>
              <li><span><b>DynamicArray</b> memeriksa duplikasi pengambilan MK yang sama.</span></li>
              <li><span><b>DirectedGraph</b> memastikan seluruh MK prasyarat langsung sudah <b>LULUS</b>.</span></li>
              <li><span><b>LinkedList</b> mencatat log transaksi kronologis di <code>tail</code>.</span></li>
              <li><span><b>Stack (LIFO)</b> menyimpan snapshot aksi agar dapat di-<em>undo</em>.</span></li>
            </ol>
          </section>
        </div>

        <section class="panel glass">
          <div class="panel-head">
            <h2>Daftar KRS Tersimpan (${filtered.length} dari ${krsData.items.length})</h2>
            <div class="seg" id="krs-status-seg">
              ${[
                ["ALL", "Semua"],
                ["TERDAFTAR", "Terdaftar"],
                ["LULUS", "Lulus"],
                ["DIBATALKAN", "Dibatalkan"],
              ]
                .map(
                  ([k, lbl]) => `<button type="button" data-st="${k}" class="${state.krsFilterStatus === k ? "on" : ""}">${lbl}</button>`
                )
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
                      <tr><th>ID KRS</th><th>Mahasiswa</th><th>Mata Kuliah</th><th>Status</th><th class="num">Aksi Cepat</th></tr>
                    </thead>
                    <tbody>
                      ${filtered
                        .map((k) => {
                          const stCls =
                            k.status === "LULUS"
                              ? "s-lulus"
                              : k.status === "DIBATALKAN"
                              ? "s-dibatalkan"
                              : "s-terdaftar";
                          return `
                            <tr>
                              <td class="mono"><strong>${esc(k.id_krs)}</strong></td>
                              <td><div class="mono">${esc(k.nim)}</div><div class="muted" style="font-size:12px">${esc(k.nama_mhs)} · Smt ${k.semester}</div></td>
                              <td class="wrap"><div class="mono"><strong>${esc(k.kode_mk)}</strong></div><div class="muted" style="font-size:12px">${esc(k.nama_mk)}</div></td>
                              <td><span class="badge ${stCls}">${esc(k.status)}</span></td>
                              <td class="num">
                                <div class="row-actions">
                                  ${
                                    k.status === "TERDAFTAR"
                                      ? `
                                        <button type="button" class="btn sm" data-quick-lulus="${esc(k.nim)}|${esc(k.kode_mk)}" title="Tandai Lulus">Luluskan</button>
                                        <button type="button" class="btn sm danger" data-quick-batal="${esc(k.nim)}|${esc(k.kode_mk)}" title="Batalkan KRS">Batal</button>
                                      `
                                      : `<span class="muted" style="font-size:12px">—</span>`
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
              : `<div class="empty"><div class="empty-icon">${ICONS.clipboard}</div><p>${krsData.items.length ? "Tidak ada data KRS untuk filter ini." : "Belum ada transaksi KRS."}</p></div>`
          }
        </section>
      </div>
    `;

    const mkInput = document.getElementById("krs-mk");
    const hintEl = document.getElementById("krs-prereq-hint");
    const updatePrereqHint = () => {
      const kode = mkInput.value.trim().toUpperCase();
      if (!kode || !prereqMap.has(kode)) {
        hintEl.textContent = "Pilih Kode MK untuk melihat prasyarat langsungnya pada DirectedGraph.";
        return;
      }
      const p = prereqMap.get(kode);
      hintEl.textContent = p.length
        ? `Prasyarat wajib LULUS untuk ${kode}: ${p.join(", ")}`
        : `${kode} tidak memiliki prasyarat mata kuliah (dapat langsung diambil).`;
    };
    mkInput.addEventListener("input", updatePrereqHint);

    const submitKrs = async (endpoint) => {
      const nim = document.getElementById("krs-nim").value.trim();
      const kode_mk = document.getElementById("krs-mk").value.trim().toUpperCase();
      if (!nim || !kode_mk) {
        toast("Isi NIM dan Kode MK terlebih dahulu.", false);
        return;
      }
      try {
        const r = await api(endpoint, { nim, kode_mk });
        toast(r.message, r.ok);
        if (r.ok) await renderCurrentRoute(false);
      } catch (err) {
        toast(err.message, false);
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
  // 5. RIWAYAT KRS (LinkedList) & UNDO (Stack LIFO)
  // =========================================================================
  async function renderRiwayat(main) {
    const data = await api("/api/riwayat");
    const { riwayat, stack } = data;

    main.innerHTML = `
      <header class="page-head">
        <div>
          <h1>Riwayat Perubahan &amp; Undo KRS</h1>
          <p class="lead">Log audit kronologis disimpan pada <strong>Singly LinkedList</strong> (<code>head → tail</code>), sedangkan simulasi pembatalan aksi terakhir dikelola oleh <strong>Stack LIFO</strong>.</p>
          <div class="ds-row">
            <span class="ds-chip">LinkedList: ${riwayat.length} node</span>
            <span class="ds-chip">Stack LIFO: ${stack.length} frame</span>
          </div>
        </div>
      </header>

      <div class="grid-side">
        <section class="panel glass">
          <div class="panel-head">
            <h2>Stack Undo (LIFO)</h2>
            <span class="hint">Top → Bottom</span>
          </div>
          <p class="hint">Aksi tambah atau batal KRS paling akhir berada di puncak (<code>top</code>) dan akan dipulihkan lebih dulu saat tombol Undo ditekan.</p>
          <button type="button" class="btn primary block" id="btn-undo" ${stack.length === 0 ? "disabled" : ""}>
            ${ICONS.undo}<span>Undo Aksi KRS Terakhir (Pop)</span>
          </button>

          ${
            stack.length
              ? `
                <div class="stk">
                  ${stack
                    .map(
                      (a, idx) => `
                    <div class="stk-item">
                      ${idx === 0 ? '<span class="tag r">TOP</span>' : ""}
                      <div class="stk-row">
                        <span class="badge ${a.tipe === "BATAL" ? "a-batal" : "a-tambah"}">${esc(a.tipe)}</span>
                        <span class="mono"><strong>${esc(a.id_krs)}</strong></span>
                      </div>
                      <div class="stk-sub">NIM <span class="mono">${esc(a.nim)}</span> · MK <span class="mono">${esc(a.kode_mk)}</span></div>
                      <div class="stk-sub muted">Transisi: ${esc(a.sebelum || "(baru)")} → ${esc(a.sesudah)}</div>
                    </div>
                  `
                    )
                    .join("")}
                  <div class="stk-base">BOTTOM (dasar stack)</div>
                </div>
              `
              : `<div class="empty" style="padding:28px 12px"><div class="empty-icon">${ICONS.undo}</div><p>Stack undo kosong. Lakukan tambah atau batal KRS di menu Pengelolaan KRS untuk menguji LIFO.</p></div>`
          }
        </section>

        <div class="col">
          <section class="panel glass">
            <div class="panel-head">
              <h2>Rantai Node Singly LinkedList</h2>
              <span class="hint">Penambahan O(1) melalui pointer tail</span>
            </div>
            ${
              riwayat.length
                ? `
                  <div class="ll">
                    ${riwayat
                      .map((r, idx) => {
                        const cls =
                          r.aksi === "BATAL" ? "a-batal" : r.aksi === "UNDO" ? "a-undo" : "a-tambah";
                        const isHead = idx === 0;
                        const isTail = idx === riwayat.length - 1;
                        return `
                          <div class="ll-node">
                            ${isHead ? '<span class="tag">HEAD</span>' : ""}
                            ${isTail ? '<span class="tag r">TAIL</span>' : ""}
                            <div class="ll-top">
                              <span class="badge ${cls}">${esc(r.aksi)}</span>
                              <span class="mono muted" style="font-size:11.5px">${esc(r.id_krs)}</span>
                            </div>
                            <div class="ll-body mono">${esc(r.kode_mk)} · ${esc(r.nim)}</div>
                            <div class="ll-meta">${esc(r.keterangan)}</div>
                            <div class="ll-time">${esc(r.timestamp)}</div>
                          </div>
                          <span class="ll-arrow" aria-hidden="true">${ICONS.arrow}</span>
                        `;
                      })
                      .join("")}
                    <span class="ll-null">NULL</span>
                  </div>
                `
                : `<div class="empty"><div class="empty-icon">${ICONS.history}</div><p>LinkedList riwayat masih kosong.</p></div>`
            }
          </section>

          ${
            riwayat.length
              ? `
                <section class="panel glass">
                  <div class="panel-head">
                    <h2>Tabel Kronologis Riwayat (${riwayat.length})</h2>
                  </div>
                  <div class="table-wrap">
                    <table>
                      <thead>
                        <tr><th>#</th><th>Waktu</th><th>Aksi</th><th>ID KRS</th><th>NIM</th><th>Kode MK</th><th>Keterangan</th></tr>
                      </thead>
                      <tbody>
                        ${riwayat
                          .map((r, i) => {
                            const cls =
                              r.aksi === "BATAL" ? "a-batal" : r.aksi === "UNDO" ? "a-undo" : "a-tambah";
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
  // 6. ANTREAN REGISTRASI (Queue FIFO)
  // =========================================================================
  async function renderAntrean(main) {
    const [qData, mhsData] = await Promise.all([api("/api/antrean"), api("/api/mahasiswa")]);
    const items = qData.items;
    const served = state.lastServed;

    main.innerHTML = `
      <header class="page-head">
        <div>
          <h1>Antrean Layanan Registrasi</h1>
          <p class="lead">Simulasi loket pelayanan akademik menggunakan <strong>Queue (FIFO — First-In, First-Out)</strong> dengan pointer <code>front</code> dan <code>rear</code> berbiaya <code>O(1)</code>.</p>
          <div class="ds-row">
            <span class="ds-chip">Queue FIFO: ${items.length} mahasiswa menunggu</span>
          </div>
        </div>
      </header>

      <div class="grid-side">
        <div class="col">
          <section class="panel glass">
            <div class="panel-head">
              <h2>Daftar Antrean Baru (Enqueue)</h2>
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

          <section class="panel glass">
            <div class="panel-head">
              <h2>Loket Pelayanan (Dequeue)</h2>
              <span class="hint">FIFO</span>
            </div>
            <button type="button" class="btn success block" id="btn-layani" ${items.length === 0 ? "disabled" : ""}>
              ${ICONS.check}<span>Layani Antrean Terdepan (Front)</span>
            </button>
            ${
              served
                ? `
                  <div class="served">
                    <div class="q-no">#${String(served.no_antrean).padStart(3, "0")}</div>
                    <div>
                      <div class="q-name">${esc(served.nama)} <span class="mono muted">(${esc(served.nim)})</span></div>
                      <div class="q-meta">Sedang dilayani · ${esc(served.keperluan)} (${esc(served.waktu_daftar)})</div>
                    </div>
                  </div>
                `
                : ""
            }
          </section>
        </div>

        <div class="col">
          <section class="panel glass">
            <div class="panel-head">
              <h2>Visualisasi Queue (FRONT → REAR)</h2>
              <span class="hint">${items.length ? `Berikutnya dilayani: #${String(items[0].no_antrean).padStart(3, "0")}` : "Loket lengang"}</span>
            </div>
            ${
              items.length
                ? `
                  <div class="q">
                    ${items
                      .map((t, idx) => {
                        const isFront = idx === 0;
                        const isRear = idx === items.length - 1;
                        return `
                          ${idx > 0 ? `<span class="ll-arrow" aria-hidden="true">${ICONS.arrow}</span>` : ""}
                          <div class="q-item">
                            ${isFront ? '<span class="tag">FRONT</span>' : ""}
                            ${isRear ? '<span class="tag r">REAR</span>' : ""}
                            <div class="q-no">#${String(t.no_antrean).padStart(3, "0")}</div>
                            <div class="q-name" title="${esc(t.nama)}">${esc(t.nama)}</div>
                            <div class="q-meta mono">${esc(t.nim)}</div>
                            <div class="q-meta" style="margin-top:4px">${esc(t.keperluan)}</div>
                            <div class="ll-time">${esc(t.waktu_daftar)}</div>
                          </div>
                        `;
                      })
                      .join("")}
                  </div>
                `
                : `<div class="empty"><div class="empty-icon">${ICONS.ticket}</div><p>Belum ada mahasiswa dalam antrean registrasi.</p></div>`
            }
          </section>
        </div>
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
  // 7. PRASYARAT MATA KULIAH (Directed Graph, BFS & DFS)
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

    // Hitung level topologis (jalur terpanjang dari simpul sumber) untuk tata letak DAG kiri -> kanan
    const vMap = new Map(activeVerts.map((v) => [v.kode, v]));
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
    const boxW = 114;
    const boxH = 50;
    const gapX = 148;
    const gapY = 82;
    const padX = 20;
    const padY = 30;
    const width = padX * 2 + maxCol * gapX + boxW;
    const height = Math.max(210, padY * 2 + (maxRows - 1) * gapY + boxH);

    const pos = new Map();
    for (let c = 0; c <= maxCol; c++) {
      const arr = cols.get(c) || [];
      const colHeight = (arr.length - 1) * gapY + boxH;
      const startY = (height - colHeight) / 2;
      arr.forEach((v, r) => {
        pos.set(v.kode, { x: padX + c * gapX, y: startY + r * gapY });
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
        const dx = Math.max(44, (x2 - x1) * 0.5);
        return `<path class="g-edge" d="M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}" marker-end="url(#arrow)"/>`;
      })
      .join("");

    const nodesSvg = activeVerts
      .map((v) => {
        const p = pos.get(v.kode);
        const shortName = v.nama.length > 18 ? v.nama.slice(0, 17) + "…" : v.nama;
        return `
          <g class="g-node" id="gnode-${esc(v.kode)}" data-kode="${esc(v.kode)}" transform="translate(${p.x},${p.y})">
            <title>${esc(v.kode)} — ${esc(v.nama)}</title>
            <rect width="${boxW}" height="${boxH}" rx="14"/>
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
        <div class="viz-scroll">
          <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z"/>
              </marker>
            </defs>
            ${edgesSvg}
            ${nodesSvg}
          </svg>
        </div>
      `,
      isolated: isolatedVerts,
    };
  }

  function animateGraphTraversal(order, start) {
    clearGraphTimers();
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
          <h1>Peta Prasyarat Mata Kuliah</h1>
          <p class="lead">Pemodelan ketergantungan kurikulum sebagai <strong>Directed Unweighted Graph</strong> berbasis <em>Adjacency List</em> (kombinasi <code>HashTable</code> + <code>DynamicArray</code>), lengkap dengan penelusuran <strong>BFS</strong>, <strong>DFS</strong>, dan deteksi siklus.</p>
          <div class="ds-row">
            <span class="ds-chip">${vertices.length} simpul (vertex)</span>
            <span class="ds-chip">${edges.length} busur prasyarat (edge)</span>
          </div>
        </div>
      </header>

      <section class="panel glass">
        <div class="panel-head">
          <div>
            <h2>Diagram Directed Acyclic Graph &amp; Simulator BFS / DFS</h2>
            <span class="hint">Klik kotak mata kuliah untuk memilih titik awal penelusuran</span>
          </div>
          <div class="graph-tools">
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
            <button type="button" class="btn primary" id="btn-run-trav" ${vertices.length === 0 ? "disabled" : ""}>
              ${ICONS.play}<span>Telusuri</span>
            </button>
          </div>
        </div>

        <div id="graph-canvas">${svg}</div>

        ${
          go
            ? `
              <div class="order">
                <span class="badge s-terdaftar">${esc(go.mode.toUpperCase())} dari ${esc(go.start)}</span>
                ${go.order
                  .map(
                    (k, i) => `${i > 0 ? '<span class="muted">→</span>' : ""}<span class="chip" style="animation-delay:${i * 0.05}s"><b>${i + 1}</b><span class="mono">${esc(k)}</span></span>`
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
                <span>Mata kuliah mandiri (tanpa prasyarat/lanjutan):</span>
                ${isolated.map((v) => `<span class="ds-chip" title="${esc(v.nama)}">${esc(v.kode)}</span>`).join("")}
              </div>
            `
            : ""
        }
      </section>

      <div class="grid-2">
        <section class="panel glass">
          <div class="panel-head">
            <h2>Kelola Relasi &amp; Adjacency List</h2>
            <span class="hint">Otomatis menolak siklus (cycle)</span>
          </div>
          <form class="form" id="form-edge" style="margin-bottom:16px">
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
            <button type="submit" class="btn primary block" ${vertices.length < 2 ? "disabled" : ""}>${ICONS.plus}<span>Tambah Busur Prasyarat (u → v)</span></button>
          </form>

          ${
            vertices.length
              ? `
                <div class="table-wrap" style="max-height:320px">
                  <table>
                    <thead>
                      <tr><th>Simpul (u)</th><th>Tetangga Lanjutan (v)</th></tr>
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
                                        `<span class="key">${esc(nb)}<button type="button" class="del-edge" title="Hapus relasi ${esc(v.kode)} -> ${esc(nb)}" data-del-edge="${esc(v.kode)}|${esc(nb)}">×</button></span>`
                                    )
                                    .join("")}</div>`
                                : `<span class="muted" style="font-size:12px">(tidak ada)</span>`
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

        <section class="panel glass">
          <div class="panel-head">
            <h2>Variasi Konfigurasi PrerequisiteGraph</h2>
            <span class="hint">Kelas yang sama mendukung 4 kombinasi</span>
          </div>
          <p class="hint">Selain mode utama <em>Directed Unweighted</em>, kelas <code>PrerequisiteGraph</code> mendukung variasi tak-berarah (<em>co-requisite</em>) dan berbobot (SKS).</p>

          <h3 style="font-size:13.5px;margin:10px 0 8px">1. Undirected Graph (Co-requisite dua arah)</h3>
          <ul class="demo-list" style="margin-bottom:16px">
            ${Object.entries(demoData.undirected)
              .map(
                ([v, nbs]) => `<li><span class="mono">${esc(v)}</span><span class="muted">↔</span><span>${nbs.map((n) => `<code class="mono">${esc(n)}</code>`).join(", ")}</span></li>`
              )
              .join("")}
          </ul>

          <h3 style="font-size:13.5px;margin:10px 0 8px">2. Weighted Directed Graph (Bobot SKS)</h3>
          <ul class="demo-list">
            ${Object.entries(demoData.weighted)
              .map(
                ([v, nbs]) =>
                  `<li><span class="mono">${esc(v)}</span><span class="muted">→</span><span>${
                    nbs.length
                      ? nbs.map(([t, w]) => `<code class="mono">${esc(t)}</code> <span class="badge">${esc(w)} SKS</span>`).join(" ")
                      : '<span class="muted">(ujung jalur)</span>'
                  }</span></li>`
              )
              .join("")}
          </ul>
        </section>
      </div>
    `;

    if (go) animateGraphTraversal(go.order, go.start);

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
      if (state.graphOrder) {
        runTraversal();
      } else {
        renderCurrentRoute(false);
      }
    });

    document.getElementById("graph-start-sel").addEventListener("change", (e) => {
      state.graphStart = e.target.value;
    });

    document.getElementById("btn-run-trav")?.addEventListener("click", runTraversal);

    document.getElementById("graph-canvas").addEventListener("click", (e) => {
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
  // 8. SIMULASI & BENCHMARK
  // =========================================================================
  const SERIES_NAMES = ["Array Dinamis", "Linked List", "BST", "Hash Table"];

  function renderBenchChart(title, scales, seriesObj, logScale) {
    const w = 340;
    const h = 195;
    const padL = 52;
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

    const linesSvg = SERIES_NAMES.map((name, sIdx) => {
      const vals = seriesObj[name] || [];
      const pts = vals.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
      const dots = vals
        .map(
          (v, i) =>
            `<circle class="c${sIdx}" cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="3.8"><title>${esc(name)} (n=${scales[i]}): ${v.toFixed(6)} dtk</title></circle>`
        )
        .join("");
      return `<polyline class="line c${sIdx}" points="${pts}"/>${dots}`;
    }).join("");

    return `
      <div class="chart">
        <h3>${esc(title)}</h3>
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
          <td>${esc(name)}</td>
          ${vals
            .map(
              (v, c) => `<td class="num mono ${v === colBest[c] ? "best" : ""}">${v.toFixed(6)}</td>`
            )
            .join("")}
        </tr>
      `;
    }).join("");
  }

  async function renderBenchmark(main) {
    const ov = state.overview;
    const br = state.benchResult;
    const logScale = state.benchScaleMode === "log";

    main.innerHTML = `
      <header class="page-head">
        <div>
          <h1>Data Simulasi &amp; Benchmark Kinerja</h1>
          <p class="lead">Pengujian empiris waktu eksekusi operasi <strong>Insert</strong>, <strong>Search</strong>, dan <strong>Delete</strong> pada skala 100, 1.000, hingga 10.000 data acak dengan <code>gc.disable()</code> dan <code>time.perf_counter()</code>.</p>
        </div>
      </header>

      <div class="grid-2">
        <section class="panel glass">
          <div class="panel-head">
            <h2>Paket Data Simulasi (Seeding)</h2>
            <span class="badge ${ov.seeded ? "s-lulus" : ""}">${ov.seeded ? "Sudah Dimuat" : "Belum Dimuat"}</span>
          </div>
          <p class="hint">Memuat 100 mahasiswa acak (<code>seed=42</code>), 18 mata kuliah (memicu 2× resize prima 11 → 23 → 47 dan 2 collision alami), 5 dosen, 11 relasi prasyarat kurikulum, dan 3 KRS berstatus LULUS.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="btn primary" id="btn-seed" ${ov.seeded ? "disabled" : ""}>
              ${ICONS.spark}<span>${ov.seeded ? "Data Simulasi Aktif" : "Muat Data Simulasi"}</span>
            </button>
            <button type="button" class="btn danger" id="btn-reset">
              ${ICONS.refresh}<span>Reset Sistem</span>
            </button>
          </div>
        </section>

        <section class="panel glass">
          <div class="panel-head">
            <h2>Eksekusi Benchmark Struktur Data</h2>
            <span class="hint">n = 100 · 1.000 · 10.000</span>
          </div>
          <p class="hint">Membandingkan <code>DynamicArray</code>, <code>LinkedList</code>, <code>BinarySearchTree</code>, dan <code>HashTable</code> pada struktur terisolasi tanpa mengganggu data akademik aktif.</p>
          <button type="button" class="btn primary" id="btn-run-bench">
            ${ICONS.gauge}<span>${br ? "Jalankan Ulang Benchmark" : "Jalankan Benchmark Sekarang"}</span>
          </button>
        </section>
      </div>

      ${
        br
          ? `
            <section class="panel glass">
              <div class="panel-head">
                <div>
                  <h2>Hasil Pengukuran Waktu Eksekusi (Detik) — Tabel 5.3</h2>
                  <span class="hint">Angka hijau menandakan struktur data tercepat pada kolom skala tersebut</span>
                </div>
                <div class="seg" id="bench-scale-seg">
                  <button type="button" data-sc="log" class="${logScale ? "on" : ""}">Skala Logaritmik</button>
                  <button type="button" data-sc="lin" class="${!logScale ? "on" : ""}">Skala Linear</button>
                </div>
              </div>

              <div class="specs">
                <div class="stat"><div class="stat-label">Sistem Operasi</div><div class="stat-value" style="font-size:15px">${esc(br.specs.os)}</div></div>
                <div class="stat"><div class="stat-label">Arsitektur / CPU</div><div class="stat-value" style="font-size:15px">${esc(br.specs.cpu)}</div></div>
                <div class="stat"><div class="stat-label">Versi Python</div><div class="stat-value" style="font-size:15px">Python ${esc(br.specs.python)}</div></div>
              </div>

              <div class="legend">
                ${SERIES_NAMES.map((n, i) => `<span><i class="c${i}"></i>${esc(n)}</span>`).join("")}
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
        btn.innerHTML = `${ICONS.gauge}<span>Jalankan Benchmark Sekarang</span>`;
      }
    });

    document.getElementById("bench-scale-seg")?.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-sc]");
      if (!btn) return;
      state.benchScaleMode = btn.dataset.sc;
      renderCurrentRoute(false);
    });
  }

  // -------------------------------------------------------------------------
  // Inisialisasi aplikasi
  // -------------------------------------------------------------------------
  function init() {
    buildNav();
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
})();
