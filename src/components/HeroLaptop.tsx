import { useRef, useState } from 'react';

type DemoTabId = 'demo-1' | 'demo-2' | 'demo-3';
type ArchCategory = 'semua' | 'hunian' | 'komersial';

interface DemoTabMeta {
  id: DemoTabId;
  tabDomId: string;
  panelDomId: string;
  label: string;
  url: string;
  badge: string;
}

const DEMO_TABS: DemoTabMeta[] = [
  {
    id: 'demo-1',
    tabDomId: 'tab-demo-1',
    panelDomId: 'panel-demo-1',
    label: 'NusaKopi (F&B)',
    url: 'https://nusakopi.demo.id',
    badge: 'Demo: Landing Page',
  },
  {
    id: 'demo-2',
    tabDomId: 'tab-demo-2',
    panelDomId: 'panel-demo-2',
    label: 'Karsa Arch (Profil)',
    url: 'https://karsa-arch.demo.id',
    badge: 'Demo: Company Profile',
  },
  {
    id: 'demo-3',
    tabDomId: 'tab-demo-3',
    panelDomId: 'panel-demo-3',
    label: 'ArqenFlow (Web App)',
    url: 'https://app.arqenflow.demo.id',
    badge: 'Demo: Web App Dashboard',
  },
];

const COFFEE_ITEMS = [
  { id: 'gayo', name: 'Gayo Washed', title: 'Gayo Washed 250g', desc: 'Rp 85.000 • Citrus & Cocoa' },
  { id: 'ijen', name: 'Ijen Honey', title: 'Ijen Honey 250g', desc: 'Rp 92.000 • Brown Sugar' },
] as const;

const ARCH_PROJECTS = [
  {
    id: 'courtyard',
    category: 'hunian' as const,
    title: 'Rumah Courtyard Timur',
    meta: 'Hunian • 240 m²',
    gradient: 'from-slate-700 to-slate-900',
  },
  {
    id: 'sentral',
    category: 'komersial' as const,
    title: 'Ruang Kerja Sentral',
    meta: 'Komersial • 480 m²',
    gradient: 'from-blue-700 to-slate-900',
  },
];

const INITIAL_TASKS = [
  { id: 'DOC-01', label: 'Verifikasi arsip Q1', done: true },
  { id: 'DOC-02', label: 'Sinkronisasi data klien', done: false },
  { id: 'DOC-03', label: 'Ekspor laporan bulanan', done: false },
];

