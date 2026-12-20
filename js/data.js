const PENGURUS_DATA = [
  {
    name: "Naufal Ardiansyah",
    role: "Ketua Angkatan",
    tag: "Leader",
    quote: "Memimpin dengan mendengar, melangkah bersama dalam satu doa dan tujuan.",
    ig: "@naufal.ard",
    initials: "NA"
  },
  {
    name: "Clarissa Putri",
    role: "Wakil Ketua Angkatan",
    tag: "Co-Leader",
    quote: "Kekuatan angkatan lahir dari rasa saling percaya di setiap situasi.",
    ig: "@clarissaptr",
    initials: "CP"
  },
  {
    name: "Davin Mahardika",
    role: "Sekretaris Umum",
    tag: "Secretary",
    quote: "Merapikan setiap jejak langkah agar cerita kita tercatat utuh.",
    ig: "@davin.mhrd",
    initials: "DM"
  },
  {
    name: "Keisha Salsabila",
    role: "Bendahara Umum",
    tag: "Treasurer",
    quote: "Transparansi dan amanah adalah fondasi keberlanjutan setiap program.",
    ig: "@keishasls",
    initials: "KS"
  }
];

const MEMBERS_DATA = [
  { name: "Naufal Ardiansyah", nickname: "Naufal", division: "Inti", role: "Ketua Angkatan", city: "Pontianak", ig: "@naufal.ard", quote: "Bersama ORACIÓN, setiap tantangan terasa lebih ringan." },
  { name: "Clarissa Putri", nickname: "Rissa", division: "Inti", role: "Wakil Ketua", city: "Singkawang", ig: "@clarissaptr", quote: "Tumbuh bersama dalam harmoni dan saling menguatkan." },
  { name: "Davin Mahardika", nickname: "Davin", division: "Inti", role: "Sekretaris", city: "Pontianak", ig: "@davin.mhrd", quote: "Detail kecil hari ini adalah kenangan besar esok hari." },
  { name: "Keisha Salsabila", nickname: "Kei", division: "Inti", role: "Bendahara", city: "Mempawah", ig: "@keishasls", quote: "Terstruktur, jujur, dan selalu siap mendukung teman." },
  { name: "Raka Pratama", nickname: "Raka", division: "Riset & Teknologi", role: "Koordinator Ristek", city: "Pontianak", ig: "@rakapratama.dev", quote: "Menghubungkan ide menjadi solusi nyata layaknya jalur sirkuit." },
  { name: "Alya Azzahra", nickname: "Alya", division: "Riset & Teknologi", role: "UI/UX & Frontend", city: "Ketapang", ig: "@alya.ui", quote: "Desain yang baik selalu dimulai dari empati." },
  { name: "Fajar Nugroho", nickname: "Fajar", division: "Riset & Teknologi", role: "Sistem & Data", city: "Sintang", ig: "@fajarnugroho", quote: "Logika boleh dingin, tapi pertemanan harus selalu hangat." },
  { name: "Nadia Kusuma", nickname: "Nadia", division: "Kreatif & Media", role: "Koordinator Kreatif", city: "Pontianak", ig: "@nadiaksm", quote: "Menangkap cahaya dan cerita terbaik dari setiap momen angkatan." },
  { name: "Bima Sakti", nickname: "Bima", division: "Kreatif & Media", role: "Visual & Motion", city: "Sambas", ig: "@bimasakti.vis", quote: "Setiap frame punya nyawa ketika dibuat sepenuh hati." },
  { name: "Tasya Ramadhani", nickname: "Tasya", division: "Kreatif & Media", role: "Konten & Publikasi", city: "Pontianak", ig: "@tasyarmdh", quote: "Merangkai kata agar pesan kebaikan sampai ke semua." },
  { name: "Zaki Alfarizi", nickname: "Zaki", division: "Relasi & Acara", role: "Koordinator Acara", city: "Kubu Raya", ig: "@zakialf", quote: "Tidak ada jarak yang terlalu jauh jika kita duduk melingkar." },
  { name: "Salsa Nabila", nickname: "Salsa", division: "Relasi & Acara", role: "Humas & Kemitraan", city: "Pontianak", ig: "@salsanbl", quote: "Membuka pintu kolaborasi dengan senyum dan ketulusan." },
  { name: "Ilham Saputra", nickname: "Ilham", division: "Relasi & Acara", role: "Event Organizer", city: "Putussibau", ig: "@ilhamsptr", quote: "Malam keakraban terbaik selalu lahir dari spontanitas." },
  { name: "Gita Permata", nickname: "Gita", division: "Logistik & Kesejahteraan", role: "Koordinator Logistik", city: "Pontianak", ig: "@gitaprmt", quote: "Memastikan semua kebutuhan aman di balik layar." },
  { name: "Rizky Ramadhan", nickname: "Kiki", division: "Logistik & Kesejahteraan", role: "Perlengkapan", city: "Sanggau", ig: "@rizkyrmdh", quote: "Siap sedia kapan pun angkatan membutuhkan." },
  { name: "Putri Maharani", nickname: "Putri", division: "Logistik & Kesejahteraan", role: "Kesejahteraan Anggota", city: "Pontianak", ig: "@putrimhrn", quote: "Saling peduli adalah bahasa paling sederhana dari keluarga." }
];

