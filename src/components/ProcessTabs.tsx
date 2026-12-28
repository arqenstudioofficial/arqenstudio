import { useRef, useState } from 'react';

interface ProcessStep {
  num: string;
  phase: string;
  title: string;
  description: string;
  outputs: string[];
}

const STEPS: ProcessStep[] = [
  {
    num: '01',
    phase: 'Tahap 01 • Inisiasi',
    title: 'Diskusi & Pemetaan Scope',
    description:
      'Kami mendalami tujuan bisnis, profil pengunjung utama, serta fitur prioritas agar estimasi waktu dan biaya transparan sejak hari pertama.',
    outputs: [
      'Daftar halaman & sitemap terstruktur',
      'Dokumen lingkup fitur, jadwal milestone, dan penawaran final',
    ],
  },
  {
    num: '02',
    phase: 'Tahap 02 • Perancangan',
    title: 'Wireframe & Desain UI',
    description:
      'Menyusun hirarki informasi, tipografi, palet warna, dan tata letak interaktif untuk desktop dan mobile agar Anda bisa meninjau tampilan sebelum tahap koding.',
    outputs: [
      'Pratinjau desain antarmuka desktop & mobile',
      'Sesi revisi terstruktur sebelum masuk pengembangan',
    ],
  },
  {
    num: '03',
    phase: 'Tahap 03 • Implementasi',
    title: 'Development & Uji Responsif',
    description:
      'Menulis kode semantik yang cepat dimuat, menghubungkan formulir atau database, lalu menguji tampilan di berbagai ukuran layar dan perangkat.',
    outputs: [
      'Link staging untuk uji coba langsung di browser Anda',
      'Pemeriksaan formulir, navigasi mobile, dan metadata SEO dasar',
    ],
  },
  {
    num: '04',
    phase: 'Tahap 04 • Peluncuran',
    title: 'Rilis & Serah Terima Akses',
    description:
      'Website dipublikasikan ke domain utama Anda dengan sertifikat SSL aktif, disertai panduan pengelolaan konten dan masa garansi perbaikan bug teknis.',
    outputs: [
      'Website live + akses penuh repositori/hosting atas nama klien',
      'Panduan ringkas pengelolaan & dukungan pasca-rilis',
    ],
  },
];

interface Props {
  showHeader?: boolean;
}

export default function ProcessTabs({ showHeader = true }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStep = STEPS[activeIdx];
  const progressPct = ((activeIdx + 1) / STEPS.length) * 100;

  const selectStep = (index: number, focus = false) => {
    setActiveIdx(index);
    if (focus) {
      tabRefs.current[index]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      selectStep((idx + 1) % STEPS.length, true);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      selectStep((idx - 1 + STEPS.length) % STEPS.length, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectStep(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectStep(STEPS.length - 1, true);
    }
  };

  return (
    <section id="proses" className="border-b border-line bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
              02 / Alur Kerja
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Tahapan pengerjaan yang jelas di setiap milestone.
            </h2>
          </div>
        )}

        <div className={`${showHeader ? 'mt-10' : 'mt-0'} grid gap-6 lg:grid-cols-12`}>
          {/* Daftar Tahap (Tablist Vertikal) */}
          <div
            role="tablist"
            aria-label="Tahapan kerja ArqenStudio"
            aria-orientation="vertical"
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            {STEPS.map((step, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={step.num}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`step-tab-${idx + 1}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`step-panel-${idx + 1}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectStep(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`flex min-h-[56px] w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-brand bg-surface shadow-sm'
                      : 'border-line bg-surface/60 hover:border-slate-300 hover:bg-surface'
                  }`}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-bold transition-colors ${
                        isSelected ? 'text-brand' : 'text-muted'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span
                      className={`font-display text-base text-ink ${
                        isSelected ? 'font-bold' : 'font-semibold'
                      }`}
                    >
                      {step.title}
                    </span>
                  </span>
                  <svg
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isSelected ? 'translate-x-0.5 text-brand' : 'text-slate-400'
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              );
            })}
          </div>

          {/* Detail Tahap Aktif */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8 lg:col-span-7">
            {/* Progress bar tahap */}
            <div>
              <div className="mb-5 flex items-center justify-between gap-3">
                <p className="font-mono text-xs font-semibold text-brand">{activeStep.phase}</p>
                <span className="font-mono text-xs text-muted">
                  {activeIdx + 1} / {STEPS.length}
                </span>
              </div>
              <div className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-canvas" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-brand transition-[width] duration-300 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div
                key={activeStep.num}
                id={`step-panel-${activeIdx + 1}`}
                role="tabpanel"
                aria-labelledby={`step-tab-${activeIdx + 1}`}
                className="panel-animate"
              >
                <h3 className="font-display text-2xl font-bold text-ink">{activeStep.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {activeStep.description}
                </p>
                <div className="mt-6 rounded-xl bg-canvas p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Output yang Anda terima:
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-ink">
                    {activeStep.outputs.map((item) => (
                      <li key={item} className="flex items-start gap-2">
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
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Kontrol Navigasi Tahap */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => selectStep(activeIdx - 1)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-45"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
                </svg>
                <span>Tahap Sebelumnya</span>
              </button>

              {activeIdx < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => selectStep(activeIdx + 1)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand"
                >
                  <span>Tahap Berikutnya</span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              ) : (
                <a
                  href="/kontak"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  <span>Mulai Diskusi</span>
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
