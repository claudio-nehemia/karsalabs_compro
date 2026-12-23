export const CONTACT = {
  whatsappDisplay: '0815-4538-0718',
  whatsappNumber: '6281545380718',
  email: 'labskarsa@gmail.com',
  instagramUrl: 'https://www.instagram.com/labskarsa/',
  threadsUrl: 'https://www.threads.com/@labskarsa',
  handle: '@labskarsa',
};

export function getWhatsAppLink(message) {
  const defaultMsg =
    'Halo Karsa Labs, saya mau tanya-tanya soal pembuatan website / aplikasi untuk usaha saya.';
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export const CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'mobile-web', label: 'Mobile + Web Sistem' },
  { id: 'ops-hr', label: 'Operasional & HR' },
  { id: 'platform', label: 'Platform & Otomasi' },
  { id: 'concept', label: 'Konsep Siap Bangun' },
];

export const PROJECTS = [
  {
    id: 'temanpergi',
    title: 'TemanPergi',
    subtitle: 'Website & Sistem Booking Rental Mobil / Perjalanan',
    category: 'mobile-web',
    status: 'live',
    featured: true,
    year: '2026',
    industry: 'Rental Mobil & Travel',
    screenshot: '/screenshots/temanpergi.png',
    screenshotFit: 'top',
    summary:
      'Platform rental kendaraan & perjalanan dengan katalog armada real-time, pilihan lepas kunci atau dengan sopir, kalkulator durasi sewa, hingga pemesanan langsung.',
    problem:
      'Calon penyewa sering bingung mengecek ketersediaan unit mobil, harga harian/mingguan, serta syarat sewa yang biasanya harus ditanya satu-satu lewat chat.',
    solution:
      'Membangun website & sistem manajemen rental yang rapi: pelanggan bisa pilih armada, tanggal berangkat, paket sopir/lepas kunci, dan langsung booking tanpa ribet.',
    features: [
      'Katalog armada lengkap (MPV, SUV, City Car, Hiace) + status ketersediaan unit',
      'Pilihan layanan lepas kunci, dengan sopir, maupun antar-jemput bandara',
      'Kalkulasi otomatis estimasi tarif berdasarkan durasi & paket perjalanan',
      'Alur booking cepat terhubung langsung ke konfirmasi admin & WhatsApp',
    ],
    stack: ['Web App', 'Booking System', 'Laravel / React'],
    preview: {
      kind: 'schedule',
      badge: 'RENTAL & TRAVEL',
      metricLabel: 'Armada Siap',
      metricValue: '16 Unit',
      rows: [
        { time: 'MPV', title: 'Innova Zenix Hybrid — Lepas Kunci / Sopir', status: 'Tersedia' },
        { time: 'Travel', title: 'Toyota Hiace Premio — Paket Rombongan', status: 'Terjadwal' },
        { time: 'City Car', title: 'Honda Brio RS — Sewa Harian', status: 'Siap Jalan' },
      ],
    },
  },
  {
    id: 'eventrent',
    title: 'EventRent',
    subtitle: 'Sistem Sewa Peralatan & Jadwal Event',
    category: 'mobile-web',
    status: 'live',
    featured: true,
    year: '2026',
    industry: 'Event & Rental',
    screenshot: '/screenshots/eventrent.png',
    screenshotFit: 'top',
    summary:
      'Aplikasi mobile & backend web untuk atur inventori peralatan event, jadwal kalender, surat jalan, invoice, hingga notifikasi H-1 otomatis.',
    problem:
      'Vendor penyewaan peralatan event sering kewalahan mengecek ketersediaan stok barang saat jadwal padat, surat jalan masih manual, dan jadwal pengiriman kerap terlewat.',
    solution:
      'Membangun ekosistem terpadu berbasis Flutter (offline-first) dan Laravel dengan kontrol akses berbasis peran (RBAC) serta notifikasi H-1 ke web dan HP.',
    features: [
      'Kalender jadwal order & cek ketersediaan inventori real-time',
      'Pembuatan surat jalan (delivery note) & invoice otomatis',
      'Aplikasi mobile offline-first untuk tim lapangan (Android/iOS)',
      'Notifikasi pengingat H-1 acara lewat web & push notification FCM',
    ],
    stack: ['Flutter', 'Riverpod', 'Laravel', 'FCM'],
    preview: {
      kind: 'schedule',
      badge: 'MOBILE + WEB',
      metricLabel: 'Jadwal Aktif',
      metricValue: '18 Event',
      rows: [
        { time: 'H-1', title: 'Sound System & Lighting — Hall A', status: 'Siap Kirim' },
        { time: 'Hari Ini', title: 'LED Videotron 4x3m — Hotel Mercure', status: 'Terpasang' },
        { time: 'Besok', title: 'Rigging Stage Set — Outdoor Expo', status: 'Surat Jalan' },
      ],
    },
  },
  {
    id: 'proton-ops',
    title: 'Proton Ops',
    subtitle: 'Aplikasi Teknisi Lapangan & Manajemen Kontrak',
    category: 'mobile-web',
    status: 'live',
    featured: true,
    year: '2026',
    industry: 'Field Service / B2B',
    screenshot: '/screenshots/proton-ops.png',
    screenshotFit: 'top',
    summary:
      'Web admin manajemen cabang, kontrak pelanggan, & stok bahan yang terhubung langsung ke aplikasi mobile teknisi lapangan untuk laporan servis & QC.',
    problem:
      'Koordinasi jadwal kunjungan teknisi antar cabang, pemakaian bahan/alat, perpanjangan kontrak, dan bukti laporan kerja di lapangan sulit dipantau dari kantor pusat.',
    solution:
      'Merancang panel admin web berbasis Laravel untuk manajemen cabang & kontrak (adendum, perpanjangan, hold) yang tersinkron langsung ke aplikasi Flutter teknisi.',
    features: [
      'Aplikasi mobile teknisi untuk daftar tugas, SOP, & laporan servis',
      'Pencatatan pemakaian bahan/alat dan laporan QC langsung dari lokasi',
      'Manajemen siklus kontrak pelanggan (adendum, perpanjangan, terminasi)',
      'Monitoring inventori multi-cabang & teruji dengan E2E testing',
    ],
    stack: ['Flutter', 'Laravel', 'Playwright E2E'],
    preview: {
      kind: 'ops',
      badge: 'FIELD SERVICE',
      metricLabel: 'Laporan QC',
      metricValue: '98.4%',
      rows: [
        { time: '09:00', title: 'Inspeksi Cabang Selatan — Unit #14', status: 'Selesai' },
        { time: '11:30', title: 'Service Report & Checklist SOP', status: 'QC OK' },
        { time: '14:00', title: 'Adendum Kontrak PT Karya Mandiri', status: 'Aktif' },
      ],
    },
  },
  {
    id: 'moey-system',
    title: 'MOEY System',
    subtitle: 'Project Management, Cashflow & E-Presensi GPS',
    category: 'ops-hr',
    status: 'live',
    featured: true,
    year: '2026',
    industry: 'Operasional & Konstruksi',
    screenshot: '/screenshots/moey-system.jpg',
    screenshotFit: 'center',
    summary:
      'Sistem manajemen proyek terintegrasi dengan pencatatan cashflow/vendor, dual-response staff & PM, serta aplikasi absensi GPS + pengenalan wajah.',
    problem:
      'Perusahaan butuh memantau progres proyek, arus kas vendor, sekaligus memastikan kehadiran karyawan lapangan secara akurat tanpa manipulasi lokasi.',
    solution:
      'Menggabungkan portal admin Laravel, aplikasi mobile Flutter, notifikasi real-time FCM, dan modul AI Face Recognition (ONNX) untuk validasi absensi GPS.',
    features: [
      'E-Presensi GPS dengan validasi wajah berbasis AI (ONNX)',
      'Manajemen tugas proyek dengan respon terpisah untuk Staff & PM',
      'Pencatatan cashflow, vendor, cuti, dan laporan aktivitas harian',
      'Notifikasi real-time lintas web dan aplikasi mobile',
    ],
    stack: ['Flutter', 'Laravel', 'ONNX AI', 'FCM'],
    preview: {
      kind: 'hr',
      badge: 'HR + PROJECT',
      metricLabel: 'Presensi Valid',
      metricValue: '100% GPS',
      rows: [
        { time: '08:02', title: 'Check-in Lapangan + Face Verify', status: 'Tervalidasi' },
        { time: '10:45', title: 'PM Response — Progres Proyek #08', status: 'Disetujui' },
        { time: '15:20', title: 'Rekap Cashflow Vendor Mingguan', status: 'Tercatat' },
      ],
    },
  },
  {
    id: 'kjavjm-hris',
    title: 'KJAVJM HRIS',
    subtitle: 'Sistem Absensi, Cuti, Lembur & KPI Karyawan',
    category: 'ops-hr',
    status: 'live',
    featured: true,
    year: '2025',
    industry: 'HR & Korporat',
    screenshot: '/screenshots/kjavjm-hris.png',
    screenshotFit: 'top',
    summary:
      'Portal HRD & aplikasi mobile karyawan untuk presensi harian, pengajuan cuti/lembur berjenjang, arsip dokumen, dan evaluasi KPI departemen.',
    problem:
      'Pengajuan cuti, rekap jam lembur, dan penilaian kinerja (KPI) yang masih lewat formulir terpisah memperlambat proses payroll dan evaluasi bulanan.',
    solution:
      'Membangun aplikasi mobile karyawan (Flutter) yang terhubung ke backend HR Laravel dengan alur persetujuan (approval) otomatis dan rekap siap ekspor.',
    features: [
      'Presensi harian & aturan jam kerja fleksibel per departemen',
      'Pengajuan & approval cuti maupun lembur langsung dari HP',
      'Penilaian KPI karyawan & manajemen dokumen perusahaan',
      'Ekspor laporan kehadiran siap olah untuk tim HR',
    ],
    stack: ['Flutter', 'Laravel', 'REST API'],
    preview: {
      kind: 'hr',
      badge: 'HRIS APP',
      metricLabel: 'Approval Cuti',
      metricValue: '3 Klik',
      rows: [
        { time: 'Absensi', title: 'Rekap Jam Kerja & Lembur Bulanan', status: 'Otomatis' },
        { time: 'Cuti', title: 'Pengajuan Cuti Tahunan — Divisi Ops', status: 'Disetujui' },
        { time: 'KPI', title: 'Evaluasi Kinerja Kuartal 4', status: 'Selesai' },
      ],
    },
  },
  {
    id: 'fleet-checkpoint',
    title: 'Fleet Checkpoint',
    subtitle: 'Aplikasi Driver & Monitoring Armada Tambang',
    category: 'mobile-web',
    status: 'live',
    featured: true,
    year: '2026',
    industry: 'Logistik & Tambang',
    screenshot: '/screenshots/fleet-checkpoint.jpg',
    screenshotFit: 'center',
    summary:
      'Aplikasi mobile driver dan backend monitoring untuk pencatatan checkpoint unit truk, biaya rute, pengajuan dana jalan, dan riwayat saldo.',
    problem:
      'Pencatatan perjalanan truk, bukti checkpoint tiap pos, dan transparansi uang jalan driver sulit dikontrol secara real-time saat masih mengandalkan nota kertas.',
    solution:
      'Menghubungkan aplikasi mobile Flutter khusus driver dengan backend Laravel untuk mencatat setiap checkpoint, biaya rute, dan riwayat saldo transparan.',
    features: [
      'Check-in / check-out pos checkpoint per unit truk',
      'Pencatatan otomatis biaya rute & riwayat saldo uang jalan driver',
      'Pengajuan dana operasional (driver request) langsung lewat aplikasi',
      'Log aktivitas armada terpusat di panel admin web',
    ],
    stack: ['Flutter', 'Laravel', 'MySQL'],
    preview: {
      kind: 'ops',
      badge: 'FLEET & DRIVER',
      metricLabel: 'Unit Aktif',
      metricValue: '24 Truk',
      rows: [
        { time: 'Pos 01', title: 'Unit DT-12 • Berangkat Muatan', status: 'Logged' },
        { time: 'Pos 03', title: 'Checkpoint Transit & Cek Rute', status: 'Terverifikasi' },
        { time: 'Saldo', title: 'Pencairan Biaya Rute Driver', status: 'Tercatat' },
      ],
    },
  },
  {
    id: 'gpib-ecosystem',
    title: 'Portal Komunitas GPIB',
    subtitle: 'Ekosistem Digital & Aplikasi Komunitas Terpadu',
    category: 'platform',
    status: 'live',
    featured: true,
    year: '2026',
    industry: 'Organisasi & Komunitas',
    screenshot: '/screenshots/gpib-ecosystem.png',
    screenshotFit: 'top',
    summary:
      'Platform lengkap berbasis aplikasi mobile, portal web, dan backend Golang untuk jadwal kegiatan, ibadah virtual, direktori komisi, dan katalog lagu.',
    problem:
      'Informasi jadwal kegiatan, materi pembinaan, video siaran, dan katalog nyanyian tersebar di berbagai grup chat sehingga anggota kesulitan mencari data terbaru.',
    solution:
      'Merancang arsitektur bersih (Clean Architecture) dengan backend Golang berkecepatan tinggi, web portal manajemen, dan aplikasi Flutter yang ramah segala usia.',
    features: [
      'Jadwal kegiatan, pengumuman, & pemutar video/ibadah virtual',
      'Katalog kidung/lagu digital dengan pencarian cepat',
      'Manajemen komisi, program kerja, & direktori pembinaan',
      'Backend Golang berkinerja tinggi untuk akses ratusan pengguna bersamaan',
    ],
    stack: ['Flutter', 'Golang', 'Web Portal'],
    preview: {
      kind: 'platform',
      badge: 'ECOSYSTEM',
      metricLabel: 'Modul Utama',
      metricValue: '10+ Fitur',
      rows: [
        { time: 'Jadwal', title: 'Agenda Mingguan & Pengumuman', status: 'Live' },
        { time: 'Media', title: 'Pemutar Video & Arsip Virtual', status: 'Streaming' },
        { time: 'Katalog', title: 'Direktori Kidung & Komisi', status: 'Tersinkron' },
      ],
    },
  },
  {
    id: 'cuan-limbah',
    title: 'Cuan Limbah',
    subtitle: 'Platform Bank Sampah Digital & Reward QR',
    category: 'platform',
    status: 'live',
    featured: false,
    year: '2025',
    industry: 'Lingkungan / Publik',
    screenshot: '/screenshots/cuan-limbah.jpg',
    screenshotType: 'mobile',
    screenshotFit: 'top',
    summary:
      'Aplikasi mobile nasabah bank sampah dengan scan QR setoran, konversi poin ke saldo tunai, lokasi drop-point, dan dashboard admin.',
    problem:
      'Pencatatan setoran sampah nasabah dan penukaran saldo masih dilakukan di buku tulis, membuat proses transaksi lambat dan sulit diaudit.',
    solution:
      'Membangun aplikasi Flutter dengan login Google, QR Code transaksi, katalog harga sampah dinamis, serta dashboard admin untuk persetujuan setoran & penarikan.',
    features: [
      'Scan QR Code setoran sampah & pencatatan saldo otomatis',
      'Tukar poin ke hadiah atau penarikan saldo tunai',
      'Peta lokasi drop-point & daftar harga sampah terbaru',
      'Dashboard admin untuk verifikasi setoran, harga, & manajemen role',
    ],
    stack: ['Flutter', 'QR Code', 'Google Auth', 'Admin Panel'],
    preview: {
      kind: 'platform',
      badge: 'PUBLIC APP',
      metricLabel: 'Transaksi',
      metricValue: 'QR Instant',
      rows: [
        { time: 'Setoran', title: 'Scan QR Nasabah — 4.5 kg Plastik', status: 'Disetujui' },
        { time: 'Saldo', title: 'Konversi Otomatis ke Poin/Rupiah', status: '+Rp18.000' },
        { time: 'Withdraw', title: 'Pengajuan Penarikan Tunai', status: 'Selesai' },
      ],
    },
  },
  {
    id: 'nuginterior',
    title: 'Nuginterior (Arsiflow)',
    subtitle: 'Sistem Manajemen Proyek Jasa Interior',
    category: 'mobile-web',
    status: 'live',
    featured: false,
    year: '2026',
    industry: 'Interior & Kontraktor',
    screenshot: '/screenshots/nuginterior.png',
    screenshotFit: 'top',
    summary:
      'Platform manajemen proyek interior dengan web frontend React TypeScript, aplikasi mobile Flutter, dan backend modular Golang + PostgreSQL.',
    problem:
      'Tim desain interior dan lapangan membutuhkan satu sistem rapi untuk melacak progres pengerjaan ruangan, status pesanan, dan koordinasi klien.',
    solution:
      'Menyusun backend REST API modular (Golang + Gin + PostgreSQL + Redis) yang melayani panel web modern dan aplikasi mobile dalam satu wadah Docker.',
    features: [
      'Panel web modern berbasis React + TypeScript yang cepat',
      'Aplikasi mobile pendukung untuk update progres dari lokasi',
      'Arsitektur backend modular Golang + PostgreSQL + Redis',
      'Siap deploy dengan kontainer Docker & SSL otomatis',
    ],
    stack: ['React TS', 'Flutter', 'Golang', 'PostgreSQL'],
    preview: {
      kind: 'ops',
      badge: 'INTERIOR PRO',
      metricLabel: 'Arsitektur',
      metricValue: 'Fullstack',
      rows: [
        { time: 'Proyek', title: 'Renovasi Kitchen Set — Cluster Barat', status: '75% Progres' },
        { time: 'API', title: 'Modular Golang + Redis Cache', status: 'Online' },
        { time: 'Deploy', title: 'Docker + Auto SSL Production', status: 'Aktif' },
      ],
    },
  },
  {
    id: 'wa-blast',
    title: 'WA Campaign Platform',
    subtitle: 'Dashboard Otomasi Kampanye & Manajemen Kontak',
    category: 'platform',
    status: 'live',
    featured: false,
    year: '2026',
    industry: 'Marketing & Otomasi',
    screenshot: '/screenshots/wa-blast.png',
    screenshotFit: 'top',
    summary:
      'Aplikasi web berkecepatan tinggi dengan frontend React TypeScript dan backend Rust untuk mengelola kontak, template pesan, dan pengiriman kampanye WA.',
    problem:
      'Tim marketing kesulitan mengirim info promo atau pengingat ke ratusan kontak pelanggan secara terstruktur tanpa memblokir proses kerja harian.',
    solution:
      'Membangun wizard pembuatan kampanye yang intuitif (React + TypeScript) didukung engine backend Rust yang ringan dan stabil.',
    features: [
      'Wizard 3 langkah untuk buat & jadwalkan kampanye pesan',
      'Manajemen daftar kontak, grup penerima, & template pesan',
      'Pantau progres pengiriman & riwayat kampanye real-time',
      'Backend Rust yang ringan dan hemat resource server',
    ],
    stack: ['React TS', 'Rust', 'Automation'],
    preview: {
      kind: 'platform',
      badge: 'AUTOMATION',
      metricLabel: 'Engine',
      metricValue: 'Rust Fast',
      rows: [
        { time: 'Wizard', title: 'Kampanye Promo Akhir Bulan', status: 'Terkirim' },
        { time: 'Kontak', title: 'Segmentasi Daftar Pelanggan Aktif', status: 'Tersimpan' },
        { time: 'Log', title: 'Laporan Progress & Riwayat Blast', status: 'Real-time' },
      ],
    },
  },
  {
    id: 'concept-coffee',
    title: 'Web Coffee Shop Lokal',
    subtitle: 'Menu Digital Ringan & Reservasi Meja ke WA',
    category: 'concept',
    status: 'concept',
    featured: true,
    year: 'Siap Bangun',
    industry: 'F&B / Kafe',
    summary:
      'Konsep website ringan untuk kedai kopi lokal agar pelanggan bisa cek menu, harga, jam buka, dan reservasi meja tanpa zoom foto buram di IG.',
    problem:
      'Pelanggan baru sering kesulitan membaca daftar menu yang kecil di highlight Instagram atau harus menunggu lama saat tanya jam buka & reservasi lewat chat.',
    solution:
      'Halaman web 1-layar yang langsung enak dibaca di HP, mendukung QR Code di meja kafe, arah Google Maps, dan tombol reservasi terhubung ke WhatsApp kasir.',
    features: [
      'Daftar menu per kategori (Kopi, Non-Kopi, Makanan) + label Best Seller',
      'Siap dihubungkan ke QR Code meja kafe tanpa download PDF berat',
      'Tombol arah Google Maps & info jam buka selalu jelas',
      'Format chat reservasi otomatis ke WhatsApp kasir',
    ],
    stack: ['Web Bisnis', 'Mobile-First', 'WA Integration'],
    image: '/assets/cafe-web.jpg',
    preview: { kind: 'image' },
  },
  {
    id: 'concept-booking',
    title: 'Sistem Booking Bisnis Jasa',
    subtitle: 'Pilih Slot 30 Detik + Dashboard Admin Anti Bentrok',
    category: 'concept',
    status: 'concept',
    featured: true,
    year: 'Siap Bangun',
    industry: 'Barbershop / Klinik / Studio',
    summary:
      'Konsep sistem booking simpel untuk barbershop, klinik, studio foto, atau bengkel agar pelanggan bisa kunci jam kosong sendiri tanpa antre balasan WA.',
    problem:
      'Saat usaha sedang ramai, admin sering telat membalas chat WA pelanggan yang ingin tanya jam kosong, sehingga calon pelanggan keburu pindah tempat.',
    solution:
      'Tampilan booking super ringkas di HP (cukup 30 detik pilih layanan & jam) yang otomatis masuk ke satu dashboard jadwal harian admin.',
    features: [
      'Pelanggan lihat jam kosong & kunci jadwal sendiri dalam 30 detik',
      'Bisa versi link web (tanpa install) atau aplikasi mobile',
      'Dashboard admin 1 layar: semua jadwal hari ini rapi anti bentrok',
      'Opsional integrasi DP/pembayaran QRIS & pengingat WhatsApp',
    ],
    stack: ['Web App / Mobile', 'Custom Software', 'Booking'],
    preview: { kind: 'booking-phone' },
  },
];