const GALLERY_DATA = [
  {
    title: "Malam Pengukuhan ORACIÓN",
    date: "14 September 2025",
    category: "Kebersamaan",
    desc: "Momen pertama kalinya nama dan lambang ORACIÓN resmi diperkenalkan di hadapan seluruh anggota angkatan.",
    gradient: "from-[#094B87] via-[#1B75C4] to-[#7EC3F7]",
    icon: "sparkles"
  },
  {
    title: "Workshop & Hackathon Internal",
    date: "22 Oktober 2025",
    category: "Teknologi",
    desc: "Sesi kolaborasi lintas divisi membangun proyek digital perdana bersama tim Riset & Teknologi.",
    gradient: "from-[#06315B] via-[#0E5AA0] to-[#5BB5F5]",
    icon: "cpu"
  },
  {
    title: "Doa Bersama & Bakti Sosial",
    date: "18 November 2025",
    category: "Spiritual & Sosial",
    desc: "Wujud nyata filosofi tangan berdoa ORACIÓN melalui aksi berbagi dan refleksi bersama.",
    gradient: "from-[#1565B0] via-[#4AA8F0] to-[#BAE3FF]",
    icon: "heart-handshake"
  },
  {
    title: "Makrab Langit Biru",
    date: "12 Desember 2025",
    category: "Keakraban",
    desc: "Api unggun, akustik malam, dan obrolan hangat yang mempererat ikatan persaudaraan tanpa sekat.",
    gradient: "from-[#083E73] via-[#2684D4] to-[#98D2FA]",
    icon: "flame"
  },
  {
    title: "Pekan Olahraga & E-Sport",
    date: "24 Januari 2026",
    category: "Sportivitas",
    desc: "Sorak sorai supporter dan kekompakan tim dalam turnamen persahabatan antar divisi.",
    gradient: "from-[#0B5394] via-[#3D9AE8] to-[#CBE8FF]",
    icon: "trophy"
  },
  {
    title: "Rapat Kerja Tengah Tahun",
    date: "08 Februari 2026",
    category: "Organisasi",
    desc: "Evaluasi perjalanan setengah periode dan penyusunan langkah strategis untuk agenda berikutnya.",
    gradient: "from-[#06315B] via-[#186CB8] to-[#84C7F8]",
    icon: "compass"
  }
];

const DEFAULT_MENFESS = [
  {
    id: 1,
    sender: "Pengagum Rahasia",
    recipient: "Seluruh Keluarga ORACIÓN",
    message: "Terima kasih sudah jadi rumah kedua yang selalu suportif di tengah padatnya tugas dan praktikum. Sehat-sehat terus semuanya!",
    time: "2 jam lalu",
    likes: 18
  },
  {
    id: 2,
    sender: "Anak Ristek",
    recipient: "Pengurus Inti & Kreatif",
    message: "Keren banget konsep logo dan kebersamaan kita tahun ini. Semoga kekompakan ORACIÓN bertahan sampai lulus nanti!",
    time: "5 jam lalu",
    likes: 14
  },
  {
    id: 3,
    sender: "Anonim",
    recipient: "Teman-teman Pejuang Semester",
    message: "Jangan lupa istirahat dan jaga kesehatan. Kalau capek, ingat kita melangkah bareng di sini. Semangat!",
    time: "1 hari lalu",
    likes: 23
  }
];