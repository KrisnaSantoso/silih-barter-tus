export const CATEGORIES = [
  'Semua',
  'Buku Kuliah',
  'Elektronik',
  'Perlengkapan Kos',
  'Fashion & Hobi',
];

export const COD_SAFE_POINTS = [
  'Pos Satpam Kampus',
  'Perpustakaan',
  'Kantin Utama',
  'Gedung Utama',
  'Kantin TUS',
];

export const GRADE_INFO = {
  A: {
    label: 'Grade A',
    sublabel: 'Seperti Baru',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-500',
    rank: 3,
  },
  B: {
    label: 'Grade B',
    sublabel: 'Baik - Lecet Halus',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500',
    rank: 2,
  },
  C: {
    label: 'Grade C',
    sublabel: 'Layak Pakai',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
    dotClass: 'bg-slate-500',
    rank: 1,
  },
};

export const DEFAULT_USER = {
  id: 'user-raka',
  name: 'Raka Pratama',
  nim: '1204220041',
  prodi: 'S1 Sistem Informasi',
  campus: 'Telkom University Surabaya',
  email: 'raka.pratama@student.telkomuniversity.ac.id',
  verified: true,
  rating: 4.9,
  ratingCount: 14,
  initials: 'RP',
};

export const INITIAL_MY_ITEMS = [
  {
    id: 'my-1',
    title: 'Kalkulator Ilmiah Casio fx-991EX',
    category: 'Elektronik',
    grade: 'A',
    estimatedValue: 280000,
    desiredItem: 'Mouse Wireless / Buku Algoritma',
    codLocation: 'Gedung Utama',
    honestNote:
      'Tidak ada minus, layar jernih, tombol empuk semua, lengkap dengan tutup geser ori.',
    illustrationKey: 'calculator',
    image: null,
    photos: [],
    owner: {
      name: 'Raka Pratama',
      verified: true,
      rating: 4.9,
      prodi: 'S1 Sistem Informasi',
    },
    isMine: true,
  },
  {
    id: 'my-2',
    title: 'Buku Basis Data & SQL Lanjut',
    category: 'Buku Kuliah',
    grade: 'B',
    estimatedValue: 95000,
    desiredItem: 'Lampu Meja LED / Buku Algoritma',
    codLocation: 'Perpustakaan',
    honestNote:
      'Ada stabilo rapi di Bab 2–4 dan sedikit tekukan ringan di sudut sampul depan.',
    illustrationKey: 'book',
    image: null,
    photos: [],
    owner: {
      name: 'Raka Pratama',
      verified: true,
      rating: 4.9,
      prodi: 'S1 Sistem Informasi',
    },
    isMine: true,
  },
  {
    id: 'my-3',
    title: 'Stand Laptop Aluminium Lipat',
    category: 'Perlengkapan Kos',
    grade: 'A',
    estimatedValue: 135000,
    desiredItem: 'Keychron K2 / Rak Buku Lipat',
    codLocation: 'Kantin TUS',
    honestNote:
      'Karet anti-slip lengkap, engsel masih kencang seperti baru, bebas goresan.',
    illustrationKey: 'stand',
    image: null,
    photos: [],
    owner: {
      name: 'Raka Pratama',
      verified: true,
      rating: 4.9,
      prodi: 'S1 Sistem Informasi',
    },
    isMine: true,
  },
];