export const SERVICES = [
  {
    num: '01',
    title: 'Website Bisnis & Katalog',
    desc: 'Company profile, landing page, hingga katalog produk yang ringan dibuka di HP dan gampang dicari di Google. Cocok buat bisnis yang mau punya rumah digital sendiri.',
    tags: ['Company Profile', 'Landing Page', 'Katalog Produk', 'SEO Dasar'],
  },
  {
    num: '02',
    title: 'Aplikasi Mobile (Android & iOS)',
    desc: 'Aplikasi pelanggan, aplikasi teknisi lapangan, driver, absensi GPS, hingga aplikasi komunitas. Dibangun pakai Flutter supaya cepat, rapi, dan jalan mulus di Android maupun iOS.',
    tags: ['Flutter', 'Offline-First', 'Push Notification', 'GPS & QR'],
  },
  {
    num: '03',
    title: 'Software Custom & Sistem Internal',
    desc: 'Punya kerjaan manual di Excel atau chat WA yang udah mulai bikin puyeng? Kita buatin sistem booking, inventori, HRIS, kasir, atau dashboard admin yang ngikutin alur kerjamu.',
    tags: ['Laravel / Golang', 'Dashboard Admin', 'Sistem Booking', 'HRIS & Inventori'],
  },
];

export const STEPS = [
  {
    num: '01',
    title: 'Ngobrol biasa dulu (gratis)',
    desc: 'Nggak perlu ngerti istilah IT. Ceritain aja pakai bahasa sehari-hari usahamu jalan gimana dan masalah apa yang pengen diberesin.',
  },
  {
    num: '02',
    title: 'Sketsa & harga jelas di awal',
    desc: 'Sebelum mulai ngoding, kita kirim gambaran tampilan, rincian fitur, estimasi waktu, dan total biaya fix. Anti biaya kaget di tengah jalan.',
  },
  {
    num: '03',
    title: 'Update progres tiap minggu',
    desc: 'Kamu bisa langsung cek hasil pengerjaannya secara berkala. Nggak ada drama developer tiba-tiba ngilang atau hasil akhir melenceng.',
  },
  {
    num: '04',
    title: 'Rilis online & diajarin pakainya',
    desc: 'Kita bantu sampai web/aplikasimu live, kasih panduan pakainya sampai lancar, plus garansi perbaikan bug setelah rilis.',
  },
];