export default function HeroLaptop() {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // State Demo 1: NusaKopi
  const [cartCounts, setCartCounts] = useState<Record<string, number>>({});
  const [cartFeedback, setCartFeedback] = useState('');
  const [cartPulse, setCartPulse] = useState(false);

  // State Demo 2: Karsa Arch
  const [archFilter, setArchFilter] = useState<ArchCategory>('semua');

  // State Demo 3: ArqenFlow
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const activeTab = DEMO_TABS[activeTabIdx];
  const totalCart = Object.values(cartCounts).reduce((sum, n) => sum + n, 0);

  const filteredArch =
    archFilter === 'semua'
      ? ARCH_PROJECTS
      : ARCH_PROJECTS.filter((item) => item.category === archFilter);

  const doneCount = tasks.filter((t) => t.done).length;
  const activeCount = tasks.length - doneCount;
  const completionPct = Math.round((doneCount / tasks.length) * 100);

  const selectTab = (index: number, focus = false) => {
    setActiveTabIdx(index);
    if (focus) {
      tabRefs.current[index]?.focus();
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectTab((idx + 1) % DEMO_TABS.length, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectTab((idx - 1 + DEMO_TABS.length) % DEMO_TABS.length, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectTab(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectTab(DEMO_TABS.length - 1, true);
    }
  };

  const handleAddToCart = (id: string, itemName: string) => {
    setCartCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    setCartFeedback(`${itemName} ditambahkan ke keranjang demo.`);
    setCartPulse(true);
    window.setTimeout(() => setCartPulse(false), 260);
  };

  const handleResetCart = () => {
    setCartCounts({});
    setCartFeedback('Keranjang demo dikosongkan.');
  };

  const toggleTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task))
    );
  };

  return (
    <section id="beranda" className="bg-dot-matrix relative overflow-x-clip border-b border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-20">
        {/* KIRI: Teks Hero */}
        <div className="min-w-0 lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-muted shadow-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="wa-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            <span>Jasa Pembuatan Website • ArqenStudio</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-4xl xl:text-5xl">
            Bangun website modern yang cepat, rapi, dan siap pakai.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Dari landing page bisnis hingga aplikasi web custom, ArqenStudio merancang antarmuka interaktif dengan struktur kode bersih yang nyaman diakses di desktop maupun ponsel.
          </p>

          {/* Tombol Aksi */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/kontak"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-md"
            >
              <span>Konsultasi Gratis</span>
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="/paket"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-sm"
            >
              Lihat Paket Layanan
            </a>
          </div>

          {/* Sorotan Spesifikasi Singkat */}
          <ul className="mt-8 grid grid-cols-1 gap-2.5 border-t border-line pt-6 text-sm text-muted sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <li className="flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>Responsif Mobile</span>
            </li>
            <li className="flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>UI Interaktif</span>
            </li>
            <li className="flex items-center gap-2">
              <svg className="h-4 w-4 shrink-0 text-brand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span>SEO &amp; Aksesibel</span>
            </li>
          </ul>
        </div>

        {/* KANAN: Box Laptop Menampilkan Dummy Web Interaktif */}
        <div className="min-w-0 lg:col-span-7">
          <div className="mx-auto w-full max-w-2xl" aria-label="Pratinjau interaktif dummy website di dalam bingkai laptop">
            {/* Petunjuk Interaksi */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="font-mono text-xs font-medium text-muted">
                Pratinjau Interaktif — klik tab di layar laptop:
              </p>
              <span
                id="laptop-mode-badge"
                className="rounded-md bg-brand-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-hover transition-all duration-200"
              >
                {activeTab.badge}
              </span>
            </div>

            {/* Bingkai Layar Laptop (Bezel) */}
            <div className="mx-1 rounded-t-2xl border-[6px] border-ink bg-ink shadow-laptop sm:mx-4 sm:border-[10px]">
              {/* Kamera Webcam Dot */}
              <div className="flex justify-center pb-1.5 pt-0.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
              </div>

              {/* Layar Browser di dalam Laptop */}
              <div className="overflow-hidden rounded-lg bg-surface">
                {/* Chrome Bar Browser: Kontrol jendela + URL + Tab Switcher */}
                <div className="border-b border-slate-200 bg-slate-100 px-2.5 pt-2.5 sm:px-3">
                  <div className="flex items-center justify-between gap-2 pb-2">
                    <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>

                    {/* Address Bar Dinamis */}
                    <div className="flex min-w-0 flex-1 items-center justify-center">
                      <div className="flex w-full max-w-[260px] items-center gap-1.5 truncate rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600">
                        <svg
                          className="h-3 w-3 shrink-0 text-emerald-600"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <rect x="5" y="11" width="14" height="10" rx="2" />
                          <path d="M8 11V7a4 4 0 018 0v4" />
                        </svg>
                        <span id="laptop-url" className="truncate">
                          {activeTab.url}
                        </span>
                      </div>
                    </div>

                    <span className="hidden shrink-0 font-mono text-[10px] font-medium text-slate-500 sm:inline">
                      100%
                    </span>
                  </div>

                  {/* Tab Switcher Dummy Websites */}
                  <div
                    role="tablist"
                    aria-label="Pilih contoh dummy website"
                    className="no-scrollbar flex gap-1 overflow-x-auto pb-0"
                  >
                    {DEMO_TABS.map((tab, idx) => {
                      const isSelected = idx === activeTabIdx;
                      return (
                        <button
                          key={tab.id}
                          ref={(el) => {
                            tabRefs.current[idx] = el;
                          }}
                          id={tab.tabDomId}
                          role="tab"
                          type="button"
                          aria-selected={isSelected}
                          aria-controls={tab.panelDomId}
                          tabIndex={isSelected ? 0 : -1}
                          onClick={() => selectTab(idx)}
                          onKeyDown={(e) => handleTabKeyDown(e, idx)}
                          className={`min-h-[44px] shrink-0 rounded-t-md border-x border-t px-3 py-2 text-xs transition-colors duration-200 ${
                            isSelected
                              ? 'border-slate-200 bg-white font-semibold text-ink'
                              : 'border-transparent font-medium text-slate-600 hover:bg-slate-200/70 hover:text-ink'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Viewport Layar Dummy Web */}
                <div className="screen-scroll h-[355px] overflow-y-auto bg-white sm:h-[370px]">
                  {/* DUMMY WEB 1: NusaKopi (Landing Page Interaktif) */}
                  {activeTabIdx === 0 && (
                    <div
                      id="panel-demo-1"
                      role="tabpanel"
                      aria-labelledby="tab-demo-1"
                      className="panel-animate p-4 sm:p-5"
                    >
                      {/* Mini Navbar Dummy */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                        <span className="font-display text-sm font-bold tracking-tight text-stone-900">
                          NusaKopi.
                        </span>
                        <div className="flex items-center gap-2 text-[11px] font-medium text-stone-600 sm:gap-3">
                          <span className="hidden sm:inline">Menu</span>
                          <span className="hidden sm:inline">Biji Kopi</span>
                          <span
                            id="dummy-cart-badge"
                            className={`inline-flex items-center rounded-full bg-stone-900 px-2.5 py-1 text-[11px] font-semibold text-white transition-transform duration-200 ${
                              cartPulse ? 'scale-105 bg-brand' : 'scale-100'
                            }`}
                          >
                            Keranjang ({totalCart})
                          </span>
                          {totalCart > 0 && (
                            <button
                              type="button"
                              onClick={handleResetCart}
                              className="inline-flex min-h-[32px] items-center rounded-md border border-stone-200 px-2 text-[11px] font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900"
                              aria-label="Reset keranjang demo"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Mini Hero Dummy */}
                      <div className="mt-4 rounded-xl bg-stone-900 p-4 text-white sm:p-5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                          Single Origin Roastery
                        </p>
                        <h2 className="mt-1 font-display text-lg font-bold leading-snug sm:text-xl">
                          Kopi sangrai segar langsung dari petani lokal.
                        </h2>
                        <p className="mt-1.5 text-xs text-stone-300">
                          Coba klik tombol tambah di katalog bawah untuk menguji interaksi dummy web ini.
                        </p>
                      </div>

                      {/* Mini Katalog Interaktif */}
                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {COFFEE_ITEMS.map((item) => {
                          const qty = cartCounts[item.id] ?? 0;
                          return (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-stone-50 p-3 transition-colors hover:border-stone-300"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-xs font-bold text-stone-900">
                                  {item.title}
                                  {qty > 0 && (
                                    <span className="ml-1.5 rounded bg-brand-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-brand-hover">
                                      x{qty}
                                    </span>
                                  )}
                                </p>
                                <p className="mt-0.5 text-[11px] text-stone-600">{item.desc}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleAddToCart(item.id, item.name)}
                                className="inline-flex min-h-[44px] shrink-0 items-center rounded-md bg-brand px-3 py-1.5 text-[11px] font-semibold text-white transition-all duration-150 hover:bg-brand-hover active:scale-95"
                              >
                                + Tambah
                              </button>
                            </div>
                          );
                        })}
                      </div>
                      <p
                        id="dummy-cart-feedback"
                        aria-live="polite"
                        className="mt-2.5 min-h-[18px] text-[11px] font-medium text-emerald-700"
                      >
                        {cartFeedback}
                      </p>
                    </div>
                  )}

                  {/* DUMMY WEB 2: Karsa Arch (Company Profile Interaktif) */}
                  {activeTabIdx === 1 && (
                    <div
                      id="panel-demo-2"
                      role="tabpanel"
                      aria-labelledby="tab-demo-2"
                      className="panel-animate p-4 sm:p-5"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
                        <span className="font-display text-sm font-extrabold tracking-widest text-slate-900 uppercase">
                          KARSA ARCH
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-700">
                          Studio Arsitektur
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                        <div className="sm:col-span-7">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-brand">
                            Profil Perusahaan
                          </p>
                          <h2 className="mt-1 font-display text-lg font-bold leading-snug text-slate-900">
                            Merancang ruang tropis yang fungsional dan tahan waktu.
                          </h2>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            Filter jenis karya di bawah untuk melihat transisi portofolio company profile.
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 sm:col-span-5">
                          <p className="font-mono text-[10px] text-slate-500">Fokus Layanan</p>
                          <ul className="mt-1.5 space-y-1 text-[11px] font-medium text-slate-800">
                            <li>• Hunian Tropis</li>
                            <li>• Ruang Komersial</li>
                            <li>• Renovasi Struktur</li>
                          </ul>
                        </div>
                      </div>

                      {/* Mini Filter Portofolio Interaktif */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter kategori karya">
                          {(
                            [
                              { id: 'semua', label: 'Semua' },
                              { id: 'hunian', label: 'Hunian' },
                              { id: 'komersial', label: 'Komersial' },
                            ] as const
                          ).map((btn) => {
                            const active = archFilter === btn.id;
                            return (
                              <button
                                key={btn.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setArchFilter(btn.id)}
                                className={`min-h-[44px] rounded-md px-3 py-1.5 text-[11px] transition-all duration-150 ${
                                  active
                                    ? 'bg-ink font-semibold text-white shadow-xs'
                                    : 'border border-slate-200 bg-white font-medium text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                {btn.label}
                              </button>
                            );
                          })}
                        </div>
                        <span className="font-mono text-[10px] text-slate-500" aria-live="polite">
                          {filteredArch.length} karya
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {filteredArch.map((project) => (
                          <div
                            key={project.id}
                            className="panel-animate rounded-lg border border-slate-200 bg-slate-50 p-3 transition-colors hover:border-slate-300"
                          >
                            <div className={`h-12 rounded bg-gradient-to-br ${project.gradient}`} />
                            <p className="mt-2 text-xs font-bold text-slate-900">{project.title}</p>
                            <p className="text-[10px] text-slate-600">{project.meta}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* DUMMY WEB 3: ArqenFlow (Web App Dashboard Interaktif) */}
                  {activeTabIdx === 2 && (
                    <div
                      id="panel-demo-3"
                      role="tabpanel"
                      aria-labelledby="tab-demo-3"
                      className="panel-animate min-h-full bg-slate-50 p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-sm bg-brand" aria-hidden="true" />
                          <span className="font-display text-xs font-bold text-slate-900">
                            ArqenFlow Workspace
                          </span>
                        </div>
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-800">
                          Sistem Aktif
                        </span>
                      </div>

                      {/* Mini KPI Dummy (Label Demo Jelas) */}
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                          <p className="text-[10px] text-slate-500">Tugas Aktif</p>
                          <p
                            id="dummy-active-count"
                            className="mt-0.5 font-display text-base font-bold text-slate-900"
                          >
                            {activeCount}
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                          <p className="text-[10px] text-slate-500">Selesai</p>
                          <p
                            id="dummy-done-count"
                            className="mt-0.5 font-display text-base font-bold text-emerald-700"
                          >
                            {doneCount}
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                          <p className="text-[10px] text-slate-500">Role</p>
                          <p className="mt-0.5 font-display text-sm font-bold text-brand">Admin</p>
                        </div>
                      </div>

                      {/* Mini Progress Bar Penyelesaian */}
                      <div className="mt-3 rounded-lg border border-slate-200 bg-white px-3 py-2">
                        <div className="flex items-center justify-between text-[10px] font-medium text-slate-600">
                          <span>Progres dokumen</span>
                          <span className="font-mono font-semibold text-slate-900">{completionPct}%</span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-brand transition-[width] duration-300 ease-out"
                            style={{ width: `${completionPct}%` }}
                          />
                        </div>
                      </div>

                      {/* Mini Checklist Interaktif */}
                      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3">
                        <p className="text-[11px] font-semibold text-slate-800">
                          Daftar Dokumen (klik untuk ubah status)
                        </p>
                        <div className="mt-2 space-y-2">
                          {tasks.map((task) => (
                            <label
                              key={task.id}
                              className="flex min-h-[44px] cursor-pointer items-center justify-between gap-2 rounded-md border border-slate-100 bg-slate-50 px-2.5 py-2 text-xs transition-colors hover:border-slate-200 hover:bg-slate-100/70"
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <input
                                  type="checkbox"
                                  checked={task.done}
                                  onChange={() => toggleTask(task.id)}
                                  className="h-4 w-4 shrink-0 rounded border-slate-300 accent-brand"
                                />
                                <span
                                  className={`truncate transition-colors ${
                                    task.done ? 'text-slate-400 line-through' : 'text-slate-800'
                                  }`}
                                >
                                  {task.label}
                                </span>
                              </span>
                              <span className="shrink-0 font-mono text-[10px] text-slate-500">
                                {task.id}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Basis / Engsel Bawah Laptop (Aman di Mobile tanpa Overflow) */}
            <div
              className="relative h-3.5 w-full rounded-b-xl bg-gradient-to-b from-slate-300 via-slate-200 to-slate-400 shadow-md sm:h-4"
              aria-hidden="true"
            >
              <div className="mx-auto h-1.5 w-16 rounded-b-md bg-slate-400/90 sm:w-24" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