export const INITIAL_LISTINGS = [
  {
    id: 'item-1',
    title: 'Buku Algoritma & Struktur Data',
    category: 'Buku Kuliah',
    grade: 'A',
    matchPercent: 96,
    estimatedValue: 120000,
    desiredItem: 'Buku Basis Data / Kalkulator Ilmiah',
    codLocation: 'Perpustakaan',
    honestNote:
      'Halaman lengkap 100%, tidak ada coretan pulpen, hanya sampul sedikit melengkung karena masuk tas.',
    illustrationKey: 'book',
    image: '/images/bukualgoritmadanpemrograman.jpg',
    photos: [],
    owner: {
      name: 'Nadia Putri',
      verified: true,
      rating: 4.9,
      prodi: 'S1 Informatika',
    },
    postedAt: '25 menit lalu',
  },
  {
    id: 'item-2',
    title: 'Keychron K2 Mechanical Keyboard',
    category: 'Elektronik',
    grade: 'B',
    matchPercent: 94,
    estimatedValue: 750000,
    desiredItem: 'Stand Laptop + Tambah Cash',
    codLocation: 'Kantin TUS',
    honestNote:
      'Switch Brown masih tactile, keycaps huruf S agak pudar sedikit, kabel Type-C bawaan masih mulus.',
    illustrationKey: 'keyboard',
    image: '/images/keychronk2.jpg',
    photos: [],
    owner: {
      name: 'Dimas Arya',
      verified: true,
      rating: 4.8,
      prodi: 'S1 Rekayasa Perangkat Lunak',
    },
    postedAt: '1 jam lalu',
  },
  {
    id: 'item-3',
    title: 'Mouse Wireless Logitech M331 Silent',
    category: 'Elektronik',
    grade: 'A',
    matchPercent: 92,
    estimatedValue: 195000,
    desiredItem: 'Kalkulator Ilmiah / Flashdisk 64GB',
    codLocation: 'Kantin Utama',
    honestNote:
      'Klik silent masih senyap, dongle USB ori ada, baterai AA baru diganti minggu lalu.',
    illustrationKey: 'mouse',
    image: '/images/logitechtm331silent.jpg',
    photos: [],
    owner: {
      name: 'Fajar Nugroho',
      verified: true,
      rating: 4.9,
      prodi: 'S1 Teknik Komputer',
    },
    postedAt: '2 jam lalu',
  },
  {
    id: 'item-4',
    title: 'Lampu Meja LED USB Minimalis',
    category: 'Perlengkapan Kos',
    grade: 'A',
    matchPercent: 91,
    estimatedValue: 110000,
    desiredItem: 'Buku Basis Data / Rak Kecil',
    codLocation: 'Gedung Utama',
    honestNote:
      '3 mode warna cahaya berfungsi normal, leher fleksibel kokoh, tidak ada goresan pada bodi.',
    illustrationKey: 'lamp',
    image: '/images/lampumejaminimalis.jpg',
    photos: [],
    owner: {
      name: 'Salsabila R.',
      verified: true,
      rating: 5.0,
      prodi: 'S1 Desain Komunikasi Visual',
    },
    postedAt: '3 jam lalu',
  },
  {
    id: 'item-5',
    title: 'Drawing Tablet Wacom One Small',
    category: 'Elektronik',
    grade: 'B',
    matchPercent: 89,
    estimatedValue: 480000,
    desiredItem: 'Kalkulator Ilmiah + Tambah Cash',
    codLocation: 'Perpustakaan',
    honestNote:
      'Permukaan pad ada bekas goresan halus pemakaian wajar, nib cadangan masih sisa 2 buah.',
    illustrationKey: 'tablet',
    image: '/images/drawing table.jpg',
    photos: [],
    owner: {
      name: 'Kevin Santoso',
      verified: true,
      rating: 4.8,
      prodi: 'S1 Sains Data',
    },
    postedAt: '4 jam lalu',
  },
  {
    id: 'item-6',
    title: 'Rak Buku Lipat Kos 4 Susun',
    category: 'Perlengkapan Kos',
    grade: 'B',
    matchPercent: 88,
    estimatedValue: 145000,
    desiredItem: 'Stand Laptop / Alat Tulis',
    codLocation: 'Pos Satpam Kampus',
    honestNote:
      'Ada lecet halus di kaki kanan bawah karena geser di lantai kos, tetap kokoh dan tidak goyang.',
    illustrationKey: 'shelf',
    image: '/images/rak kabinet buku.jpg',
    photos: [],
    owner: {
      name: 'Bagus Wijaya',
      verified: true,
      rating: 4.7,
      prodi: 'S1 Teknik Industri',
    },
    postedAt: '5 jam lalu',
  },
  {
    id: 'item-7',
    title: 'Jaket Hoodie Kampus Telkom Surabaya',
    category: 'Fashion & Hobi',
    grade: 'A',
    matchPercent: 85,
    estimatedValue: 180000,
    desiredItem: 'Tumbler Stainless / Totebag Kanvas',
    codLocation: 'Kantin TUS',
    honestNote:
      'Ukuran L, dipakai 2x saja saat acara himpunan, sablon masih utuh 100% dan bebas noda.',
    illustrationKey: 'hoodie',
    image: '/images/jaket telkom.jpg',
    photos: [],
    owner: {
      name: 'Aulia Zahra',
      verified: true,
      rating: 4.9,
      prodi: 'S1 Bisnis Digital',
    },
    postedAt: 'Kemarin',
  },
  {
    id: 'item-8',
    title: 'Tas Ransel Laptop 15.6 Inch Anti Air',
    category: 'Fashion & Hobi',
    grade: 'C',
    matchPercent: 81,
    estimatedValue: 130000,
    desiredItem: 'Buku Kuliah Informatika / Lampu Meja',
    codLocation: 'Gedung Utama',
    honestNote:
      'Resleting utama lancar, namun resleting saku depan agak seret dan ada pudar warna di tali bahu.',
    illustrationKey: 'backpack',
    image: '/images/tasransel15inch.jpg',
    photos: [],
    owner: {
      name: 'Hana Maulida',
      verified: true,
      rating: 4.6,
      prodi: 'S1 Teknik Elektro',
    },
    postedAt: 'Kemarin',
  },
];

