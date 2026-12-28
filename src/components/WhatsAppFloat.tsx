import { useEffect, useRef, useState } from 'react';
import { SITE } from '../lib/site';

interface Props {
  phoneNumber?: string;
}

const QUICK_TOPICS = [
  {
    label: 'Landing Page (Starter)',
    message: 'Halo ArqenStudio, saya tertarik konsultasi pembuatan Landing Page (Paket Starter).',
  },
  {
    label: 'Company Profile (Business)',
    message: 'Halo ArqenStudio, saya ingin berdiskusi tentang pembuatan website Company Profile (Paket Business).',
  },
  {
    label: 'Web App / Dashboard Custom',
    message: 'Halo ArqenStudio, saya ingin konsultasi kebutuhan Web App / Dashboard Custom.',
  },
  {
    label: 'Konsultasi Umum',
    message: 'Halo ArqenStudio, saya ingin berkonsultasi mengenai pembuatan website untuk bisnis saya.',
  },
] as const;

export default function WhatsAppFloat({ phoneNumber = SITE.whatsappNumber }: Props) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  const buildWaUrl = (text: string) =>
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

  return (
    <div
      ref={containerRef}
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end sm:right-6 sm:bottom-6"
    >
      {/* Popover Pilihan Topik Cepat WhatsApp */}
      {open && (
        <div
          id="wa-quick-menu"
          role="dialog"
          aria-label="Menu konsultasi WhatsApp ArqenStudio"
          className="pop-animate mb-3 w-[min(320px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-surface shadow-float"
        >
          <div className="flex items-start justify-between gap-3 bg-ink px-4 py-3.5 text-white">
            <div>
              <p className="font-display text-sm font-bold">
                Arqen<span className="text-blue-400">Studio</span> via WhatsApp
              </p>
              <p className="mt-0.5 text-[11px] text-slate-300">
                {SITE.whatsappDisplay} • {SITE.responseHours}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Tutup menu WhatsApp"
              className="inline-flex min-h-[44px] min-w-[44px] -mt-2 -mr-2 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="p-3">
            <p className="px-1.5 text-xs text-muted">
              Pilih topik agar pesan otomatis terisi saat membuka WhatsApp:
            </p>
            <div className="mt-2.5 flex flex-col gap-1.5">
              {QUICK_TOPICS.map((topic) => (
                <a
                  key={topic.label}
                  href={buildWaUrl(topic.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3 py-2 text-xs font-semibold text-ink transition-all duration-150 hover:border-emerald-600/50 hover:bg-emerald-50/70 hover:text-emerald-900"
                >
                  <span>{topic.label}</span>
                  <svg
                    className="h-4 w-4 shrink-0 text-emerald-700 transition-transform duration-150 group-hover:translate-x-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tombol Utama Hubungi WA */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="wa-quick-menu"
        aria-label="Hubungi ArqenStudio via WhatsApp"
        className="group inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-float transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 active:scale-95 sm:px-5"
      >
        <span className="relative flex h-6 w-6 items-center justify-center" aria-hidden="true">
          {!open && (
            <span className="wa-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300/60" />
          )}
          <svg
            className="relative h-5 w-5 fill-current"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.87-9.89 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
          </svg>
        </span>
        <span className="hidden sm:inline">Hubungi WA</span>
      </button>
    </div>
  );
}
