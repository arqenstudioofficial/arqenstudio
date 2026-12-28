import { useEffect, useRef, useState } from 'react';
import { SITE } from '../lib/site';

const PACKAGE_OPTIONS = [
  'Starter — Landing Page',
  'Business — Company Profile',
  'Custom — Web App',
  'Konsultasi — Belum menentukan paket',
] as const;

interface FieldErrors {
  nama?: string;
  kontak?: string;
  deskripsi?: string;
}

interface Props {
  whatsappNumber?: string;
  showHeader?: boolean;
}

export default function ContactForm({
  whatsappNumber = SITE.whatsappNumber,
  showHeader = true,
}: Props) {
  const [nama, setNama] = useState('');
  const [kontak, setKontak] = useState('');
  const [paket, setPaket] = useState<string>('Business — Company Profile');
  const [deskripsi, setDeskripsi] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusType, setStatusType] = useState<'idle' | 'error' | 'success' | 'package'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [copied, setCopied] = useState(false);
  const [packageHighlight, setPackageHighlight] = useState(false);

  const namaRef = useRef<HTMLInputElement>(null);
  const kontakRef = useRef<HTMLInputElement>(null);
  const deskripsiRef = useRef<HTMLTextAreaElement>(null);

  // Dengarkan event kustom arqen:select-package dari Pricing.astro
  useEffect(() => {
    const applySelectedPackage = (selectedPkg: string | undefined) => {
      if (!selectedPkg) return;
      if (PACKAGE_OPTIONS.includes(selectedPkg as (typeof PACKAGE_OPTIONS)[number])) {
        setPaket(selectedPkg);
        setStatusType('package');
        setStatusMessage(`Paket "${selectedPkg}" otomatis dipilih. Silakan lengkapi brief Anda.`);
        setPackageHighlight(true);
        window.setTimeout(() => setPackageHighlight(false), 1200);
      }

      window.setTimeout(() => {
        namaRef.current?.focus();
      }, 380);
    };

    const win = window as Window & { __arqenPendingPackage?: string };
    const urlPackage = new URLSearchParams(window.location.search).get('paket');

    if (win.__arqenPendingPackage) {
      const pending = win.__arqenPendingPackage;
      delete win.__arqenPendingPackage;
      applySelectedPackage(pending);
    } else if (urlPackage) {
      applySelectedPackage(urlPackage);
    }

    const handleSelectPackage = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      delete win.__arqenPendingPackage;
      applySelectedPackage(customEvent.detail);
    };

    window.addEventListener('arqen:select-package', handleSelectPackage);
    return () => window.removeEventListener('arqen:select-package', handleSelectPackage);
  }, []);

  const clearFieldError = (field: keyof FieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedNama = nama.trim();
    const trimmedKontak = kontak.trim();
    const trimmedDeskripsi = deskripsi.trim();

    const nextErrors: FieldErrors = {};

    if (!trimmedNama) {
      nextErrors.nama = 'Nama lengkap wajib diisi.';
    }

    if (!trimmedKontak || trimmedKontak.length < 5) {
      nextErrors.kontak = 'Masukkan email atau nomor WhatsApp yang valid.';
    }

    if (trimmedDeskripsi.length < 15) {
      nextErrors.deskripsi = 'Tuliskan minimal 15 karakter mengenai kebutuhan proyek Anda.';
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusType('error');
      setStatusMessage('Mohon lengkapi kolom yang ditandai merah terlebih dahulu.');
      setSummaryText('');
      setCopied(false);

      if (nextErrors.nama) {
        namaRef.current?.focus();
      } else if (nextErrors.kontak) {
        kontakRef.current?.focus();
      } else if (nextErrors.deskripsi) {
        deskripsiRef.current?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    setCopied(false);

    window.setTimeout(() => {
      const generatedSummary =
        `Halo ArqenStudio, saya ${trimmedNama} (${trimmedKontak}). ` +
        `Paket: ${paket}. Kebutuhan: ${trimmedDeskripsi}`;

      setIsSubmitting(false);
      setStatusType('success');
      setStatusMessage('Brief berhasil divalidasi (mode statis).');
      setSummaryText(generatedSummary);

      setNama('');
      setKontak('');
      setDeskripsi('');
    }, 300);
  };

  const handleCopyBrief = async () => {
    if (!summaryText) return;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(summaryText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = summaryText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  const whatsappBriefUrl = summaryText
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summaryText)}`
    : '#';

  const descLen = deskripsi.trim().length;

  return (
    <section id="konsultasi" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          {showHeader ? (
            <>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                05 / Mulai Proyek
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
                Siap mewujudkan website untuk bisnis Anda?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                Kirimkan gambaran singkat proyek Anda. Kami akan membalas dengan rekomendasi struktur halaman serta estimasi waktu pengerjaan.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                Formulir Brief Proyek
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Ceritakan kebutuhan website Anda secara singkat. Setelah tervalidasi, ringkasan brief dapat langsung disalin atau dikirim ke WhatsApp kami.
              </p>
            </>
          )}

          <div className="mt-8 space-y-3 rounded-xl border border-line bg-canvas p-5 text-sm">
            <p className="text-muted">
              <strong className="font-semibold text-ink">Email:</strong>{' '}
              <a
                href={`mailto:${SITE.email}`}
                className="break-all underline decoration-line underline-offset-4 transition-colors hover:text-brand"
              >
                {SITE.email}
              </a>
            </p>
            <p className="text-muted">
              <strong className="font-semibold text-ink">WhatsApp:</strong>{' '}
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 transition-colors hover:text-emerald-700"
              >
                {SITE.whatsappDisplay}
              </a>
            </p>
            <p className="text-muted">
              <strong className="font-semibold text-ink">Instagram:</strong>{' '}
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 transition-colors hover:text-brand"
              >
                {SITE.instagramHandle}
              </a>
            </p>
            <p className="text-muted">
              <strong className="font-semibold text-ink">Jam respon:</strong> {SITE.responseHours}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-line bg-canvas p-6 sm:p-8">
            {/* Ringkasan Status / Error Aksesibel */}
            {statusType !== 'idle' && (
              <div
                id="form-status"
                role={statusType === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={`panel-animate mb-6 rounded-xl border p-4 text-sm ${
                  statusType === 'error'
                    ? 'border-red-300 bg-red-50 text-red-800'
                    : statusType === 'package'
                      ? 'border-blue-200 bg-brand-soft text-ink'
                      : 'border-blue-200 bg-brand-soft text-ink'
                }`}
              >
                {statusType === 'success' ? (
                  <>
                    <p className="font-semibold text-brand-hover">{statusMessage}</p>
                    <p className="mt-1 text-muted">
                      Salin teks brief di bawah atau kirim langsung ke WhatsApp tim ArqenStudio.
                    </p>
                    <p className="mt-2.5 rounded-lg border border-blue-200/80 bg-surface p-3 font-mono text-xs leading-relaxed text-ink">
                      {summaryText}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                      >
                        {copied ? 'Brief Tersalin ✓' : 'Salin Ringkasan Brief'}
                      </button>
                      <a
                        href={whatsappBriefUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                      >
                        <span>Kirim via WhatsApp</span>
                      </a>
                    </div>
                  </>
                ) : (
                  <p className={statusType === 'package' ? 'font-medium text-brand-hover' : ''}>
                    {statusMessage}
                  </p>
                )}
              </div>
            )}

            <form id="brief-form" onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="nama" className="block text-sm font-medium text-ink">
                    Nama lengkap <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={namaRef}
                    id="nama"
                    name="nama"
                    type="text"
                    required
                    autoComplete="name"
                    value={nama}
                    onChange={(e) => {
                      setNama(e.target.value);
                      clearFieldError('nama');
                    }}
                    aria-invalid={errors.nama ? 'true' : undefined}
                    aria-describedby={errors.nama ? 'nama-error' : undefined}
                    placeholder="Contoh: Raka Pratama"
                    className={`mt-1.5 block min-h-[46px] w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-brand ${
                      errors.nama ? 'border-red-700' : 'border-line'
                    }`}
                  />
                  {errors.nama && (
                    <p id="nama-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.nama}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="kontak" className="block text-sm font-medium text-ink">
                    Email atau WhatsApp <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={kontakRef}
                    id="kontak"
                    name="kontak"
                    type="text"
                    required
                    value={kontak}
                    onChange={(e) => {
                      setKontak(e.target.value);
                      clearFieldError('kontak');
                    }}
                    aria-invalid={errors.kontak ? 'true' : undefined}
                    aria-describedby={errors.kontak ? 'kontak-error' : undefined}
                    placeholder="nama@bisnis.com / 0812xxxx"
                    className={`mt-1.5 block min-h-[46px] w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-brand ${
                      errors.kontak ? 'border-red-700' : 'border-line'
                    }`}
                  />
                  {errors.kontak && (
                    <p id="kontak-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.kontak}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="paket-pilihan" className="block text-sm font-medium text-ink">
                  Paket atau jenis website
                </label>
                <select
                  id="paket-pilihan"
                  name="paket"
                  value={paket}
                  onChange={(e) => setPaket(e.target.value)}
                  className={`mt-1.5 block min-h-[46px] w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink transition-all duration-200 focus:border-brand ${
                    packageHighlight ? 'border-brand ring-2 ring-brand/25' : 'border-line'
                  }`}
                >
                  {PACKAGE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="deskripsi" className="block text-sm font-medium text-ink">
                    Ceritakan kebutuhan website Anda <span className="text-red-700" aria-hidden="true">*</span>
                  </label>
                  <span
                    className={`font-mono text-[11px] ${
                      descLen >= 15 ? 'text-emerald-700' : 'text-muted'
                    }`}
                  >
                    {descLen}/15+ karakter
                  </span>
                </div>
                <textarea
                  ref={deskripsiRef}
                  id="deskripsi"
                  name="deskripsi"
                  rows={4}
                  required
                  value={deskripsi}
                  onChange={(e) => {
                    setDeskripsi(e.target.value);
                    clearFieldError('deskripsi');
                  }}
                  aria-invalid={errors.deskripsi ? 'true' : undefined}
                  aria-describedby={errors.deskripsi ? 'deskripsi-hint deskripsi-error' : 'deskripsi-hint'}
                  placeholder="Contoh: Butuh website company profile untuk usaha jasa arsitektur dengan galeri proyek dan tombol WhatsApp."
                  className={`mt-1.5 block w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition-colors focus:border-brand ${
                    errors.deskripsi ? 'border-red-700' : 'border-line'
                  }`}
                />
                <p id="deskripsi-hint" className="mt-1.5 text-xs text-muted">
                  Minimal 15 karakter agar tim kami bisa menyiapkan tanggapan yang relevan.
                </p>
                {errors.deskripsi && (
                  <p id="deskripsi-error" className="mt-1 text-xs font-medium text-red-700">
                    {errors.deskripsi}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button
                  id="submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting || undefined}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Menyiapkan brief...' : 'Kirim Brief Proyek'}
                </button>
                <span className="text-xs text-muted">
                  Mode statis: brief dapat disalin langsung setelah validasi.
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
