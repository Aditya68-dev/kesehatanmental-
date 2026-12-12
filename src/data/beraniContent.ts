export interface MentalHealthTip {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  steps: string[];
}

export interface InfoTopic {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export interface ProgramStep {
  id: string;
  day: string;
  title: string;
  description: string;
}

export interface HelpResource {
  id: string;
  name: string;
  contact: string;
  hours: string;
  description: string;
  href?: string;
}

export const MENTAL_HEALTH_TIPS: MentalHealthTip[] = [
  {
    id: 'tips-kesehatan-mental',
    title: 'Tips Menjaga Kesehatan Mental',
    category: 'Kebiasaan Harian',
    readTime: '3 menit baca',
    summary:
      'Kesehatan mental dibangun dari kebiasaan-kebiasaan kecil yang konsisten, bukan perubahan besar dalam semalam.',
    steps: [
      'Berikan jeda 5 menit tanpa layar setiap dua jam untuk menenangkan pikiran.',
      'Akui perasaanmu hari ini tanpa menghakimi diri sendiri.',
      'Minum segelas air dan tarik napas perlahan saat mulai merasa kewalahan.',
      'Hubungi satu orang yang kamu percaya sekadar untuk menyapa.',
    ],
  },
  {
    id: 'jeda-napas',
    title: 'Jeda 5 Menit di Tengah Kesibukan',
    category: 'Relaksasi',
    readTime: '2 menit baca',
    summary:
      'Memberi sinyal aman pada sistem saraf membantu menurunkan ketegangan fisik dan emosional dengan cepat.',
    steps: [
      'Duduk dengan punggung tegak namun bahu tetap rileks.',
      'Tarik napas lewat hidung selama 4 hitungan.',
      'Tahan lembut 4 hitungan, lalu hembuskan perlahan 4 hitungan.',
    ],
  },
  {
    id: 'batasan-sehat',
    title: 'Belajar Berkata Tidak dengan Lembut',
    category: 'Batasan Diri',
    readTime: '4 menit baca',
    summary:
      'Menjaga energi emosional berarti berani menentukan kapan kamu perlu beristirahat.',
    steps: [
      'Gunakan kalimat sederhana seperti: "Aku butuh waktu untuk memikirkan ini dulu."',
      'Ingat bahwa menolak permintaan bukan berarti menolak orangnya.',
      'Prioritaskan istirahat saat tubuh mulai memberi tanda lelah.',
    ],
  },
];

export const INFO_TOPICS: InfoTopic[] = [
  {
    id: 'stres-burnout',
    title: 'Mengenal Stres & Burnout',
    summary: 'Bedakan kelelahan biasa dengan kelelahan emosional berkepanjangan.',
    detail:
      'Burnout ditandai rasa lelah yang tidak hilang meski sudah tidur, mudah sinis, dan menurunnya motivasi. Langkah pertama pemulihan adalah mengakui bahwa kamu butuh ruang istirahat.',
  },
  {
    id: 'kecemasan',
    title: 'Memahami Rasa Cemas',
    summary: 'Mengapa pikiran sering membesar-besarkan kekhawatiran saat lelah.',
    detail:
      'Kecemasan adalah sinyal kewaspadaan alami tubuh. Teknik grounding 5-4-3-2-1 membantu mengembalikan perhatianmu ke momen saat ini.',
  },
  {
    id: 'kapan-cari-bantuan',
    title: 'Kapan Sebaiknya Bicara ke Profesional?',
    summary: 'Tanda-tanda kamu layak didampingi psikolog atau konselor.',
    detail:
      'Jika perasaan sedih, cemas, atau hampa mengganggu tidur, makan, atau aktivitas harian selama lebih dari dua minggu, berbicara dengan tenaga profesional adalah langkah yang sangat bijak.',
  },
];

export const PROGRAM_STEPS: ProgramStep[] = [
  {
    id: 'hari-1',
    day: 'Hari 1',
    title: 'Kenali Perasaan Tanpa Menghakimi',
    description: 'Luangkan 3 menit untuk menamai emosi yang paling terasa hari ini.',
  },
  {
    id: 'hari-2',
    day: 'Hari 2',
    title: 'Latihan Napas Tenang 4-4-4',
    description: 'Lakukan 4 siklus napas pelan sebelum memulai aktivitas utama.',
  },
  {
    id: 'hari-3',
    day: 'Hari 3',
    title: 'Kurangi Paparan Berita Berat',
    description: 'Beri jeda media sosial selama 2 jam sebelum tidur malam.',
  },
  {
    id: 'hari-4',
    day: 'Hari 4',
    title: 'Satu Hal yang Disyukuri',
    description: 'Catat satu momen kecil yang membuatmu merasa cukup hari ini.',
  },
];

export const HELP_RESOURCES: HelpResource[] = [
  {
    id: 'sejiwa',
    name: 'Layanan Konseling SEJIWA (Kemenkes & HIMPSI)',
    contact: '119 ext. 8',
    hours: 'Layanan Nasional',
    description: 'Dukungan psikologis awal dan konseling kesehatan jiwa resmi di Indonesia.',
    href: 'tel:119',
  },
  {
    id: 'halo-kemenkes',
    name: 'Halo Kemenkes',
    contact: '1500-567',
    hours: '24 Jam',
    description: 'Informasi layanan kesehatan dan rujukan fasilitas kesehatan terdekat.',
    href: 'tel:1500567',
  },
  {
    id: 'puskesmas',
    name: 'Poli Jiwa / Psikolog Puskesmas Terdekat',
    contact: 'Faskes Tingkat 1 (BPJS)',
    hours: 'Jam Kerja Puskesmas',
    description: 'Akses konseling psikologis terjangkau atau gratis melalui fasilitas kesehatan setempat.',
  },
];

export const DAILY_REMINDERS = [
  {
    id: 'rem-1',
    title: 'Pengingat Lembut Hari Ini',
    body: 'Tidak apa-apa berjalan pelan. Langkah kecil tetap membawamu maju.',
    time: 'Baru saja',
  },
  {
    id: 'rem-2',
    title: 'Waktunya Minum & Tarik Napas',
    body: 'Lepaskan bahumu sejenak dan hembuskan napas panjang.',
    time: 'Pagi ini',
  },
];
