import { Article, Category } from '../types'

export const categories: Category[] = [
  { name: 'Semua', slug: 'all', count: 24 },
  { name: 'Politik', slug: 'politik', count: 8 },
  { name: 'Ekonomi', slug: 'ekonomi', count: 6 },
  { name: 'Teknologi', slug: 'teknologi', count: 5 },
  { name: 'Olahraga', slug: 'olahraga', count: 4 },
  { name: 'Budaya', slug: 'budaya', count: 3 },
  { name: 'Dunia', slug: 'dunia', count: 5 },
]

export const articles: Article[] = [
  {
    id: 1,
    title: 'Indonesia Perkuat Diplomasi Ekonomi di Forum G20 Berikutnya',
    excerpt: 'Delegasi Indonesia membawa serangkaian agenda ambisius dalam pertemuan puncak ekonomi global, berfokus pada transformasi digital dan ketahanan pangan.',
    content: `Dalam persiapan menuju Forum G20 mendatang, Indonesia telah menyiapkan agenda diplomatik yang komprehensif dan ambisius.

Salah satu fokus utama adalah percepatan transformasi digital yang inklusif. Indonesia akan mendorong negara-negara G20 untuk berkomitmen pada kerangka regulasi bersama yang memastikan teknologi digital dapat dinikmati oleh seluruh lapisan masyarakat.

Isu ketahanan pangan juga menjadi prioritas utama dalam agenda Indonesia. Dengan pengalaman sebagai negara agraris besar, Indonesia ingin berbagi praktik terbaik dalam memanfaatkan inovasi pertanian.

Di sela-sela pertemuan formal, tim diplomatik Indonesia juga dijadwalkan mengadakan serangkaian pertemuan bilateral dengan mitra-mitra dagang utama, termasuk Amerika Serikat, Tiongkok, Jepang, dan Uni Eropa.`,
    category: 'Politik',
    author: 'Rendi Pratama',
    authorRole: 'Koresponden Politik Senior',
    date: '21 Februari 2026',
    readTime: '5 menit',
    imageId: 10,
    featured: true,
    tags: ['G20', 'Diplomasi', 'Ekonomi Global'],
  },
  {
    id: 2,
    title: 'Bank Sentral Tahan Suku Bunga di Tengah Tekanan Inflasi Global',
    excerpt: 'Keputusan Bank Indonesia untuk mempertahankan suku bunga acuan mencerminkan strategi kehati-hatian dalam menghadapi ketidakpastian ekonomi dunia.',
    content: `Bank Indonesia dalam Rapat Dewan Gubernur terbaru memutuskan untuk mempertahankan suku bunga acuan BI-Rate pada level 6,25 persen.

Gubernur Bank Indonesia dalam konferensi pers menjelaskan bahwa keputusan ini merupakan langkah strategis untuk menjaga stabilitas nilai tukar rupiah dan mendorong pertumbuhan ekonomi yang berkelanjutan.

Para ekonom pasar merespons positif keputusan ini. Mereka menilai bahwa kebijakan suku bunga yang stabil akan memberikan kepastian bagi pelaku usaha dan investor.`,
    category: 'Ekonomi',
    author: 'Sari Wulandari',
    authorRole: 'Analis Keuangan',
    date: '21 Februari 2026',
    readTime: '4 menit',
    imageId: 20,
    breaking: true,
    tags: ['Bank Indonesia', 'Suku Bunga', 'Inflasi'],
  },
  {
    id: 3,
    title: 'Startup AI Lokal Raih Pendanaan Seri B Senilai Rp 500 Miliar',
    excerpt: 'Perusahaan rintisan kecerdasan buatan asal Bandung ini berhasil menarik minat investor global dengan solusi inovatifnya untuk sektor pertanian.',
    content: `AgriSense, startup kecerdasan buatan berbasis di Bandung, berhasil menutup putaran pendanaan Seri B senilai Rp 500 miliar.

Dana segar ini akan digunakan AgriSense untuk memperluas jangkauan platform AI-nya ke seluruh wilayah Indonesia dan merekrut talenta teknologi terbaik.

Platform AgriSense menggunakan teknologi computer vision dan machine learning untuk membantu petani mendeteksi penyakit tanaman lebih awal dan mengoptimalkan penggunaan pupuk.`,
    category: 'Teknologi',
    author: 'Dimas Nugroho',
    authorRole: 'Jurnalis Teknologi',
    date: '20 Februari 2026',
    readTime: '6 menit',
    imageId: 30,
    tags: ['Startup', 'AI', 'Pendanaan'],
  },
  {
    id: 4,
    title: 'Timnas Indonesia Lolos ke Babak Final Piala AFF 2026',
    excerpt: 'Dengan kemenangan dramatis 2-1 atas Thailand di babak semifinal, Skuad Garuda kini menantikan laga penentuan gelar juara se-Asia Tenggara.',
    content: `Stadion Gelora Bung Karno meledak dalam euforia ketika timnas Indonesia berhasil mengalahkan Thailand dengan skor 2-1 dalam laga semifinal Piala AFF 2026.

Gol kemenangan dicetak oleh Rafael Struick pada menit ke-88, setelah Indonesia sempat tertinggal 0-1 di babak pertama.

Pelatih Patrick Kluivert memuji performa luar biasa seluruh pemain, terutama lini belakang yang berhasil memadamkan tekanan serangan Thailand.`,
    category: 'Olahraga',
    author: 'Bagas Firmansyah',
    authorRole: 'Reporter Olahraga',
    date: '20 Februari 2026',
    readTime: '3 menit',
    imageId: 40,
    tags: ['Timnas', 'Piala AFF', 'Sepak Bola'],
  },
  {
    id: 5,
    title: 'Batik Tulis Pemalang Masuk Daftar Warisan Budaya UNESCO',
    excerpt: 'Pengakuan internasional ini menjadi momentum kebangkitan para perajin batik tradisional yang sempat tergeser oleh produksi massal.',
    content: `Batik tulis Pemalang, Jawa Tengah, resmi masuk dalam daftar Warisan Budaya Takbenda UNESCO.

Batik Pemalang memiliki kekhasan tersendiri yang membedakannya dari batik dari daerah lain. Motif-motifnya yang didominasi oleh gambar alam dan flora khas pantai utara Jawa mencerminkan kearifan lokal masyarakat pesisir.

Pengakuan UNESCO diharapkan akan mendorong permintaan batik Pemalang di pasar nasional dan internasional.`,
    category: 'Budaya',
    author: 'Fitri Rahayu',
    authorRole: 'Jurnalis Budaya',
    date: '19 Februari 2026',
    readTime: '5 menit',
    imageId: 50,
    tags: ['Batik', 'UNESCO', 'Warisan Budaya'],
  },
  {
    id: 6,
    title: 'Kebijakan Baru Visa Digital Nomad Dongkrak Kunjungan ke Bali',
    excerpt: 'Sejak diluncurkan enam bulan lalu, lebih dari 25.000 pekerja digital dari seluruh dunia telah memilih Bali sebagai basis kerja mereka.',
    content: `Program visa digital nomad Indonesia yang diluncurkan pertengahan tahun lalu telah melampaui target awal pemerintah.

Data dari Dinas Pariwisata Bali menunjukkan bahwa pengeluaran rata-rata digital nomad per bulan mencapai 3.500 dolar AS, jauh lebih tinggi dari wisatawan konvensional.

Namun beberapa komunitas lokal menyuarakan kekhawatiran tentang meningkatnya harga sewa properti dan potensi pergeseran budaya.`,
    category: 'Ekonomi',
    author: 'I Wayan Sukadana',
    authorRole: 'Koresponden Bali',
    date: '19 Februari 2026',
    readTime: '4 menit',
    imageId: 60,
    tags: ['Digital Nomad', 'Bali', 'Pariwisata'],
  },
  {
    id: 7,
    title: 'Konflik di Timur Tengah: Upaya Gencatan Senjata Memasuki Fase Kritis',
    excerpt: 'Mediator internasional berpacu dengan waktu untuk mengamankan kesepakatan yang akan mengakhiri rangkaian konflik yang telah berlangsung berbulan-bulan.',
    content: `Negosiasi gencatan senjata di wilayah konflik Timur Tengah kini memasuki fase paling menentukan.

Sumber-sumber diplomatik mengindikasikan bahwa telah ada kemajuan signifikan dalam dua hari terakhir, namun masih terdapat beberapa isu krusial yang belum terselesaikan.

Indonesia yang saat ini menjadi anggota tidak tetap Dewan Keamanan PBB, terus mendorong penyelesaian damai.`,
    category: 'Dunia',
    author: 'Anwar Hasanuddin',
    authorRole: 'Koresponden Internasional',
    date: '18 Februari 2026',
    readTime: '7 menit',
    imageId: 70,
    tags: ['Timur Tengah', 'Gencatan Senjata', 'PBB'],
  },
  {
    id: 8,
    title: 'Proyek Kereta Cepat Jakarta-Surabaya Resmi Masuk Tahap Studi Kelayakan',
    excerpt: 'Pemerintah mengumumkan dimulainya studi kelayakan untuk proyek ambisius yang akan menghubungkan dua kota terbesar di Jawa dalam waktu kurang dari tiga jam.',
    content: `Kementerian Perhubungan secara resmi mengumumkan dimulainya studi kelayakan komprehensif untuk proyek Kereta Cepat Jakarta-Surabaya.

Studi kelayakan dijadwalkan selesai dalam 18 bulan dan mencakup aspek teknis, finansial, lingkungan, dan sosial.

Proyek ini diharapkan akan mendorong perkembangan koridor ekonomi Pantura yang telah lama menjadi tulang punggung perekonomian Jawa.`,
    category: 'Ekonomi',
    author: 'Teguh Santoso',
    authorRole: 'Jurnalis Infrastruktur',
    date: '18 Februari 2026',
    readTime: '5 menit',
    imageId: 80,
    tags: ['Kereta Cepat', 'Infrastruktur', 'Transportasi'],
  },
]