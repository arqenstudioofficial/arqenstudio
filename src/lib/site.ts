export const SITE = {
  name: 'ArqenStudio',
  url: 'https://arqenstudio.web.id',
  email: 'arqenstudioofficial@gmail.com',
  whatsappNumber: '62895322144102',
  whatsappDisplay: '0895322144102',
  instagramHandle: '@arqenstudioid',
  instagramUrl: 'https://instagram.com/arqenstudioid',
  responseHours: 'Senin – Sabtu, 09.00 – 17.00 WIB',
} as const;

export const NAV_ITEMS = [
  { href: '/', label: 'Beranda' },
  { href: '/layanan/', label: 'Layanan' },
  { href: '/alur-kerja/', label: 'Alur Kerja' },
  { href: '/paket/', label: 'Paket' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/kontak/', label: 'Kontak' },
] as const;

export function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '') || '/';
}
