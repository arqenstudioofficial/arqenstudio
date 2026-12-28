export type ProjectCategory = 'Landing Page' | 'Company Profile' | 'Web App';

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  sector: string;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string;
  features: string[];
  stack: string[];
  recommendedPackage: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'nusakopi-roastery',
    title: 'NusaKopi Roastery',
    category: 'Landing Page',
    sector: 'F&B • Roastery',
    image: '/portfolio/nusakopi.svg',
    imageAlt: 'Pratinjau desain landing page NusaKopi Roastery dengan katalog biji kopi',
    summary:
      'Landing page katalog biji kopi single origin dengan interaksi keranjang ringkas dan alur pesan cepat.',
    overview:
      'Dirancang untuk membantu brand kopi lokal menampilkan varian biji kopi unggulan secara visual, lengkap dengan ringkasan rasa dan tombol aksi pemesanan yang nyaman di layar ponsel.',
    features: [
      'Hero fokus produk dengan hierarki tipografi tegas',
      'Kartu katalog interaktif dengan pembaruan keranjang instan',
      'Tombol pemesanan langsung terhubung ke WhatsApp',
      'Optimasi muat cepat untuk pengunjung jaringan seluler',
    ],
    stack: ['Astro', 'React', 'Tailwind CSS', 'SEO Dasar'],
    recommendedPackage: 'Starter — Landing Page',
  },
  {
    id: 'karsa-arch-studio',
    title: 'Karsa Arch Studio',
    category: 'Company Profile',
    sector: 'Arsitektur & Interior',
    image: '/portfolio/karsa-arch.svg',
    imageAlt: 'Pratinjau website company profile Karsa Arch Studio dengan filter galeri karya',
    summary:
      'Company profile studio arsitektur tropis dengan galeri proyek berfilter kategori hunian dan komersial.',
    overview:
      'Menampilkan kredibilitas studio arsitektur lewat tata letak editorial yang lapang, navigasi portofolio per kategori, dan formulir brief konsultasi proyek bangunan.',
    features: [
      'Struktur multi-halaman: Profil, Layanan, Karya, dan Kontak',
      'Filter portofolio interaktif (Semua, Hunian, Komersial)',
      'Panel manajemen konten agar tim mudah menambah karya baru',
      'Tata letak responsif dengan rasio gambar konsisten',
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'CMS'],
    recommendedPackage: 'Business — Company Profile',
  },
  {
    id: 'arqenflow-workspace',
    title: 'ArqenFlow Workspace',
    category: 'Web App',
    sector: 'Manajemen Dokumen',
    image: '/portfolio/arqenflow.svg',
    imageAlt: 'Pratinjau dashboard web app ArqenFlow Workspace dengan daftar tugas dan KPI',
    summary:
      'Aplikasi web dashboard untuk memantau progres dokumen tim, status tugas aktif, dan hak akses berbasis peran.',
    overview:
      'Dibangun untuk kebutuhan operasional internal agar tim dapat melacak verifikasi arsip, sinkronisasi data klien, serta progres pekerjaan secara real-time dalam satu layar.',
    features: [
      'Ringkasan KPI real-time (Tugas Aktif, Selesai, Progres)',
      'Checklist dokumen interaktif dengan status pembaruan instan',
      'Autentikasi dan pemisahan hak akses pengguna (RBAC)',
      'Antarmuka bersih yang tetap nyaman di tablet dan desktop',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    recommendedPackage: 'Custom — Web App',
  },
  {
    id: 'sora-klinik-gigi',
    title: 'Sora Dental Clinic',
    category: 'Company Profile',
    sector: 'Klinik Kesehatan',
    image: '/portfolio/sora-dental.svg',
    imageAlt: 'Pratinjau website company profile Sora Dental Clinic dengan jadwal dokter',
    summary:
      'Website profil klinik gigi modern berisi daftar perawatan, profil dokter, lokasi, dan reservasi cepat.',
    overview:
      'Memudahkan calon pasien memahami jenis layanan perawatan gigi, jadwal praktik dokter, serta memesan jadwal kunjungan tanpa proses pendaftaran yang rumit.',
    features: [
      'Halaman layanan perawatan tersusun rapi dan mudah dipindai',
      'Profil dokter beserta jadwal praktik harian',
      'Integrasi tombol reservasi WhatsApp dan peta lokasi',
      'Struktur SEO lokal untuk memudahkan pencarian di Google',
    ],
    stack: ['Astro', 'Tailwind CSS', 'Schema.org', 'Mobile First'],
    recommendedPackage: 'Business — Company Profile',
  },
  {
    id: 'loka-event-summit',
    title: 'Loka Design Summit',
    category: 'Landing Page',
    sector: 'Event & Konferensi',
    image: '/portfolio/loka-summit.svg',
    imageAlt: 'Pratinjau landing page acara Loka Design Summit dengan jadwal sesi dan pendaftaran',
    summary:
      'Landing page acara tahunan lengkap dengan tab jadwal sesi, daftar pembicara, FAQ, dan formulir tiket.',
    overview:
      'Didesain untuk mengarahkan pengunjung dari kampanye media sosial langsung menuju pendaftaran acara dengan informasi agenda dan pembicara yang jelas.',
    features: [
      'Tab agenda interaktif per hari dan sesi acara',
      'Daftar pembicara dengan profil ringkas yang responsif',
      'Accordion FAQ native untuk menjawab pertanyaan peserta',
      'Formulir registrasi dengan validasi input yang jelas',
    ],
    stack: ['Astro', 'React', 'Tailwind CSS', 'Aksesibel AA'],
    recommendedPackage: 'Starter — Landing Page',
  },
  {
    id: 'gudangkita-inventory',
    title: 'GudangKita Inventory',
    category: 'Web App',
    sector: 'Operasional & Stok',
    image: '/portfolio/gudangkita.svg',
    imageAlt: 'Pratinjau dashboard web app GudangKita Inventory untuk pemantauan stok barang',
    summary:
      'Sistem web pemantauan stok gudang, pencatatan barang masuk-keluar, dan notifikasi batas minimum.',
    overview:
      'Membantu tim gudang menggantikan pencatatan manual dengan antarmuka web yang terstruktur, filter pencarian barang cepat, dan riwayat mutasi yang mudah diaudit.',
    features: [
      'Tabel stok dengan pencarian dan filter kategori barang',
      'Pencatatan transaksi barang masuk dan keluar tervalidasi',
      'Indikator visual otomatis untuk stok mendekati batas minimum',
      'Ekspor ringkasan laporan berkala untuk manajemen',
    ],
    stack: ['React', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    recommendedPackage: 'Custom — Web App',
  },
];