export const PRICING_TIERS = [
  {
    id: 'web',
    name: 'Website Bisnis & Katalog',
    tag: 'Cepat Online',
    price: 'Mulai Rp 1,5 jt',
    duration: 'Estimasi 1–2 minggu',
    desc: 'Pas buat UMKM, kafe, klinik, atau jasa yang mau tampil kredibel di Google & nggak capek balas chat info dasar.',
    highlighted: false,
    items: [
      'Desain rapi & ringan dibuka di HP',
      'Halaman profil, katalog/menu, lokasi Maps',
      'Tombol order / reservasi langsung ke WhatsApp',
      'Gratis setup domain, hosting & SEO dasar',
      'Garansi perbaikan bug & diajarin update konten',
    ],
    waMessage: 'Halo Karsa Labs, saya tertarik paket Website Bisnis & Katalog (mulai 1,5 jt). Boleh diskusi dulu?',
  },
  {
    id: 'software',
    name: 'Software Custom & Sistem Web',
    tag: 'Paling Banyak Dicari',
    price: 'Mulai Rp 4,5 jt',
    duration: 'Estimasi 3–5 minggu',
    desc: 'Buat bisnis yang operasionalnya mulai kewalahan pakai Excel/WA—sistem booking, inventori, kasir, atau HRIS.',
    highlighted: true,
    items: [
      'Alur & fitur 100% ngikutin cara kerja usahamu',
      'Dashboard admin + laporan otomatis siap ekspor',
      'Hak akses multi-user (Owner, Admin, Staff)',
      'Update progres tiap minggu, transparan',
      'Training tim sampai lancar + garansi maintenance',
    ],
    waMessage: 'Halo Karsa Labs, saya tertarik paket Software Custom / Dashboard Admin (mulai 4,5 jt). Boleh ngobrol kebutuhannya?',
  },
  {
    id: 'mobile',
    name: 'Aplikasi Mobile + Backend',
    tag: 'Skala Penuh',
    price: 'Mulai Rp 7,5 jt',
    duration: 'Estimasi 4–8 minggu',
    desc: 'Ekosistem lengkap aplikasi Android/iOS (Flutter) + Web Admin (Laravel/Go) untuk tim lapangan, driver, atau pelanggan.',
    highlighted: false,
    items: [
      'Aplikasi Android & iOS mulus berbasis Flutter',
      'Panel Admin Web + API Backend kencang',
      'Support fitur GPS, QR Code, kamera & notifikasi',
      'Bisa mode offline-first untuk tim lapangan',
      'Pendampingan rilis & garansi teknis pasca-launch',
    ],
    waMessage: 'Halo Karsa Labs, saya tertarik bikin Aplikasi Mobile + Backend (mulai 7,5 jt). Boleh tanya-tanya estimasinya?',
  },
];

