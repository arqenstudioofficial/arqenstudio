import { useEffect, useRef, useState } from 'react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/portfolio';

type FilterValue = 'Semua' | ProjectCategory;

const FILTERS: FilterValue[] = ['Semua', 'Landing Page', 'Company Profile', 'Web App'];

export default function PortfolioShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('Semua');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const visibleProjects =
    activeFilter === 'Semua'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);

  const selectedIndex = selectedId
    ? visibleProjects.findIndex((project) => project.id === selectedId)
    : -1;
  const selectedProject: PortfolioProject | null =
    selectedIndex >= 0 ? visibleProjects[selectedIndex] : null;

  const openDetail = (projectId: string, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setSelectedId(projectId);
  };

  const closeDetail = () => {
    setSelectedId(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  const goRelative = (offset: number) => {
    if (selectedIndex < 0 || visibleProjects.length <= 1) return;
    const nextIdx = (selectedIndex + offset + visibleProjects.length) % visibleProjects.length;
    setSelectedId(visibleProjects[nextIdx].id);
  };

  // Kelola kunci scroll, fokus, dan tombol Escape / Panah saat modal terbuka
  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDetail();
      } else if (e.key === 'ArrowRight') {
        goRelative(1);
      } else if (e.key === 'ArrowLeft') {
        goRelative(-1);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, selectedIndex, visibleProjects.length]);

  const countFor = (filter: FilterValue) =>
    filter === 'Semua'
      ? PORTFOLIO_PROJECTS.length
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter).length;

  return (
    <section className="border-b border-line bg-surface py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bar Filter Kategori */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter kategori portfolio"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveFilter(filter);
                    setSelectedId(null);
                  }}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-ink font-semibold text-white shadow-xs'
                      : 'border border-line bg-canvas font-medium text-muted hover:border-slate-300 hover:bg-surface hover:text-ink'
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive ? 'bg-white/15 text-white' : 'bg-surface text-muted'
                    }`}
                  >
                    {countFor(filter)}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-muted" aria-live="polite">
            Menampilkan {visibleProjects.length} proyek • Klik kartu untuk detail
          </p>
        </div>

        {/* Grid Daftar Proyek */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="panel-animate group flex flex-col overflow-hidden rounded-2xl border border-line bg-canvas transition-all duration-250 hover:-translate-y-1 hover:border-brand/50 hover:bg-surface hover:shadow-card"
            >
              {/* Gambar Pratinjau Proyek */}
              <button
                type="button"
                onClick={(e) => openDetail(project.id, e.currentTarget)}
                aria-label={`Lihat detail proyek ${project.title}`}
                className="relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-slate-100 text-left"
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={800}
                  height={500}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded-full border border-line/80 bg-surface/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink shadow-xs backdrop-blur-xs">
                  {project.category}
                </span>
              </button>

              {/* Ringkasan Proyek */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-[11px] font-medium text-brand-hover">
                    {project.sector}
                  </p>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-ink">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-muted ring-1 ring-line"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => openDetail(project.id, e.currentTarget)}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-brand-hover transition-colors hover:bg-brand-soft"
                  >
                    <span>Lihat Detail</span>
                    <svg
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Detail Proyek Simpel */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDetail();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            className="pop-animate relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-laptop"
          >
            {/* Header Modal */}
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-semibold text-brand">
                  {selectedProject.category} • {selectedProject.sector}
                </p>
                <h3
                  id="portfolio-modal-title"
                  className="truncate font-display text-lg font-extrabold text-ink sm:text-xl"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeDetail}
                aria-label="Tutup detail proyek"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-line bg-canvas text-ink transition-colors hover:bg-ink hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Isi Detail Modal (Scrollable) */}
            <div className="screen-scroll overflow-y-auto p-5 sm:p-6">
              <div className="overflow-hidden rounded-2xl border border-line bg-slate-100">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  width={800}
                  height={500}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                {selectedProject.overview}
              </p>

              {/* Fitur Utama */}
              <div className="mt-5 rounded-2xl border border-line bg-canvas p-4 sm:p-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                  Fitur &amp; Fokus Utama
                </p>
                <ul className="mt-3 space-y-2 text-sm text-ink">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-medium text-muted">Teknologi:</span>
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-brand-soft px-2.5 py-1 font-mono text-xs font-semibold text-brand-hover"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Aksi Modal */}
            <div className="flex flex-col gap-3 border-t border-line bg-canvas px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goRelative(-1)}
                  disabled={visibleProjects.length <= 1}
                  aria-label="Proyek sebelumnya"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-canvas disabled:opacity-40"
                >
                  ← Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => goRelative(1)}
                  disabled={visibleProjects.length <= 1}
                  aria-label="Proyek berikutnya"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-canvas disabled:opacity-40"
                >
                  Berikutnya →
                </button>
              </div>

              <a
                href={`/kontak/?paket=${encodeURIComponent(selectedProject.recommendedPackage)}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <span>Buat Website Serupa</span>
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
