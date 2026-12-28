import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, normalizePath } from '../lib/site';

interface Props {
  currentPath?: string;
}

export default function Navbar({ currentPath = '/' }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const activePath = normalizePath(currentPath);

  // Track scroll state & reading progress bar
  useEffect(() => {
    let frameId = 0;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 12);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [activePath]);

  // Tutup drawer dengan tombol Escape atau klik di luar header
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b transition-all duration-300 backdrop-blur-md ${
        scrolled
          ? 'border-line bg-surface/95 shadow-sm'
          : 'border-line/80 bg-surface/90'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="/"
          className="group inline-flex min-h-[44px] items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-ink"
          aria-label="ArqenStudio — Beranda"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-white shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-brand"
            aria-hidden="true"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
              <path d="M4 19L12 5L20 19H15.5L12 12.8L8.5 19H4Z" />
            </svg>
          </span>
          <span>
            Arqen<span className="text-brand">Studio</span>
          </span>
        </a>

        {/* Menu Desktop */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePath === normalizePath(item.href);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-brand-soft font-semibold text-brand-hover'
                    : 'text-muted hover:bg-canvas hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* CTA Desktop */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/kontak"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow"
          >
            <span>Mulai Proyek</span>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          </a>
        </div>

        {/* Tombol Menu Mobile */}
        <button
          ref={menuBtnRef}
          id="mobile-menu-btn"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-canvas md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
        >
          {menuOpen ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Garis Scroll Progress tipis */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-brand transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Drawer Mobile dengan animasi smooth */}
      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out md:hidden ${
          menuOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <nav
          aria-label="Navigasi mobile"
          className="overflow-hidden border-t border-line bg-surface"
        >
          <div className="flex flex-col gap-1 px-4 py-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activePath === normalizePath(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-soft font-semibold text-brand-hover'
                      : 'text-ink hover:bg-canvas'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/kontak"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-[46px] items-center justify-center rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Mulai Proyek Sekarang
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