export const PAIN_POINTS = [
  {
    before: 'Customer sering batal beli karena chat WA lama dibalas saat lagi ramai.',
    after: '1 halaman web/sistem booking buka 24 jam, pelanggan bisa cek harga & kunci jadwal sendiri.',
  },
  {
    before: 'Catatan stok, jadwal tim lapangan, dan laporan keuangan nyebar di buku & grup chat.',
    after: 'Semua data ngumpul rapi di 1 dashboard, rekap bulanan selesai dalam hitungan detik.',
  },
  {
    before: 'Susah dapet klien besar/B2B karena pas dicari di Google nggak ketemu apa-apa.',
    after: 'Punya domain & profil bisnis profesional yang langsung menaikkan rasa percaya klien baru.',
  },
];

export const FAQS = [
  {
    q: 'Kisaran biaya bikin website atau aplikasi mulai dari berapa?',
    a: 'Tergantung kebutuhan dan kompleksitas fiturnya. Untuk website bisnis/katalog 1 halaman tentu jauh lebih terjangkau dibanding aplikasi mobile + sistem backend penuh. Chat aja dulu kebutuhan kasarnya, nanti kita kasih estimasi transparan gratis tanpa harus langsung deal.',
  },
  {
    q: 'Saya nggak paham istilah IT (domain, server, hosting, API), bisa mulai dari mana?',
    a: 'Tenang, kamu nggak perlu pusing soal teknis. Cukup ceritain bisnisnya ngapain dan hasil apa yang kamu harapkan—urusan domain, server, desain, sampai rilis biar Karsa Labs yang handle.',
  },
  {
    q: 'Berapa lama waktu pengerjaannya?',
    a: 'Website company profile / landing page umumnya selesai dalam 1–2 minggu. Untuk software custom atau aplikasi mobile (Android/iOS) biasanya berkisar 4–8 minggu tergantung jumlah modul, dengan update progres rutin setiap minggu.',
  },
  {
    q: 'Bisa minta revisi tampilan di tengah jalan?',
    a: 'Bisa banget. Makanya di tahap awal kita selalu sepakati dulu sketsa/alur tampilannya sebelum masuk tahap coding penuh, supaya revisi bisa dilakukan lebih cepat dan tepat sasaran.',
  },
  {
    q: 'Setelah jadi, apakah ada support kalau ada kendala?',
    a: 'Ya, setiap proyek sudah termasuk masa garansi perbaikan bug setelah rilis dan panduan cara pemakaian untuk tim kamu. Kalau ke depan mau tambah fitur baru, tinggal lanjut diskusi kapan saja.',
  },
];