export const INITIAL_WISHLIST = [
  {
    id: 'wish-1',
    keyword: 'Keychron K2 Mechanical Keyboard',
    minGrade: 'B',
    createdAt: 'Hari ini, 08:15',
  },
  {
    id: 'wish-2',
    keyword: 'Mouse Wireless Logitech',
    minGrade: 'A',
    createdAt: 'Kemarin, 19:40',
  },
  {
    id: 'wish-3',
    keyword: 'Buku Algoritma',
    minGrade: 'B',
    createdAt: '2 hari lalu',
  },
];

export const SAMPLE_UPLOAD_PHOTOS = [
  {
    slot: 'Tampak Depan',
    url: 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#EFF6FF"/><rect x="85" y="45" width="230" height="210" rx="16" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="3"/><rect x="115" y="75" width="170" height="110" rx="8" fill="#1D4ED8" opacity="0.12"/><circle cx="200" cy="130" r="32" fill="#1D4ED8" opacity="0.25"/><rect x="135" y="205" width="130" height="14" rx="7" fill="#CBD5E1"/><text x="200" y="278" font-family="sans-serif" font-size="14" font-weight="600" fill="#1E40AF" text-anchor="middle">Tampak Depan — Contoh</text></svg>`),
  },
  {
    slot: 'Tampak Belakang',
    url: 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#F8FAFC"/><rect x="85" y="45" width="230" height="210" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/><rect x="115" y="80" width="170" height="24" rx="6" fill="#E2E8F0"/><rect x="115" y="120" width="170" height="80" rx="8" fill="#F1F5F9"/><text x="200" y="278" font-family="sans-serif" font-size="14" font-weight="600" fill="#475569" text-anchor="middle">Tampak Belakang — Contoh</text></svg>`),
  },
  {
    slot: 'Tampak Samping',
    url: 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#ECFDF5"/><rect x="145" y="45" width="110" height="210" rx="16" fill="#FFFFFF" stroke="#A7F3D0" stroke-width="3"/><rect x="170" y="80" width="60" height="130" rx="8" fill="#10B981" opacity="0.18"/><text x="200" y="278" font-family="sans-serif" font-size="14" font-weight="600" fill="#047857" text-anchor="middle">Tampak Samping — Contoh</text></svg>`),
  },
  {
    slot: 'Detail Minus',
    url: 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="#FFFBEB"/><rect x="85" y="45" width="230" height="210" rx="16" fill="#FFFFFF" stroke="#FDE68A" stroke-width="3"/><circle cx="200" cy="140" r="46" fill="none" stroke="#F59E0B" stroke-width="4" stroke-dasharray="8 6"/><path d="M180 140 L220 140" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/><text x="200" y="278" font-family="sans-serif" font-size="14" font-weight="600" fill="#B45309" text-anchor="middle">Detail Minus (Zoom) — Contoh</text></svg>`),
  },
];

export function formatRupiah(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

export const PRODI_OPTIONS = [
  'S1 Sistem Informasi',
  'S1 Informatika',
  'S1 Rekayasa Perangkat Lunak',
  'S1 Sains Data',
  'S1 Teknik Komputer',
  'S1 Teknik Industri',
  'S1 Teknik Elektro',
  'S1 Bisnis Digital',
  'S1 Desain Komunikasi Visual',
];

export const INITIAL_COMPLETED_DEALS = [
  {
    id: 'deal-hist-1',
    date: '10 Des 2026, 14:20',
    myItemTitle: 'Kabel HDMI 2.1 Braided 2m',
    myItemGrade: 'A',
    partnerItemTitle: 'Flashdisk SanDisk Ultra 64GB',
    partnerItemGrade: 'A',
    partnerName: 'Nadia Putri',
    partnerProdi: 'S1 Informatika',
    codLocation: 'Perpustakaan',
    cashScheme: 'Barter Murni (0-Cash)',
    accuracyRating: 5,
    punctualityRating: 5,
    reviewNote:
      'Barang sesuai catatan jujur tanpa minus, datang tepat waktu di depan Perpustakaan TUS.',
  },
  {
    id: 'deal-hist-2',
    date: '04 Des 2026, 11:45',
    myItemTitle: 'Buku Kalkulus Dasar Edisi 9',
    myItemGrade: 'B',
    partnerItemTitle: 'Cooling Pad Laptop 2 Fan',
    partnerItemGrade: 'B',
    partnerName: 'Dimas Arya',
    partnerProdi: 'S1 Rekayasa Perangkat Lunak',
    codLocation: 'Kantin Utama',
    cashScheme: 'Barter + Rp 25.000 (Kamu tambah)',
    accuracyRating: 5,
    punctualityRating: 4,
    reviewNote:
      'Kipas nyala kencang, lecet halus sesuai deskripsi foto detail minus.',
  },
];

export function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'MH';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
