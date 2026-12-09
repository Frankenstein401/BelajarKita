export interface SeedTryoutOption {
  label: string;
  text: string;
  isCorrect: boolean;
}

export interface SeedTryoutQuestion {
  questionText: string;
  imageUrl?: string;
  difficultyWeight: number;
  orderIndex: number;
  explanationText: string;
  options: SeedTryoutOption[];
}

export interface SeedTryoutSubtest {
  subtestName: string;
  durationMinutes: number;
  orderIndex: number;
  questions: SeedTryoutQuestion[];
}

export interface SeedTryoutPackage {
  programSlug: string;
  title: string;
  description: string;
  totalDurationMinutes: number;
  isFree: boolean;
  subtests: SeedTryoutSubtest[];
}

export const LEARNING_PROGRAMS_SEED = [
  {
    name: 'UTBK-SNBT 2026',
    slug: 'utbk-snbt-2026',
    description:
      'Simulasi Tes Potensi Skolastik (TPS) dan Tes Literasi seleksi masuk Perguruan Tinggi Negeri dengan pembobotan tingkat kesulitan butir soal dan pembahasan terstruktur.',
    isActive: true,
  },
  {
    name: 'Ujian Mandiri PTN & TKA SMA',
    slug: 'ujian-mandiri-tka-sma',
    description:
      'Latihan pendalaman Tes Kemampuan Akademik (TKA) Matematika Tingkat Lanjut, Fisika, Kimia, Biologi, dan Ekonomi untuk seleksi mandiri PTN seperti SIMAK UI, UTUL UGM, dan SM ITB.',
    isActive: true,
  },
  {
    name: 'Olimpiade Sains Nasional (OSN)',
    slug: 'olimpiade-sains-nasional',
    description:
      'Paket seleksi berjenjang tingkat Kabupaten/Kota hingga Provinsi untuk menguji ketajaman algoritmika, pemrograman kompetitif, kombinatorika, dan matematika diskrit.',
    isActive: true,
  },
];

export const TRYOUT_PACKAGES_SEED: SeedTryoutPackage[] = [
  // =========================================================================
  // PAKET 1: UTBK-SNBT #1 (GRATIS, 60 MENIT)
  // =========================================================================
  {
    programSlug: 'utbk-snbt-2026',
    title: 'Tryout Akbar UTBK-SNBT 2026 #1: TPS Penalaran & Kuantitatif',
    description:
      'Simulasi terbuka untuk mengukur kesiapan dasar Tes Potensi Skolastik pada subtes Penalaran Umum dan Pengetahuan Kuantitatif lengkap dengan analisis langkah penyelesaian.',
    totalDurationMinutes: 60,
    isFree: true,
    subtests: [
      {
        subtestName: 'Penalaran Umum (PU)',
        durationMinutes: 30,
        orderIndex: 1,
        questions: [
          {
            questionText:
              'Semua peserta yang lolos seleksi tahap kedua wajib menyerahkan portofolio riset orisinal. Sebagian anggota ekstrakurikuler karya ilmiah di SMAN 4 lolos seleksi tahap kedua. Simpulan manakah yang PASTI BENAR?',
            imageUrl: '/diagrams/silogisme-diagram-venn.svg',
            difficultyWeight: 1.2,
            orderIndex: 1,
            explanationText:
              'Misalkan L = lolos tahap kedua, P = wajib menyerahkan portofolio riset, dan K = anggota karya ilmiah SMAN 4. Premis 1 menyatakan L berada seluruhnya di dalam P (Semua L adalah P). Premis 2 menyatakan K beririsan dengan L (Sebagian K adalah L). Karena seluruh L merupakan bagian dari P, irisan K dan L otomatis berada di dalam P. Jadi, sebagian anggota ekstrakurikuler karya ilmiah di SMAN 4 wajib menyerahkan portofolio riset orisinal.',
            options: [
              {
                label: 'A',
                text: 'Semua anggota ekstrakurikuler karya ilmiah di SMAN 4 wajib menyerahkan portofolio riset orisinal.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Sebagian anggota ekstrakurikuler karya ilmiah di SMAN 4 wajib menyerahkan portofolio riset orisinal.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Sebagian peserta yang menyerahkan portofolio riset tidak lolos seleksi tahap pertama.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Tidak ada anggota ekstrakurikuler lain di SMAN 4 yang lolos seleksi tahap kedua.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Semua siswa yang menyerahkan portofolio riset berasal dari ekstrakurikuler karya ilmiah.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Jika kelembapan gudang penyimpanan melebihi batas aman dan karung tidak dilapisi plastik kedap udara, maka biji kopi mengalami kontaminasi jamur. Hasil inspeksi akhir pekan menunjukkan bahwa biji kopi di gudang TIDAK mengalami kontaminasi jamur. Simpulan yang sah secara logika adalah...',
            imageUrl: '/diagrams/logika-tabel-kebenaran.svg',
            difficultyWeight: 1.5,
            orderIndex: 2,
            explanationText:
              'Bentuk premis adalah (P ^ Q) -> R, dengan P = kelembapan melebihi batas aman, Q = karung tidak dilapisi plastik kedap udara, dan R = biji kopi terkontaminasi jamur. Fakta menunjukkan ~R. Dengan Modus Tollens dan Hukum De Morgan diperoleh ~(P ^ Q) === ~P v ~Q, yaitu: kelembapan gudang tidak melebihi batas aman ATAU karung telah dilapisi plastik kedap udara.',
            options: [
              {
                label: 'A',
                text: 'Kelembapan gudang tidak melebihi batas aman dan karung telah dilapisi plastik kedap udara.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Kelembapan gudang melebihi batas aman, tetapi biji kopi sudah disangrai terlebih dahulu.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Kelembapan gudang tidak melebihi batas aman atau karung telah dilapisi plastik kedap udara.',
                isCorrect: true,
              },
              {
                label: 'D',
                text: 'Jika karung dilapisi plastik kedap udara, maka kelembapan gudang pasti rendah.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Tidak dapat ditarik simpulan karena suhu gudang tidak disebutkan.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Dinas Perhubungan Kota X mencatat bahwa angka kecelakaan lalu lintas di persimpangan utama turun sebesar 32 persen dalam tiga bulan setelah pemasangan kamera tilang elektronik. Kepala dinas menyimpulkan bahwa pemasangan kamera tilang elektronik merupakan faktor utama yang berhasil menekan angka kecelakaan di persimpangan tersebut. Manakah fakta berikut yang, jika benar, PALING MEMPERLEMAH simpulan kepala dinas?',
            difficultyWeight: 1.7,
            orderIndex: 3,
            explanationText:
              'Untuk memperlemah klaim kausalitas (kamera tilang menyebabkan kecelakaan turun), kita mencari variabel pengganggu/penyebab alternatif yang terjadi bersamaan. Jika tepat tiga bulan lalu seluruh kendaraan truk angkutan berat dialihkan ke jalan tol lingkar luar yang baru diresmikan, maka penurunan kecelakaan di persimpangan kota sangat mungkin disebabkan oleh berkurangnya lalu lintas kendaraan berat, bukan semata oleh kamera tilang.',
            options: [
              {
                label: 'A',
                text: 'Biaya pemeliharaan tahunan kamera tilang elektronik cukup tinggi bagi anggaran kota.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Sebagian pengendara sepeda motor mengaku lebih berhati-hati saat mendekati garis henti.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Dua kota tetangga juga berencana memasang kamera serupa pada tahun anggaran mendatang.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Tepat tiga bulan lalu, seluruh arus truk logistik dialihkan dari persimpangan tersebut ke jalan tol lingkar luar yang baru beroperasi.',
                isCorrect: true,
              },
              {
                label: 'E',
                text: 'Kamera tilang elektronik tersebut mampu merekam pelat nomor kendaraan pada malam hari.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Perhatikan barisan bilangan berikut: 3, 20, 7, 17, 15, 14, 31, p, q. Nilai dari p + q yang tepat untuk melanjutkan keteraturan barisan tersebut adalah...',
            difficultyWeight: 1.4,
            orderIndex: 4,
            explanationText:
              'Barisan naik-turun terdiri atas dua larik selang-seling. Larik suku ganjil (U1, U3, U5, U7, U9): 3, 7, 15, 31, q memiliki selisih +4, +8, +16, sehingga suku berikutnya bertambah +32 menghasilkan q = 31 + 32 = 63. Larik suku genap (U2, U4, U6, U8): 20, 17, 14, p memiliki selisih konstan -3, sehingga p = 14 - 3 = 11. Maka p + q = 11 + 63 = 74.',
            options: [
              { label: 'A', text: '58', isCorrect: false },
              { label: 'B', text: '68', isCorrect: false },
              { label: 'C', text: '72', isCorrect: false },
              { label: 'D', text: '74', isCorrect: true },
              { label: 'E', text: '78', isCorrect: false },
            ],
          },
          {
            questionText:
              'Sebuah kedai sangrai mencampur biji kopi Arabika dan Robusta dengan perbandingan massa 3 : 5. Ketika ke dalam wadah ditambahkan 6 kg biji kopi Arabika murni, perbandingan massa Arabika terhadap Robusta berubah menjadi 9 : 10. Berapakah total massa campuran kopi mula-mula sebelum penambahan?',
            difficultyWeight: 1.6,
            orderIndex: 5,
            explanationText:
              'Misalkan massa awal Arabika = 3k kg dan Robusta = 5k kg (total awal = 8k kg). Setelah ditambah 6 kg Arabika, berlaku (3k + 6) / (5k) = 9 / 10. Kalikan silang: 10(3k + 6) = 9(5k) -> 30k + 60 = 45k -> 15k = 60 -> k = 4. Maka total massa campuran mula-mula adalah 8k = 8 * 4 = 32 kg.',
            options: [
              { label: 'A', text: '24 kg', isCorrect: false },
              { label: 'B', text: '32 kg', isCorrect: true },
              { label: 'C', text: '38 kg', isCorrect: false },
              { label: 'D', text: '40 kg', isCorrect: false },
              { label: 'E', text: '48 kg', isCorrect: false },
            ],
          },
        ],
      },
      {
        subtestName: 'Pengetahuan Kuantitatif (PK)',
        durationMinutes: 30,
        orderIndex: 2,
        questions: [
          {
            questionText:
              'Jika pasangan bilangan real (x, y) memenuhi sistem persamaan linear 2x + 3y = 19 dan x - y = 2, maka nilai dari x^2 + y^2 adalah...',
            difficultyWeight: 1.3,
            orderIndex: 1,
            explanationText:
              'Dari persamaan kedua diperoleh x = y + 2. Substitusikan ke persamaan pertama: 2(y + 2) + 3y = 19 -> 2y + 4 + 3y = 19 -> 5y = 15 -> y = 3. Maka x = 3 + 2 = 5. Nilai x^2 + y^2 = 5^2 + 3^2 = 25 + 9 = 34.',
            options: [
              { label: 'A', text: '26', isCorrect: false },
              { label: 'B', text: '29', isCorrect: false },
              { label: 'C', text: '34', isCorrect: true },
              { label: 'D', text: '38', isCorrect: false },
              { label: 'E', text: '41', isCorrect: false },
            ],
          },
          {
            questionText:
              'Diketahui fungsi f memenuhi persamaan f(x - 2) = 3x + 4 untuk setiap bilangan real x, serta fungsi g(x) = 2x - 1. Nilai dari komposisi (f o g)(3) adalah...',
            difficultyWeight: 1.4,
            orderIndex: 2,
            explanationText:
              'Hitung terlebih dahulu nilai fungsi bagian dalam: g(3) = 2(3) - 1 = 5. Selanjutnya kita mencari nilai f(5) dari hubungan f(x - 2) = 3x + 4. Agar isi di dalam kurung bernilai 5, pilih x - 2 = 5 sehingga x = 7. Substitusikan x = 7 ke ruas kanan: f(5) = 3(7) + 4 = 25.',
            options: [
              { label: 'A', text: '13', isCorrect: false },
              { label: 'B', text: '19', isCorrect: false },
              { label: 'C', text: '22', isCorrect: false },
              { label: 'D', text: '25', isCorrect: true },
              { label: 'E', text: '28', isCorrect: false },
            ],
          },
          {
            questionText:
              'Pada segitiga ABC, titik D terletak pada sisi AB dan titik E terletak pada sisi AC sedemikian sehingga ruas garis DE sejajar dengan BC. Diketahui panjang AD = 6 cm, DB = 3 cm, dan luas segitiga ADE adalah 24 cm^2. Berapakah luas daerah trapesium BDEC?',
            imageUrl: '/diagrams/geometri-kesebangunan.svg',
            difficultyWeight: 1.6,
            orderIndex: 3,
            explanationText:
              'Panjang sisi utuh AB = AD + DB = 6 + 3 = 9 cm. Karena DE sejajar BC, segitiga ADE sebangun dengan segitiga ABC dengan rasio sisi k = AD / AB = 6 / 9 = 2/3. Perbandingan luas adalah kuadrat rasio sisi: Luas(ADE) / Luas(ABC) = (2/3)^2 = 4/9. Karena 4 bagian setara dengan 24 cm^2 (1 bagian = 6 cm^2), maka luas trapesium BDEC yang mewakili 9 - 4 = 5 bagian adalah 5 * 6 = 30 cm^2.',
            options: [
              { label: 'A', text: '27 cm^2', isCorrect: false },
              { label: 'B', text: '30 cm^2', isCorrect: true },
              { label: 'C', text: '36 cm^2', isCorrect: false },
              { label: 'D', text: '42 cm^2', isCorrect: false },
              { label: 'E', text: '54 cm^2', isCorrect: false },
            ],
          },
          {
            questionText:
              'Diketahui bilangan real a memenuhi selang -1 < a < 0. Manakah hubungan yang benar antara kuantitas P dan Q berikut berdasarkan informasi yang diberikan?\nP = a^2 - a\nQ = a^3 + 1',
            difficultyWeight: 1.9,
            orderIndex: 4,
            explanationText:
              'Uji dua nilai pecahan negatif berbeda di dalam interval (-1, 0). Pertama, pilih a = -0,5: diperoleh P = (-0,5)^2 - (-0,5) = 0,25 + 0,50 = 0,75, sedangkan Q = (-0,5)^3 + 1 = -0,125 + 1 = 0,875 (di sini P < Q). Kedua, pilih a = -0,9 (mendekati -1): diperoleh P = (-0,9)^2 - (-0,9) = 0,81 + 0,90 = 1,71, sedangkan Q = (-0,9)^3 + 1 = -0,729 + 1 = 0,271 (di sini P > Q). Karena tanda ketaksamaan berubah tergantung nilai a di dalam interval, hubungan antara P dan Q tidak dapat ditentukan secara tunggal.',
            options: [
              { label: 'A', text: 'Kuantitas P lebih besar daripada Q.', isCorrect: false },
              { label: 'B', text: 'Kuantitas Q lebih besar daripada P.', isCorrect: false },
              { label: 'C', text: 'Kuantitas P sama dengan Q.', isCorrect: false },
              { label: 'D', text: 'P + Q selalu bernilai negatif.', isCorrect: false },
              {
                label: 'E',
                text: 'Informasi yang diberikan tidak cukup untuk memutuskan hubungan tunggal antara P dan Q.',
                isCorrect: true,
              },
            ],
          },
          {
            questionText:
              'Berapakah rata-rata hitung dari tiga bilangan real p, q, dan r?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) p + q = 15\n(2) r - 3 = 6',
            difficultyWeight: 1.5,
            orderIndex: 5,
            explanationText:
              'Rata-rata ketiganya adalah (p + q + r) / 3. Uji Pernyataan (1) saja: diketahui p + q = 15, tetapi nilai r tidak diketahui sehingga belum cukup. Uji Pernyataan (2) saja: diketahui r = 9, tetapi jumlah p + q tidak diketahui sehingga belum cukup. Gabungkan Pernyataan (1) dan (2): p + q + r = 15 + 9 = 24, sehingga rata-ratanya tunggal dan pasti yaitu 24 / 3 = 8. Jadi, DUA pernyataan bersama-sama cukup, tetapi SATU pernyataan saja tidak cukup.',
            options: [
              {
                label: 'A',
                text: 'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup.',
                isCorrect: true,
              },
              {
                label: 'D',
                text: 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.',
                isCorrect: false,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PAKET 2: UTBK-SNBT #2 (PREMIUM, 55 MENIT)
  // =========================================================================
  {
    programSlug: 'utbk-snbt-2026',
    title: 'Tryout Intensif UTBK-SNBT #2: Literasi Indonesia & Bahasa Inggris',
    description:
      'Latihan wacana panjang setara ujian asli untuk menguji ketajaman evaluasi argumen ilmiah, sintesis antarteks, kosakata akademik kontekstual, dan analisis sikap penulis.',
    totalDurationMinutes: 55,
    isFree: false,
    subtests: [
      {
        subtestName: 'Literasi Bahasa Indonesia',
        durationMinutes: 25,
        orderIndex: 1,
        questions: [
          {
            questionText:
              'Bacalah teks berikut!\n"Ekosistem hutan mangrove pesisir dikenal sebagai penyimpan karbon biru (blue carbon) yang sangat efisien. Berbeda dengan hutan hujan daratan yang menyimpan sebagian besar karbonnya pada biomassa batang pohon di atas tanah, hingga 75 persen cadangan karbon hutan mangrove justru terkunci di dalam lapisan sedimen lumpur anaerob di bawah akar. Kondisi lumpur yang miskin oksigen memperlambat laju pembusukan serasah organik oleh mikroba hingga berabad-abad. Namun, ketika lahan mangrove dikeringkan untuk alih fungsi tambak intensif, paparan oksigen langsung mengaktifkan bakteri pengurai yang melepaskan cadangan karbon purba tersebut kembali ke atmosfer sebagai gas rumah kaca."\n\nGagasan utama paragraf di atas adalah...',
            difficultyWeight: 1.3,
            orderIndex: 1,
            explanationText:
              'Paragraf menjelaskan mengapa ekosistem mangrove mampu menyimpan cadangan karbon biru dalam sedimen lumpur anaerob secara efektif serta risiko pelepasan karbon tersebut apabila sedimennya terekspos oksigen akibat alih fungsi lahan. Opsi B merangkum mekanisme penyimpanan karbon sedimen mangrove sekaligus dampak kerusakannya secara utuh.',
            options: [
              {
                label: 'A',
                text: 'Perbedaan anatomi batang pohon hutan hujan daratan dengan akar napas hutan mangrove.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Mekanisme penyimpanan karbon biru di sedimen anaerob mangrove dan risiko pelepasannya saat lahan dialihfungsikan.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Keuntungan ekonomi budi daya tambak intensif di wilayah pesisir kepulauan Indonesia.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Ketidakmampuan hutan hujan daratan dalam menyerap emisi gas rumah kaca industri.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Klasifikasi spesies bakteri pengurai yang hidup di perairan payau tropis.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Berdasarkan teks tentang ekosistem karbon biru mangrove pada soal sebelumnya, simpulan tersirat yang PALING TEPAT adalah...',
            difficultyWeight: 1.5,
            orderIndex: 2,
            explanationText:
              'Teks menyebutkan bahwa 75% karbon tersimpan di sedimen lumpur anaerob dan langsung terlepas ketika lahan dikeringkan/terpapar oksigen. Artinya, menjaga keutuhan kondisi basah (hidrologi) tanah sedimen mangrove sama krusialnya dengan menjaga tegakan pohonnya dalam mencegah emisi karbon.',
            options: [
              {
                label: 'A',
                text: 'Hutan hujan daratan tidak perlu dilindungi karena kapasitas simpan karbonnya nol.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Seluruh tambak perikanan di Indonesia wajib ditutup tanpa terkecuali.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Perlindungan hidrologi lumpur sedimen mangrove sangat menentukan keberhasilan pencegahan pelepasan emisi karbon biru.',
                isCorrect: true,
              },
              {
                label: 'D',
                text: 'Mikroba di sedimen mangrove bekerja jauh lebih cepat ketika kadar oksigen di lumpur mendekati nol.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Penanaman bibit mangrove di tanah kering dataran tinggi akan mengunci karbon lebih banyak daripada di pesisir.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Tim peneliti ergonomi visual mengemukakan argumen: "Pekerja desain grafis yang menerapkan aturan istirahat mata 20-20-20 (setiap 20 menit menatap objek sejauh 20 kaki selama 20 detik) melaporkan penurunan keluhan mata kering sebesar 45 persen dibandingkan kelompok yang bekerja dua jam tanpa jeda. Hal ini menunjukkan bahwa relaksasi berkala otot siliaris dan frekuensi kedipan saat jeda efektif mencegah kelelahan visual digital."\n\nPernyataan manakah yang PALING MEMPERKUAT argumen tim peneliti tersebut?',
            imageUrl: '/diagrams/wacana-struktur-argumen.svg',
            difficultyWeight: 1.6,
            orderIndex: 3,
            explanationText:
              'Argumen peneliti menghubungkan praktik jeda 20-20-20 dengan mekanisme frekuensi kedipan serta relaksasi otot mata pada kondisi variabel lain terkendali. Bukti bahwa kedua kelompok bekerja di ruangan dengan tingkat kelembapan udara, kecerahan layar, dan durasi kerja total yang identik serta pengukuran sensor menunjukkan frekuensi kedipan pulih signifikan saat jeda secara langsung mengonfirmasi mekanisme kausal dan menutup variabel pengganggu.',
            options: [
              {
                label: 'A',
                text: 'Harga kacamata pelindung radiasi layar semakin terjangkau oleh pekerja lepas.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Kedua kelompok diuji pada kecerahan layar dan kelembapan ruang yang identik, serta sensor rekam mata membuktikan laju kedipan meningkat dua kali lipat selama jeda 20 detik.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Sebagian pekerja desain grafis lebih menyukai layar monitor berukuran di atas 27 inci.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Kelompok yang menerapkan jeda 20-20-20 ternyata juga rutin memakai obat tetes mata buatan setiap jam.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Aturan 20-20-20 pertama kali diperkenalkan oleh dokter spesialis mata pada akhir dekade 1990-an.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Teks 1:\nTanaman sorgum memiliki perakaran dalam yang tahan terhadap cekaman kekeringan di lahan marginal Nusa Tenggara. Biji sorgum bebas gluten dengan indeks glikemik lebih rendah dibandingkan beras putih, menjadikannya kandidat diversifikasi pangan lokal yang menyehatkan.\n\nTeks 2:\nAdopsi sorgum oleh industri kuliner rumah tangga masih terkendala oleh terbatasnya mesin penyosoh kulit ari di tingkat desa. Tanpa penyosohan yang tepat, kandungan tanin pada lapisan luar biji sorgum meninggalkan rasa sepat yang kurang disukai konsumen perkotaan.\n\nHubungan isi antara Teks 1 dan Teks 2 yang paling tepat adalah...',
            difficultyWeight: 1.4,
            orderIndex: 4,
            explanationText:
              'Teks 1 menguraikan keunggulan agronomis dan gizi sorgum sebagai pangan alternatif, sedangkan Teks 2 menjelaskan hambatan teknologi pengolahan pascapanen yang membuat penerimaannya di tingkat konsumen masih terbatas.',
            options: [
              {
                label: 'A',
                text: 'Teks 2 membantah klaim kandungan gizi bebas gluten yang dikemukakan pada Teks 1.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Teks 1 memaparkan potensi keunggulan sorgum, sedangkan Teks 2 menguraikan kendala pengolahan pascapanen dalam adopsinya.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Teks 1 menyajikan dampak negatif penanaman sorgum, sedangkan Teks 2 memberikan solusi rekayasa genetika.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Kedua teks menyimpulkan bahwa sorgum tidak mungkin dikonsumsi oleh masyarakat perkotaan.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Teks 2 merupakan rincian tata cara budi daya perakaran sorgum yang disinggung pada Teks 1.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Laporan pembangkitan listrik Provinsi Z mencatat total produksi tahun 2024 sebesar 2.000 GWh (porsi panas bumi 25%, tenaga air 35%, dan termal fosil 40%). Pada tahun 2025, total produksi meningkat menjadi 3.000 GWh dengan porsi panas bumi 20%, tenaga air 45%, dan termal fosil 35%. Pernyataan manakah yang BENAR berdasarkan laporan tersebut?',
            difficultyWeight: 1.6,
            orderIndex: 5,
            explanationText:
              'Hitung produksi absolut panas bumi: tahun 2024 = 25% * 2.000 = 500 GWh; tahun 2025 = 20% * 3.000 = 600 GWh (naik 100 GWh meskipun persentase porsinya turun dari 25% ke 20%!). Cek energi terbarukan gabungan (panas bumi + air) tahun 2025 = 20% + 45% = 65% (> 50%). Cek termal fosil: 2024 = 40% * 2.000 = 800 GWh; 2025 = 35% * 3.000 = 1.050 GWh. Maka Opsi C benar.',
            options: [
              {
                label: 'A',
                text: 'Produksi listrik panas bumi dalam satuan GWh pada tahun 2025 lebih rendah daripada tahun 2024.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Produksi listrik termal fosil dalam satuan GWh menurun sebesar 5 persen pada tahun 2025.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Output listrik panas bumi tahun 2025 bertambah 100 GWh dibandingkan tahun 2024 meskipun pangsa persentasenya turun.',
                isCorrect: true,
              },
              {
                label: 'D',
                text: 'Pada tahun 2024, lebih dari dua pertiga listrik Provinsi Z berasal dari pembangkit termal fosil.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Kenaikan absolut produksi listrik tenaga air dari 2024 ke 2025 kurang dari 400 GWh.',
                isCorrect: false,
              },
            ],
          },
        ],
      },
      {
        subtestName: 'Literasi Bahasa Inggris',
        durationMinutes: 30,
        orderIndex: 2,
        questions: [
          {
            questionText:
              'Read the excerpt below:\n"While urban rooftop gardens cannot completely replace large-scale rural agricultural supply chains, empirical monitoring across dense metropolitan districts indicates that vegetated roofs measurably mitigate the urban heat-island effect, retain stormwater runoff, and shorten distribution routes for perishable leafy greens."\n\nWhat is the author\'s attitude toward urban rooftop gardens?',
            difficultyWeight: 1.4,
            orderIndex: 1,
            explanationText:
              'Klausa pembuka "While... cannot completely replace..." merupakan pengakuan realistis atas batasan skala (konsesi), sedangkan klausa induknya menegaskan manfaat terukur secara positif ("measurably mitigate... retain... shorten"). Sikap ini disebut balanced and supportive.',
            options: [
              {
                label: 'A',
                text: 'Skeptical and dismissive of their environmental impact.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Balanced and supportive of their practical ecological benefits.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Indifferent toward metropolitan food distribution challenges.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Hostile toward traditional rural farming communities.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Uncritically convinced that rooftop farms will eliminate rural agriculture.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Read the following paragraph:\n"Exposure to short-wavelength blue light from handheld screens late at night suppresses pineal melatonin secretion, thereby delaying circadian sleep onset. Adolescents appear particularly susceptible because their crystalline lenses transmit a higher fraction of blue wavelengths to retinal photoreceptors than adult lenses do."\n\nThe word "susceptible" in the second sentence is closest in meaning to...',
            difficultyWeight: 1.3,
            orderIndex: 2,
            explanationText:
              'Dalam konteks medis-biologis di atas, remaja dijelaskan lebih rentan/peka ("particularly susceptible") terhadap penekanan melatonin karena lensa mata mereka meneruskan fraksi cahaya biru lebih tinggi. Padanan kata paling tepat untuk "susceptible" adalah "vulnerable".',
            options: [
              { label: 'A', text: 'resistant', isCorrect: false },
              { label: 'B', text: 'indifferent', isCorrect: false },
              { label: 'C', text: 'vulnerable', isCorrect: true },
              { label: 'D', text: 'accustomed', isCorrect: false },
              { label: 'E', text: 'deliberate', isCorrect: false },
            ],
          },
          {
            questionText:
              'Read the passage below:\n"Until the late 1970s, marine biologists assumed that all complex ecosystems ultimately depended on solar energy captured by photosynthetic organisms near the ocean surface. The discovery of thriving giant tube-worm colonies around deep-sea hydrothermal vents, located more than two thousand meters below the sunlit zone, overturned this assumption. At these vents, symbiotic bacteria oxidize hydrogen sulfide erupting from the seafloor to synthesize organic compounds without a single photon of sunlight."\n\nWhat can be reasonably inferred from the passage?',
            difficultyWeight: 1.6,
            orderIndex: 3,
            explanationText:
              'Sebelum penemuan ventilasi hidrotermal akhir 1970-an, ilmuwan mengira semua ekosistem kompleks bergantung pada energi matahari (fotosintesis). Penemuan bakteri kemosintesis pengoksidasi hidrogen sulfida di kedalaman >2.000 meter membuktikan bahwa produksi senyawa organik primer dapat berlangsung melalui energi kimia anorganik tanpa cahaya matahari.',
            options: [
              {
                label: 'A',
                text: 'Giant tube worms swim to the ocean surface nightly to absorb solar radiation.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Primary organic production in nature is not exclusively reliant on solar photosynthesis.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Photosynthetic algae were completely extinct prior to the late 1970s.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Hydrothermal vents are found only in shallow coastal coral reefs.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Hydrogen sulfide is toxic to all microorganisms living on the ocean floor.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Read the online student forum thread below on digital note-taking versus handwriting in high school lectures:\n- Maya: "Typing notes on a tablet lets me capture every formula and diagram from fast-paced chemistry slides. Having searchable folders saved me hours during final exam review."\n- Omar: "Studies show that students who type verbatim often process concepts shallowly. Writing by hand forces you to summarize in your own words, which strengthens long-term recall."\n- Elena: "Omar makes a valid point about passive transcription, yet the medium itself is not the culprit. Using a stylus on a tablet or typing structured Cornell summaries still demands active paraphrasing while keeping Maya\'s searchability."\n\nHow does Elena respond to the discussion between Maya and Omar?',
            difficultyWeight: 1.6,
            orderIndex: 4,
            explanationText:
              'Elena mengakui poin Omar tentang bahaya menyalin pasif kata demi kata ("passive transcription"), namun menegaskan bahwa masalahnya terletak pada strategi merangkum aktif, bukan alatnya, sehingga menggabungkan keunggulan pemrosesan aktif Omar dan kemudahan pencarian digital Maya.',
            options: [
              {
                label: 'A',
                text: 'She agrees with Omar that tablets should be prohibited in all high school chemistry classes.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'She argues that verbatim typing produces stronger memory retention than paraphrasing.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'She bridges both views by emphasizing active summarization methods within digital tools.',
                isCorrect: true,
              },
              {
                label: 'D',
                text: 'She dismisses Maya\'s exam preparation habits as disorganized and ineffective.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'She claims that chemistry formulas cannot be recorded using paper notebooks.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Passage A:\nMycelium-based packaging is grown by binding agricultural husks with fungal root filaments inside reusable molds, then heat-drying the block to halt growth. Unlike expanded polystyrene foam, discarded mycelium blocks decompose naturally in garden soil within six weeks.\n\nPassage B:\nDespite its ecological appeal, mycelium foam absorbs ambient humidity far more readily than petroleum plastics. Without a plant-wax coating, prolonged storage in tropical warehouses can soften the cushioning structure and reduce its crush resistance during shipping.\n\nWhat is the relationship between Passage A and Passage B?',
            difficultyWeight: 1.5,
            orderIndex: 5,
            explanationText:
              'Passage A menjelaskan proses pembuatan dan keunggulan keteruraian hayati kemasan miselium dibandingkan styrofoam, sedangkan Passage B menyoroti keterbatasan teknis daya tahan kelembapannya di gudang beriklim tropis apabila tidak diberi lapisan pelindung.',
            options: [
              {
                label: 'A',
                text: 'Passage B provides historical background on how polystyrene foam was invented in Passage A.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Passage A introduces the manufacturing and environmental benefits of mycelium packaging, while Passage B highlights a practical durability limitation in humid climates.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Passage B proves that mycelium blocks take centuries to decompose in garden soil.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Both passages conclude that petroleum plastics are more biodegradable than fungal materials.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Passage A criticizes agricultural waste recycling, whereas Passage B advocates banning plant-wax coatings.',
                isCorrect: false,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PAKET 3: UTBK-SNBT #3 (GRATIS, 50 MENIT)
  // =========================================================================
  {
    programSlug: 'utbk-snbt-2026',
    title: 'Tryout Fokus UTBK-SNBT #3: PBM, PPU & Penalaran Matematika',
    description:
      'Uji ketelitian kaidah kebahasaan EYD V, analisis pola kalimat dan kriptografi PPU, serta ketangkasan memodelkan soal cerita kontekstual Penalaran Matematika.',
    totalDurationMinutes: 50,
    isFree: true,
    subtests: [
      {
        subtestName: 'PBM & PPU Kebahasaan',
        durationMinutes: 25,
        orderIndex: 1,
        questions: [
          {
            questionText:
              'Manakah di antara kalimat berikut yang SELURUH penulisan huruf kapital dan gabungan katanya telah mematuhi kaidah EYD Edisi V?',
            difficultyWeight: 1.3,
            orderIndex: 1,
            explanationText:
              'Evaluasi tiap kalimat: (A) salah pada "antar provinsi" (seharusnya "antarprovinsi") dan "Kerjasama" ("Kerja sama"); (B) benar: "Danau Singkarak" (geografi + nama diri = kapital), "kacang bogor" (nama jenis hayati = kecil), "ukiran Jepara" (karya budaya daerah = Jepara kapital), dan "bekerja sama" (hanya awalan ber- = pisah); (C) salah pada "menanda tangani" (konfiks meN-i wajib serangkai "menandatangani"); (D) salah pada "pasca panen" ("pascapanen"); (E) salah pada "Sekalipun" jika bermakna satu kali pun atau "di sampingkan" (pasif wajib serangkai "disampingkan").',
            options: [
              {
                label: 'A',
                text: 'Kerjasama antar provinsi di Pulau Kalimantan diperkuat melalui pembangunan jaringan kereta barang.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Koperasi di tepi Danau Singkarak itu bekerja sama memasarkan kacang bogor dan ukiran Jepara.',
                isCorrect: true,
              },
              {
                label: 'C',
                text: 'Gubernur yang baru dilantik itu menanda tangani berkas pertanggungjawaban anggaran pendidikan.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Teknologi penanganan pasca panen membantu petani gula jawa menjaga kualitas produksi.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Kepentingan keselamatan siswa di laboratorium tidak boleh di sampingkan oleh siapa pun.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Perhatikan kalimat tidak efektif berikut:\n"Bagi seluruh peserta olimpiade astronomi diwajibkan melakukan kalibrasi teleskop, pencatatan koordinat bintang, dan mengumpulkan lembar observasi sebelum pukul lima pagi."\n\nPerbaikan yang tepat agar kalimat tersebut memenuhi syarat kesepadanan subjek dan kesejajaran bentuk (paralelisme) adalah...',
            difficultyWeight: 1.4,
            orderIndex: 2,
            explanationText:
              'Kata depan "Bagi" di awal kalimat menghilangkan fungsi Subjek sebelum predikat pasif "diwajibkan", sehingga kata "Bagi" harus dihapus. Selain itu, perincian objek setelah verba "melakukan" terdiri atas nomina "kalibrasi...", nomina "pencatatan...", tetapi unsur ketiga berupa verba aktif "mengumpulkan...". Agar paralel sebagai nomina, ubah "mengumpulkan" menjadi "pengumpulan".',
            options: [
              {
                label: 'A',
                text: 'Menghapus kata "Bagi" dan mengubah kata "mengumpulkan" menjadi "pengumpulan".',
                isCorrect: true,
              },
              {
                label: 'B',
                text: 'Mengganti kata "Bagi" dengan "Kepada" dan mempertahankan kata "mengumpulkan".',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Mengubah "diwajibkan" menjadi "mewajibkan" tanpa menghapus kata "Bagi".',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Menambahkan kata "para" setelah "seluruh" dan mengubah "pencatatan" menjadi "mencatat".',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Memberi tanda koma setelah kata "astronomi" dan mengubah "kalibrasi" menjadi "mengkalibrasi".',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Manakah kalimat di bawah ini yang menggunakan tanda koma dan kosakata baku KBBI secara TEPAT?',
            difficultyWeight: 1.4,
            orderIndex: 3,
            explanationText:
              'Cek kata baku & koma: (A) salah pada "analisa" (baku: analisis) dan "resiko" (baku: risiko); (B) salah karena memakai koma sebelum "karena" saat induk mendahului anak kalimat serta kata "praktek" (baku: praktik); (C) salah pada "Namun demikian" (rancu) dan tanpa koma perincian 3 unsur; (D) benar: anak kalimat mendahului induk kalimat dipisah koma ("Ketika kelembapan udara meningkat,"), kata "memengaruhi", "kualitas", dan koma perincian "teh, kopi, dan kakao" semuanya baku; (E) salah pada "merubah" (baku: mengubah) dan "jadual" (baku: jadwal).',
            options: [
              {
                label: 'A',
                text: 'Berdasarkan hasil analisa laboratorium, kontaminasi timbal beresiko merusak jaringan saraf.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Siswa kelas dua belas mengikuti ujian praktek biologi, karena nilai praktikum masuk ke rapor akhir.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Namun demikian, ketersediaan pupuk urea, kompos dan dolomit masih mencukupi hingga akhir musim.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Ketika kelembapan udara meningkat drastis, jamur patogen dapat memengaruhi kualitas panen teh, kopi, dan kakao.',
                isCorrect: true,
              },
              {
                label: 'E',
                text: 'Panitia seleksi terpaksa merubah jadual wawancara peserta karena gangguan listrik regional.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Perhatikan kalimat berikut:\n"Sejak awal dekade ini, pusat vulkanologi nasional memantau aktivitas kegempaan gunung api bawah laut."\n\nKalimat manakah yang memiliki pola fungsi sintaksis SETARA dengan kalimat di atas?',
            difficultyWeight: 1.5,
            orderIndex: 4,
            explanationText:
              'Bedah pola kalimat soal: "Sejak awal dekade ini," = Keterangan (K); "pusat vulkanologi nasional" = Subjek (S); "memantau" = Predikat transitif aktif (P); "aktivitas kegempaan gunung api bawah laut" = Objek (O, dapat dipasifkan). Polanya K - S - P - O. Pada Opsi C: "Melalui satelit cuaca polar," (K) + "badan meteorologi" (S) + "memetakan" (P) + "pergerakan siklon tropis" (O) -> tepat K - S - P - O.',
            options: [
              {
                label: 'A',
                text: 'Para peneliti oseanografi menemukan spesies karang baru di perairan Maluku.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Pada musim kemarau panjang, permukaan air waduk irigasi menyusut tajam.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Melalui satelit cuaca polar, badan meteorologi memetakan pergerakan siklon tropis.',
                isCorrect: true,
              },
              {
                label: 'D',
                text: 'Di aula utama universitas diselenggarakan pameran inovasi robotika pelajar.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Temuan fosil purba tersebut menjadi bukti penting migrasi fauna prasejarah.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Dalam suatu bahasa hipotesis diketahui tiga kalimat berikut beserta artinya:\n- "kora vemi luno" berarti "peneliti senior menulis"\n- "dano vemi sira" berarti "asisten senior datang"\n- "dano tupo korazu" berarti "peneliti disapa asisten"\n\nJika kata "muda" dalam bahasa tersebut adalah "neva", maka terjemahan yang tepat untuk "asisten muda disapa peneliti" adalah...',
            difficultyWeight: 1.7,
            orderIndex: 5,
            explanationText:
              'Irisan kalimat 1 dan 2: "senior" = "vemi", sehingga "kora" = peneliti, "luno" = menulis, "dano" = asisten, dan "sira" = datang (urutan frasa: Nomina + Adjektiva, misalnya "dano neva" = asisten muda). Pada kalimat 3: "dano tupo korazu" berarti "peneliti disapa asisten". Perhatikan pelaku penyapa adalah asisten ("dano", di depan tanpa akhiran), verba adalah "tupo", dan sasaran yang disapa adalah peneliti yang diberi akhiran objek pasif "-zu" ("korazu", di akhir). Maka untuk "asisten muda disapa peneliti", pelaku penyapa adalah peneliti ("kora", di depan), diikuti "tupo", diikuti sasaran "asisten muda" + "-zu" di ujung frasa menjadi "dano nevazu". Susunannya: "kora tupo dano nevazu".',
            options: [
              { label: 'A', text: 'dano neva tupo korazu', isCorrect: false },
              { label: 'B', text: 'kora tupo dano nevazu', isCorrect: true },
              { label: 'C', text: 'korazu tupo dano neva', isCorrect: false },
              { label: 'D', text: 'kora nevazu tupo dano', isCorrect: false },
              { label: 'E', text: 'danozu neva tupo kora', isCorrect: false },
            ],
          },
        ],
      },
      {
        subtestName: 'Penalaran Matematika Kontekstual',
        durationMinutes: 25,
        orderIndex: 2,
        questions: [
          {
            questionText:
              'Gedung perpustakaan kota menerapkan tarif parkir mobil progresif sebagai berikut: 1 jam pertama dikenai biaya tetap Rp5.000, dan setiap 1 jam berikutnya (kelebihan waktu kurang dari 60 menit dihitung penuh 1 jam) dikenai biaya Rp3.000, dengan batas tarif maksimum harian Rp23.000. Jika mobil pengantar rombongan siswa masuk pukul 08.15 dan keluar pukul 13.40 pada hari yang sama, berapakah biaya parkir yang harus dibayar?',
            difficultyWeight: 1.3,
            orderIndex: 1,
            explanationText:
              'Hitung durasi parkir dari pukul 08.15 hingga pukul 13.40: 5 jam 25 menit. Karena kelebihan 25 menit dibulatkan ke atas menjadi 1 jam penuh, total durasi tagihan adalah 6 jam (1 jam pertama + 5 jam berikutnya). Biaya terhitung = Rp5.000 + (5 * Rp3.000) = Rp5.000 + Rp15.000 = Rp20.000. Karena Rp20.000 masih di bawah plafon maksimum harian Rp23.000, biaya yang dibayar adalah Rp20.000.',
            options: [
              { label: 'A', text: 'Rp17.000', isCorrect: false },
              { label: 'B', text: 'Rp18.500', isCorrect: false },
              { label: 'C', text: 'Rp20.000', isCorrect: true },
              { label: 'D', text: 'Rp21.500', isCorrect: false },
              { label: 'E', text: 'Rp23.000', isCorrect: false },
            ],
          },
          {
            questionText:
              'Renovasi laboratorium fisika sebuah SMA ditargetkan selesai dalam 20 hari apabila dikerjakan secara konsisten oleh 12 teknisi. Setelah pekerjaan berjalan selama 8 hari, pengiriman material terhambat cuaca buruk sehingga proyek terhenti total selama 4 hari. Agar renovasi laboratorium tetap rampung tepat pada hari ke-20 sesuai jadwal semula, berapa teknisi tambahan yang harus direkrut?',
            difficultyWeight: 1.5,
            orderIndex: 2,
            explanationText:
              'Total beban kerja proyek = 20 hari * 12 teknisi = 240 orang-hari. Beban kerja yang telah diselesaikan dalam 8 hari pertama = 8 * 12 = 96 orang-hari, sehingga sisa beban kerja = 240 - 96 = 144 orang-hari. Sisa hari efektif yang tersedia = 20 - 8 - 4 = 8 hari. Jumlah teknisi yang dibutuhkan pada sisa 8 hari adalah 144 / 8 = 18 teknisi. Maka tambahan teknisi yang harus direkrut = 18 - 12 = 6 teknisi.',
            options: [
              { label: 'A', text: '4 teknisi', isCorrect: false },
              { label: 'B', text: '5 teknisi', isCorrect: false },
              { label: 'C', text: '6 teknisi', isCorrect: true },
              { label: 'D', text: '8 teknisi', isCorrect: false },
              { label: 'E', text: '9 teknisi', isCorrect: false },
            ],
          },
          {
            questionText:
              'Sebuah sepeda balap memiliki roda berbentuk lingkaran dengan jari-jari terluar ban sepanjang 35 cm. Saat digunakan berlatih di lintasan lurus stadion sepanjang 1,32 kilometer tanpa selip, berapa kali roda sepeda tersebut berputar penuh? (Gunakan pi = 22/7)',
            difficultyWeight: 1.3,
            orderIndex: 3,
            explanationText:
              'Satu putaran penuh roda menempuh jarak sejauh keliling lingkaran: K = 2 * pi * r = 2 * (22/7) * 35 cm = 220 cm = 2,2 meter. Ubah panjang lintasan ke satuan meter: Jarak = 1,32 km = 1.320 meter. Banyaknya putaran roda = Jarak / Keliling = 1.320 / 2,2 = 600 kali putaran penuh.',
            options: [
              { label: 'A', text: '450 kali', isCorrect: false },
              { label: 'B', text: '500 kali', isCorrect: false },
              { label: 'C', text: '550 kali', isCorrect: false },
              { label: 'D', text: '600 kali', isCorrect: true },
              { label: 'E', text: '660 kali', isCorrect: false },
            ],
          },
          {
            questionText:
              'Survei peminatan bidang lomba pada 120 siswa anggota klub sains mencatat data berikut: 70 siswa merupakan siswa kelas XI (42 di antaranya memilih bidang Fisika dan 28 memilih Biologi), sedangkan 50 siswa merupakan siswa kelas XII (20 di antaranya memilih bidang Fisika dan 30 memilih Biologi). Apabila dipanggil satu siswa secara acak dari kelompok siswa yang memilih bidang FISIKA, berapakah peluang siswa tersebut berasal dari kelas XII?',
            difficultyWeight: 1.5,
            orderIndex: 4,
            explanationText:
              'Perhatikan ruang sampel bersyarat pada frasa "dari kelompok siswa yang memilih bidang FISIKA"! Total pemilih bidang Fisika gabungan kelas XI dan XII adalah n(Fisika) = 42 + 20 = 62 siswa. Dari 62 siswa tersebut, yang berasal dari kelas XII berjumlah 20 siswa. Maka peluang bersyarat P(Kelas XII | Fisika) = 20 / 62 = 10 / 31.',
            options: [
              { label: 'A', text: '1/6', isCorrect: false },
              { label: 'B', text: '10/31', isCorrect: true },
              { label: 'C', text: '2/5', isCorrect: false },
              { label: 'D', text: '21/31', isCorrect: false },
              { label: 'E', text: '31/60', isCorrect: false },
            ],
          },
          {
            questionText:
              'Jumlah peserta pameran inovasi sains sekolah selama empat tahun berturut-turut tercatat sebagai berikut: Tahun 2022 sebanyak 400 siswa, Tahun 2023 sebanyak 500 siswa, Tahun 2024 sebanyak 620 siswa, dan Tahun 2025 sebanyak 775 siswa. Pada periode manakah terjadi laju pertumbuhan persentase tahunan (year-on-year) PALING TINGGI?',
            imageUrl: '/diagrams/statistik-pertumbuhan.svg',
            difficultyWeight: 1.5,
            orderIndex: 5,
            explanationText:
              'Hitung persentase pertumbuhan tiap periode terhadap tahun sebelumnya: (1) 2022 ke 2023 = (500 - 400)/400 * 100% = 100/400 = 25,0%; (2) 2023 ke 2024 = (620 - 500)/500 * 100% = 120/500 = 24,0%; (3) 2024 ke 2025 = (775 - 620)/620 * 100% = 155/620 * 100% = 25,0%. Dengan demikian, periode 2022 ke 2023 dan periode 2024 ke 2025 sama-sama mencapai laju pertumbuhan tertinggi sebesar 25,0%.',
            options: [
              {
                label: 'A',
                text: 'Periode 2023 ke 2024 dengan laju pertumbuhan 24 persen.',
                isCorrect: false,
              },
              {
                label: 'B',
                text: 'Periode 2022 ke 2023 saja karena basis peserta awalnya paling kecil, yaitu 20 persen.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Periode 2024 ke 2025 saja dengan laju pertumbuhan 31 persen.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Periode 2022 ke 2023 dan periode 2024 ke 2025 sama-sama mencatat laju tertinggi sebesar 25 persen.',
                isCorrect: true,
              },
              {
                label: 'E',
                text: 'Ketiga periode tahunan memiliki laju pertumbuhan persentase yang identik sebesar 24 persen.',
                isCorrect: false,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PAKET 4: UJIAN MANDIRI PTN SAINTEK (PREMIUM, 60 MENIT)
  // =========================================================================
  {
    programSlug: 'ujian-mandiri-tka-sma',
    title: 'Simulasi Ujian Mandiri PTN Saintek: Matematika Lanjut & Fisika',
    description:
      'Simulasi tingkat kesulitan SIMAK UI dan UTUL UGM mencakup kalkulus limit-turunan-integral, matriks transformasi, polinomial, mekanika Newton, tumbukan, dan rangkaian listrik arus searah.',
    totalDurationMinutes: 60,
    isFree: false,
    subtests: [
      {
        subtestName: 'Matematika Tingkat Lanjut',
        durationMinutes: 30,
        orderIndex: 1,
        questions: [
          {
            questionText:
              'Nilai dari lim_{x->0} (cos(2x) - cos(6x)) / (x * sin(4x)) adalah...',
            difficultyWeight: 1.6,
            orderIndex: 1,
            explanationText:
              'Gunakan identitas selisih kosinus cos A - cos B = -2 * sin((A + B)/2) * sin((A - B)/2): pembilang cos(2x) - cos(6x) = -2 * sin(4x) * sin(-2x) = 2 * sin(4x) * sin(2x). Bagi dengan penyebut x * sin(4x) sehingga faktor sin(4x) saling meniadakan, menyisakan lim_{x->0} [2 * sin(2x)] / x = 2 * 2 = 4.',
            options: [
              { label: 'A', text: '-4', isCorrect: false },
              { label: 'B', text: '1', isCorrect: false },
              { label: 'C', text: '2', isCorrect: false },
              { label: 'D', text: '4', isCorrect: true },
              { label: 'E', text: '8', isCorrect: false },
            ],
          },
          {
            questionText:
              'Diberikan fungsi f(x) = x^3 - 6x^2 + 9x + 2 yang terdefinisi pada selang tertutup 0 <= x <= 4. Selisih antara nilai maksimum mutlak dan nilai minimum mutlak fungsi f pada selang tersebut adalah...',
            imageUrl: '/diagrams/kalkulus-limit-garis-singgung.svg',
            difficultyWeight: 1.7,
            orderIndex: 2,
            explanationText:
              'Cari titik stasioner dari f\'(x) = 0: f\'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3) = 0, sehingga diperoleh x = 1 dan x = 3 (keduanya berada di dalam [0, 4]). Evaluasi nilai fungsi pada titik stasioner beserta kedua ujung batas interval: f(0) = 2; f(1) = 1 - 6 + 9 + 2 = 6; f(3) = 27 - 54 + 27 + 2 = 2; dan f(4) = 64 - 96 + 36 + 2 = 6. Nilai maksimum mutlak adalah 6 dan minimum mutlak adalah 2, sehingga selisihnya 6 - 2 = 4.',
            options: [
              { label: 'A', text: '2', isCorrect: false },
              { label: 'B', text: '4', isCorrect: true },
              { label: 'C', text: '6', isCorrect: false },
              { label: 'D', text: '8', isCorrect: false },
              { label: 'E', text: '10', isCorrect: false },
            ],
          },
          {
            questionText:
              'Nilai dari integral tentu int_{-2}^{2} (x^5 * cos(x) + 3x^2 + 2) dx adalah...',
            difficultyWeight: 1.8,
            orderIndex: 3,
            explanationText:
              'Manfaatkan sifat simetri pada batas [-2, 2]. Suku pertama g(x) = x^5 * cos(x) merupakan fungsi GANJIL karena g(-x) = (-x)^5 * cos(-x) = -x^5 * cos(x) = -g(x), sehingga integralnya pada [-2, 2] bernilai 0. Suku sisanya h(x) = 3x^2 + 2 merupakan fungsi GENAP, sehingga integralnya menjadi 2 * int_{0}^{2} (3x^2 + 2) dx = 2 * [x^3 + 2x]_{0}^{2} = 2 * (8 + 4) = 24.',
            options: [
              { label: 'A', text: '12', isCorrect: false },
              { label: 'B', text: '16', isCorrect: false },
              { label: 'C', text: '20', isCorrect: false },
              { label: 'D', text: '24', isCorrect: true },
              { label: 'E', text: '28', isCorrect: false },
            ],
          },
          {
            questionText:
              'Sebuah bangun datar jajargenjang memiliki luas 14 cm^2. Bangun tersebut ditransformasikan oleh matriks A = [[4, 1], [5, 2]], kemudian dilanjutkan dengan dilatasi berpusat di titik asal O(0, 0) dengan faktor skala k = 2. Luas bayangan akhir jajargenjang tersebut adalah...',
            imageUrl: '/diagrams/matriks-transformasi.svg',
            difficultyWeight: 1.6,
            orderIndex: 4,
            explanationText:
              'Hitung determinan matriks A: det(A) = (4)(2) - (1)(5) = 8 - 5 = 3. Matriks dilatasi faktor skala k = 2 adalah D = [[2, 0], [0, 2]] yang memiliki determinan det(D) = 2 * 2 = 4 (ingat faktor luas dilatasi adalah k^2 = 4, bukan k = 2!). Maka luas bayangan akhir = |det(D) * det(A)| * Luas_awal = 4 * 3 * 14 = 168 cm^2.',
            options: [
              { label: 'A', text: '42 cm^2', isCorrect: false },
              { label: 'B', text: '84 cm^2', isCorrect: false },
              { label: 'C', text: '112 cm^2', isCorrect: false },
              { label: 'D', text: '168 cm^2', isCorrect: true },
              { label: 'E', text: '224 cm^2', isCorrect: false },
            ],
          },
          {
            questionText:
              'Suku banyak P(x) apabila dibagi oleh (x - 2) memberikan sisa 7, sedangkan apabila dibagi oleh (x + 1) memberikan sisa -2. Jika suku banyak P(x) dibagi oleh (x^2 - x - 2), maka sisa pembagiannya adalah...',
            difficultyWeight: 1.6,
            orderIndex: 5,
            explanationText:
              'Faktorkan pembagi kuadrat: x^2 - x - 2 = (x - 2)(x + 1). Karena pembagi berderajat 2, misalkan sisa pembagian adalah S(x) = ax + b. Berdasarkan Teorema Sisa berlaku P(2) = S(2) = 2a + b = 7 dan P(-1) = S(-1) = -a + b = -2. Kurangkan kedua persamaan: 3a = 9 -> a = 3. Substitusikan a = 3 ke 2(3) + b = 7 -> b = 1. Jadi sisanya adalah 3x + 1.',
            options: [
              { label: 'A', text: '2x + 3', isCorrect: false },
              { label: 'B', text: '3x - 1', isCorrect: false },
              { label: 'C', text: '3x + 1', isCorrect: true },
              { label: 'D', text: 'x + 5', isCorrect: false },
              { label: 'E', text: '-3x + 13', isCorrect: false },
            ],
          },
        ],
      },
      {
        subtestName: 'Fisika Mekanika & Listrik',
        durationMinutes: 30,
        orderIndex: 2,
        questions: [
          {
            questionText:
              'Balok A bermassa 5 kg berada pada bidang miring licin bersudut kemiringan 37 derajat terhadap horizontal (sin 37 derajat = 0,6) dan dihubungkan menggunakan tali ringan melalui katrol licin di puncak bidang miring ke Balok B bermassa 5 kg yang tergantung bebas vertikal (g = 10 m/s^2). Besar percepatan sistem dan tegangan tali penghubung kedua balok adalah...',
            imageUrl: '/diagrams/fisika-diagram-benda-bebas.svg',
            difficultyWeight: 1.7,
            orderIndex: 1,
            explanationText:
              'Gaya berat Balok B menarik vertikal ke bawah sebesar w_B = 5 * 10 = 50 N, sedangkan komponen berat Balok A yang menahan sejajar bidang miring adalah w_A * sin 37 = 50 * 0,6 = 30 N. Karena 50 N > 30 N, Balok B bergerak turun dengan percepatan sistem a = (50 - 30) / (5 + 5) = 20 / 10 = 2,0 m/s^2. Tinjau Balok B: w_B - T = m_B * a -> 50 - T = 5(2,0) -> T = 40 N.',
            options: [
              { label: 'A', text: 'a = 1,5 m/s^2 dan T = 35 N', isCorrect: false },
              { label: 'B', text: 'a = 2,0 m/s^2 dan T = 40 N', isCorrect: true },
              { label: 'C', text: 'a = 2,0 m/s^2 dan T = 30 N', isCorrect: false },
              { label: 'D', text: 'a = 4,0 m/s^2 dan T = 30 N', isCorrect: false },
              { label: 'E', text: 'a = 0 m/s^2 dan T = 50 N', isCorrect: false },
            ],
          },
          {
            questionText:
              'Sebuah proyektil bermassa 0,2 kg ditembakkan dari permukaan tanah datar dengan kelajuan awal 50 m/s pada sudut elevasi 53 derajat (sin 53 derajat = 0,8; cos 53 derajat = 0,6; g = 10 m/s^2). Gesekan udara diabaikan. Energi kinetik proyektil tepat ketika berada di titik tertinggi lintasannya adalah...',
            difficultyWeight: 1.6,
            orderIndex: 2,
            explanationText:
              'Di titik tertinggi gerak parabola, hanya komponen kecepatan vertikal yang bernilai nol (v_y = 0), sedangkan komponen kecepatan mendatar tetap konstan sebesar v_x = v_0 * cos 53 = 50 * 0,6 = 30 m/s. Maka energi kinetik di puncak adalah EK = (1/2) * m * v_x^2 = (1/2) * 0,2 * (30)^2 = 0,1 * 900 = 90 joule.',
            options: [
              { label: 'A', text: '0 joule', isCorrect: false },
              { label: 'B', text: '60 joule', isCorrect: false },
              { label: 'C', text: '90 joule', isCorrect: true },
              { label: 'D', text: '160 joule', isCorrect: false },
              { label: 'E', text: '250 joule', isCorrect: false },
            ],
          },
          {
            questionText:
              'Dua bola biliar identik A dan B masing-masing bermassa 2 kg bergerak saling mendekati pada satu garis lurus licin. Bola A bergerak ke kanan dengan kelajuan 6 m/s, sedangkan Bola B bergerak ke kiri dengan kelajuan 4 m/s. Apabila terjadi tumbukan sentral lenting sempurna (e = 1), kecepatan Bola A dan Bola B sesaat setelah tumbukan adalah...',
            difficultyWeight: 1.7,
            orderIndex: 3,
            explanationText:
              'Ambil arah kanan positif: v_A = +6 m/s dan v_B = -4 m/s. Kekekalan momentum dengan m_A = m_B = 2 kg memberikan v_A\' + v_B\' = 6 + (-4) = +2. Koefisien restitusi e = 1 memberikan -(v_A\' - v_B\') / (6 - (-4)) = 1 -> -v_A\' + v_B\' = 10. Jumlahkan kedua persamaan: 2*v_B\' = 12 -> v_B\' = +6 m/s (ke kanan) dan v_A\' = -4 m/s (ke kiri). Sesuai sifat tumbukan lenting sempurna dua massa identik, kedua benda saling bertukar vektor kecepatannya.',
            options: [
              {
                label: 'A',
                text: 'Bola A menjadi 4 m/s ke kiri dan Bola B menjadi 6 m/s ke kanan.',
                isCorrect: true,
              },
              {
                label: 'B',
                text: 'Kedua bola berhenti seketika di titik tumbukan.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Kedua bola bergerak bersama ke kanan dengan kelajuan 1 m/s.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Bola A menjadi 6 m/s ke kiri dan Bola B menjadi 4 m/s ke kanan.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Bola A menjadi 2 m/s ke kiri dan Bola B menjadi 4 m/s ke kanan.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Dua buah lampu pijar identik yang masing-masing bertuliskan spesifikasi pabrik "40 W / 200 V" disusun secara SERI, kemudian dihubungkan pada sumber tegangan 200 V. Besar daya listrik TOTAL yang diserap oleh kedua lampu tersebut adalah...',
            difficultyWeight: 1.6,
            orderIndex: 4,
            explanationText:
              'Hambatan satu lampu berdasarkan spesifikasi pabriknya adalah R = V_spek^2 / P_spek = 200^2 / 40 = 40.000 / 40 = 1.000 ohm. Ketika dua lampu identik disusun seri, hambatan totalnya menjadi R_seri = 1.000 + 1.000 = 2.000 ohm. Dihubungkan ke sumber V = 200 V, daya total rangkaian adalah P_total = V^2 / R_seri = 40.000 / 2.000 = 20 watt (masing-masing lampu hanya menyerap 10 watt).',
            options: [
              { label: 'A', text: '10 watt', isCorrect: false },
              { label: 'B', text: '20 watt', isCorrect: true },
              { label: 'C', text: '40 watt', isCorrect: false },
              { label: 'D', text: '60 watt', isCorrect: false },
              { label: 'E', text: '80 watt', isCorrect: false },
            ],
          },
          {
            questionText:
              'Resistor R1 = 6 ohm dan R2 = 12 ohm dirangkai secara paralel, kemudian susunan paralel tersebut dihubungkan seri dengan resistor R3 = 4 ohm dan sumber tegangan DC ideal 24 V. Berapakah kuat arus listrik yang mengalir melewati resistor R1?',
            difficultyWeight: 1.5,
            orderIndex: 5,
            explanationText:
              'Hitung hambatan pengganti paralel: R_p = (6 * 12) / (6 + 12) = 72 / 18 = 4 ohm. Hambatan total rangkaian R_total = R_p + R3 = 4 + 4 = 8 ohm. Kuat arus utama dari sumber I_total = 24 V / 8 ohm = 3,0 A. Tegangan pada cabang paralel V_p = I_total * R_p = 3,0 * 4 = 12 V, sehingga arus yang melewati R1 adalah I1 = V_p / R1 = 12 V / 6 ohm = 2,0 A.',
            options: [
              { label: 'A', text: '1,0 A', isCorrect: false },
              { label: 'B', text: '1,5 A', isCorrect: false },
              { label: 'C', text: '2,0 A', isCorrect: true },
              { label: 'D', text: '2,4 A', isCorrect: false },
              { label: 'E', text: '3,0 A', isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PAKET 5: SIMULASI TKA SMA KIMIA, BIOLOGI & EKONOMI (GRATIS, 60 MENIT)
  // =========================================================================
  {
    programSlug: 'ujian-mandiri-tka-sma',
    title: 'Simulasi TKA SMA: Kimia, Biologi & Ekonomi Pasar',
    description:
      'Latihan terpadu lintas mata pelajaran pilihan TKA SMA meliputi larutan penyangga, kinetika dan elektrokimia, metabolisme sel, genetika Mendel, mekanisme pasar, serta akuntansi.',
    totalDurationMinutes: 60,
    isFree: true,
    subtests: [
      {
        subtestName: 'Kimia & Biologi Molekuler',
        durationMinutes: 30,
        orderIndex: 1,
        questions: [
          {
            questionText:
              'Sebanyak 200 mL larutan amonia NH3 0,2 M (Kb = 1,0 * 10^(-5)) dicampurkan dengan 100 mL larutan asam klorida HCl 0,2 M. Nilai pH larutan campuran setelah reaksi mencapai kesetimbangan adalah...',
            imageUrl: '/diagrams/kimia-tabel-mrs-buffer.svg',
            difficultyWeight: 1.5,
            orderIndex: 1,
            explanationText:
              'Hitung milimol mula-mula: n(NH3) = 200 * 0,2 = 40 mmol dan n(HCl) = 100 * 0,2 = 20 mmol. Pada reaksi NH3 + HCl -> NH4Cl, sebanyak 20 mmol HCl habis bereaksi, menyisakan 20 mmol basa lemah NH3 dan membentuk 20 mmol kation asam konjugasi NH4+. Campuran ini membentuk larutan penyangga basa dengan [OH-] = Kb * (n_basa_sisa / n_garam) = 10^(-5) * (20 / 20) = 10^(-5) M. Maka pOH = 5 dan pH = 14 - 5 = 9,0.',
            options: [
              { label: 'A', text: '5,0', isCorrect: false },
              { label: 'B', text: '5 + log 2', isCorrect: false },
              { label: 'C', text: '8,5', isCorrect: false },
              { label: 'D', text: '9,0', isCorrect: true },
              { label: 'E', text: '9 + log 2', isCorrect: false },
            ],
          },
          {
            questionText:
              'Dari eksperimen penentuan laju reaksi 2 NO(g) + Br2(g) -> 2 NOBr(g) pada suhu tetap diperoleh data berikut:\n- Percobaan 1: [NO] = 0,1 M ; [Br2] = 0,1 M ; laju awal = 4,0 * 10^(-3) M/s\n- Percobaan 2: [NO] = 0,1 M ; [Br2] = 0,2 M ; laju awal = 8,0 * 10^(-3) M/s\n- Percobaan 3: [NO] = 0,3 M ; [Br2] = 0,1 M ; laju awal = 3,6 * 10^(-2) M/s\n\nPersamaan laju reaksi beserta orde reaksi totalnya adalah...',
            difficultyWeight: 1.5,
            orderIndex: 2,
            explanationText:
              'Bandingkan Percobaan 1 dan 2 ([NO] tetap 0,1 M): saat [Br2] dinaikkan 2 kali lipat, laju naik 2 kali lipat (8/4 = 2), sehingga orde terhadap Br2 adalah 1. Bandingkan Percobaan 1 dan 3 ([Br2] tetap 0,1 M): saat [NO] dinaikkan 3 kali lipat, laju naik dari 4 * 10^(-3) menjadi 36 * 10^(-3) atau 9 kali lipat (3^m = 9 -> m = 2), sehingga orde terhadap NO adalah 2. Persamaan lajunya v = k[NO]^2[Br2] dengan orde total 2 + 1 = 3.',
            options: [
              { label: 'A', text: 'v = k [NO] [Br2] ; orde total 2', isCorrect: false },
              { label: 'B', text: 'v = k [NO]^2 [Br2] ; orde total 3', isCorrect: true },
              { label: 'C', text: 'v = k [NO] [Br2]^2 ; orde total 3', isCorrect: false },
              { label: 'D', text: 'v = k [NO]^2 [Br2]^2 ; orde total 4', isCorrect: false },
              { label: 'E', text: 'v = k [NO]^2 ; orde total 2', isCorrect: false },
            ],
          },
          {
            questionText:
              'Arus listrik searah sebesar 9,65 ampere dialirkan ke dalam sel elektrolisis berisi larutan CuSO4 menggunakan elektroda grafit inert selama 1.000 detik. Jika Ar Cu = 63,5 dan tetapan Faraday 1 F = 96.500 C/mol, massa logam tembaga yang mengendap pada katoda adalah...',
            difficultyWeight: 1.6,
            orderIndex: 3,
            explanationText:
              'Reaksi reduksi di katoda: Cu^(2+)(aq) + 2e- -> Cu(s) (melibatkan z = 2 mol elektron per mol Cu). Jumlah mol elektron yang mengalir adalah n_e = (I * t) / F = (9,65 A * 1.000 s) / 96.500 = 9.650 / 96.500 = 0,10 mol elektron. Maka mol endapan Cu = 0,10 / 2 = 0,05 mol, sehingga massa Cu = 0,05 mol * 63,5 g/mol = 3,175 gram.',
            options: [
              { label: 'A', text: '1,587 gram', isCorrect: false },
              { label: 'B', text: '3,175 gram', isCorrect: true },
              { label: 'C', text: '6,350 gram', isCorrect: false },
              { label: 'D', text: '9,650 gram', isCorrect: false },
              { label: 'E', text: '12,700 gram', isCorrect: false },
            ],
          },
          {
            questionText:
              'Apabila tepat 2 molekul glukosa dioksidasi sempurna melalui jalur respirasi aerob di dalam sel eukariotik, berapakah jumlah molekul CO2 dan molekul NADH yang dihasilkan KHUSUS pada tahapan Siklus Krebs saja (tidak termasuk glikolisis dan dekarboksilasi oksidatif)?',
            imageUrl: '/diagrams/biologi-respirasi-aerob.svg',
            difficultyWeight: 1.6,
            orderIndex: 4,
            explanationText:
              'Untuk setiap 1 molekul glukosa (2 asetil-KoA yang memasuki matriks mitokondria), tahapan Siklus Krebs menghasilkan 4 CO2, 6 NADH, 2 FADH2, dan 2 ATP. Karena substrat yang dioksidasi adalah 2 molekul glukosa, maka produk khusus tahapan Siklus Krebs dikalikan dua menjadi 8 molekul CO2 dan 12 molekul NADH.',
            options: [
              { label: 'A', text: '4 CO2 dan 6 NADH', isCorrect: false },
              { label: 'B', text: '6 CO2 dan 10 NADH', isCorrect: false },
              { label: 'C', text: '8 CO2 dan 12 NADH', isCorrect: true },
              { label: 'D', text: '12 CO2 dan 16 NADH', isCorrect: false },
              { label: 'E', text: '12 CO2 dan 20 NADH', isCorrect: false },
            ],
          },
          {
            questionText:
              'Pada tanaman labu, alel bentuk buah bulat (B) dominan sempurna terhadap kisut (b), dan alel warna kulit kuning (K) dominan sempurna terhadap hijau (k), dengan kedua lokus gen berassortasi bebas. Jika tanaman labu bulat-kuning heterozigot ganda (BbKk) disilangkan uji (testcross) dengan tanaman labu kisut-hijau (bbkk) hingga menghasilkan 320 bibit tanaman, berapa jumlah bibit yang diharapkan berfenotipe bulat-hijau?',
            difficultyWeight: 1.4,
            orderIndex: 5,
            explanationText:
              'Pecah persilangan BbKk x bbkk menjadi dua persilangan monohibrid independen: dari Bb x bb peluang fenotipe bulat (Bb) adalah 1/2; dari Kk x kk peluang fenotipe hijau (kk) adalah 1/2. Peluang keturunan berfenotipe bulat-hijau (Bbkk) = (1/2) * (1/2) = 1/4. Maka dari 320 bibit, frekuensi harapannya adalah (1/4) * 320 = 80 bibit.',
            options: [
              { label: 'A', text: '20 bibit', isCorrect: false },
              { label: 'B', text: '40 bibit', isCorrect: false },
              { label: 'C', text: '60 bibit', isCorrect: false },
              { label: 'D', text: '80 bibit', isCorrect: true },
              { label: 'E', text: '160 bibit', isCorrect: false },
            ],
          },
        ],
      },
      {
        subtestName: 'Ekonomi Mikro & Makro',
        durationMinutes: 30,
        orderIndex: 2,
        questions: [
          {
            questionText:
              'Fungsi permintaan suatu komoditas pertanian dinyatakan oleh Pd = 100 - 2Q dan fungsi penawarannya Ps = 20 + 2Q (P dalam ribuan rupiah dan Q dalam ton). Apabila pemerintah memberikan subsidi produksi sebesar Rp8.000 per kg/satuan setara (s = 8 dalam ribuan rupiah), maka kuantitas dan harga keseimbangan pasar setelah subsidi adalah...',
            imageUrl: '/diagrams/ekonomi-kurva-pasar.svg',
            difficultyWeight: 1.5,
            orderIndex: 1,
            explanationText:
              'Subsidi sebesar s = 8 menggeser kurva penawaran ke kanan-bawah (menurunkan harga penawaran): Ps\' = Ps - s = (20 + 2Q) - 8 = 12 + 2Q. Samakan Pd dengan Ps\': 100 - 2Q = 12 + 2Q -> 88 = 4Q -> Q\' = 22 satuan. Substitusikan Q\' = 22 ke Pd: P\' = 100 - 2(22) = 56 (Rp56.000).',
            options: [
              { label: 'A', text: 'Q\' = 18 dan P\' = Rp64.000', isCorrect: false },
              { label: 'B', text: 'Q\' = 20 dan P\' = Rp60.000', isCorrect: false },
              { label: 'C', text: 'Q\' = 22 dan P\' = Rp56.000', isCorrect: true },
              { label: 'D', text: 'Q\' = 24 dan P\' = Rp52.000', isCorrect: false },
              { label: 'E', text: 'Q\' = 22 dan P\' = Rp64.000', isCorrect: false },
            ],
          },
          {
            questionText:
              'Kenaikan tarif tiket kereta cepat antarkota dari Rp250.000 menjadi Rp300.000 menyebabkan penjualan tiket bus eksekutif pada koridor rute yang sama meningkat dari 1.000 tiket menjadi 1.300 tiket per hari. Nilai koefisien elastisitas silang (Ec) antara bus eksekutif dan kereta cepat beserta sifat hubungannya adalah...',
            difficultyWeight: 1.5,
            orderIndex: 2,
            explanationText:
              'Persentase perubahan kuantitas tiket bus: %Delta Q_bus = ((1.300 - 1.000) / 1.000) * 100% = +30%. Persentase perubahan harga tiket kereta cepat: %Delta P_kereta = ((300.000 - 250.000) / 250.000) * 100% = +20%. Koefisien elastisitas silang Ec = (+30%) / (+20%) = +1,50. Karena Ec bernilai positif (> 0), kedua moda transportasi tersebut merupakan jasa yang saling bersubstitusi.',
            options: [
              { label: 'A', text: 'Ec = -1,50 ; barang komplementer', isCorrect: false },
              { label: 'B', text: 'Ec = +0,67 ; barang komplementer', isCorrect: false },
              { label: 'C', text: 'Ec = +1,50 ; jasa substitusi', isCorrect: true },
              { label: 'D', text: 'Ec = +1,00 ; barang independen', isCorrect: false },
              { label: 'E', text: 'Ec = -0,67 ; barang inferior', isCorrect: false },
            ],
          },
          {
            questionText:
              'Dalam suatu perekonomian tertutup diketahui fungsi konsumsi agregat masyarakat C = 200 + 0,75Y (dalam triliun rupiah). Apabila pemerintah menambah pengeluaran belanja infrastruktur (Delta G) sebesar Rp60 triliun tanpa mengubah pajak, pertambahan pendapatan nasional keseimbangan (Delta Y) yang dihasilkan efek pengganda adalah...',
            difficultyWeight: 1.6,
            orderIndex: 3,
            explanationText:
              'Dari fungsi C = 200 + 0,75Y diperoleh hasrat konsumsi marginal MPC = 0,75. Angka pengganda belanja pemerintah adalah k_G = 1 / (1 - MPC) = 1 / (1 - 0,75) = 1 / 0,25 = 4. Maka pertambahan pendapatan nasional keseimbangan adalah Delta Y = k_G * Delta G = 4 * Rp60 triliun = Rp240 triliun.',
            options: [
              { label: 'A', text: 'Rp80 triliun', isCorrect: false },
              { label: 'B', text: 'Rp150 triliun', isCorrect: false },
              { label: 'C', text: 'Rp180 triliun', isCorrect: false },
              { label: 'D', text: 'Rp240 triliun', isCorrect: true },
              { label: 'E', text: 'Rp300 triliun', isCorrect: false },
            ],
          },
          {
            questionText:
              'Apabila Bank Sentral menaikkan suku bunga acuan domestik secara signifikan sementara suku bunga di luar negeri tetap sehingga investor global memindahkan modal portofolio untuk membeli obligasi berdenominasi rupiah, dampak langsung yang terjadi di pasar valuta asing adalah...',
            difficultyWeight: 1.4,
            orderIndex: 4,
            explanationText:
              'Aliran modal asing masuk (capital inflow) untuk membeli aset berdenominasi rupiah mengharuskan investor menukarkan valuta asing (misalnya dolar AS) ke rupiah. Hal ini meningkatkan permintaan terhadap rupiah sekaligus menambah penawaran valas di pasar domestik, sehingga nilai tukar rupiah mengalami apresiasi (menguat) terhadap mata uang asing.',
            options: [
              {
                label: 'A',
                text: 'Permintaan terhadap rupiah meningkat sehingga nilai tukar rupiah mengalami apresiasi.',
                isCorrect: true,
              },
              {
                label: 'B',
                text: 'Penawaran rupiah melonjak tajam sehingga nilai tukar rupiah mengalami depresiasi.',
                isCorrect: false,
              },
              {
                label: 'C',
                text: 'Pemerintah secara otomatis telah melakukan kebijakan devaluasi mata uang.',
                isCorrect: false,
              },
              {
                label: 'D',
                text: 'Permintaan terhadap dolar AS meningkat tajam sehingga rupiah melemah.',
                isCorrect: false,
              },
              {
                label: 'E',
                text: 'Cadangan devisa dan kurs pasar bebas sama sekali tidak terpengaruh oleh arus modal portofolio.',
                isCorrect: false,
              },
            ],
          },
          {
            questionText:
              'Pembukuan akhir tahun UD Nusantara mencatat data berikut: Persediaan barang dagang awal Rp35.000.000, Pembelian Rp120.000.000, Beban angkut pembelian Rp5.000.000, Retur pembelian Rp8.000.000, Potongan pembelian Rp2.000.000, Beban angkut penjualan Rp4.000.000, serta Persediaan barang dagang akhir Rp40.000.000. Besarnya Harga Pokok Penjualan (HPP) periode tersebut adalah...',
            difficultyWeight: 1.6,
            orderIndex: 5,
            explanationText:
              'Perhatikan bahwa Beban angkut penjualan (Rp4.000.000) termasuk beban operasional penjualan, BUKAN komponen HPP! Hitung Pembelian Bersih = Pembelian + Beban angkut pembelian - Retur pembelian - Potongan pembelian = 120 + 5 - 8 - 2 = Rp115.000.000. Barang Tersedia untuk Dijual = Persediaan Awal + Pembelian Bersih = 35 + 115 = Rp150.000.000. Maka HPP = Rp150.000.000 - Rp40.000.000 = Rp110.000.000.',
            options: [
              { label: 'A', text: 'Rp106.000.000', isCorrect: false },
              { label: 'B', text: 'Rp110.000.000', isCorrect: true },
              { label: 'C', text: 'Rp114.000.000', isCorrect: false },
              { label: 'D', text: 'Rp115.000.000', isCorrect: false },
              { label: 'E', text: 'Rp120.000.000', isCorrect: false },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PAKET 6: SELEKSI OSN-K INFORMATIKA & MATEMATIKA DISKRIT (PREMIUM, 75 MENIT)
  // =========================================================================
  {
    programSlug: 'olimpiade-sains-nasional',
    title: 'Tryout Seleksi OSN-K Informatika & Matematika Diskrit 2026',
    description:
      'Simulasi seleksi Olimpiade Sains Nasional tingkat Kabupaten/Kota yang menguji penelusuran rekursi, pencarian biner, operasi bitwise, optimasi DP-greedy, kombinatorika, dan teori bilangan.',
    totalDurationMinutes: 75,
    isFree: false,
    subtests: [
      {
        subtestName: 'Algoritmika & Logika Pemrograman',
        durationMinutes: 40,
        orderIndex: 1,
        questions: [
          {
            questionText:
              'Sebuah larik (array) memuat tepat N = 1.000.000 bilangan bulat unik yang telah terurut menaik. Pada kasus terburuk (worst case), berapa kali pemeriksaan elemen tengah MAKSIMUM yang dibutuhkan algoritma Binary Search standar untuk memastikan apakah sebuah nilai target X terdapat di dalam larik tersebut?',
            imageUrl: '/diagrams/osn-binary-search.svg',
            difficultyWeight: 1.6,
            orderIndex: 1,
            explanationText:
              'Setiap pemeriksaan elemen tengah memangkas ukuran ruang pencarian menjadi paling banyak setengahnya. Karena 2^19 = 524.288 dan 2^20 = 1.048.576, maka untuk N = 1.000.000 berlaku floor(log2(1.000.000)) + 1 = 19 + 1 = 20 pemeriksaan maksimum pada kasus terburuk.',
            options: [
              { label: 'A', text: '10 pemeriksaan', isCorrect: false },
              { label: 'B', text: '18 pemeriksaan', isCorrect: false },
              { label: 'C', text: '20 pemeriksaan', isCorrect: true },
              { label: 'D', text: '500 pemeriksaan', isCorrect: false },
              { label: 'E', text: '1.000 pemeriksaan', isCorrect: false },
            ],
          },
          {
            questionText:
              'Perhatikan fungsi rekursif dalam bahasa C++ berikut:\nint f(int n) {\n    if (n <= 1) return n;\n    if (n % 2 == 0) return f(n / 2) + 2;\n    return f(n - 1) + 1;\n}\nBerapakah nilai kembalian dari pemanggilan f(19)?',
            difficultyWeight: 1.7,
            orderIndex: 2,
            explanationText:
              'Telusuri dari bawah atau urai dari atas: f(19) = f(18) + 1; f(18) = f(9) + 2; f(9) = f(8) + 1; f(8) = f(4) + 2; f(4) = f(2) + 2; f(2) = f(1) + 2; dan kasus dasar f(1) = 1. Jumlahkan kembali dari kasus dasar: f(2) = 3 -> f(4) = 5 -> f(8) = 7 -> f(9) = 8 -> f(18) = 10 -> f(19) = 11.',
            options: [
              { label: 'A', text: '9', isCorrect: false },
              { label: 'B', text: '10', isCorrect: false },
              { label: 'C', text: '11', isCorrect: true },
              { label: 'D', text: '12', isCorrect: false },
              { label: 'E', text: '13', isCorrect: false },
            ],
          },
          {
            questionText:
              'Diberikan ekspresi bitwise XOR beruntun pada seluruh bilangan bulat dari 1 hingga 2026:\nS = 1 ^ 2 ^ 3 ^ 4 ^ ... ^ 2026\nNilai desimal dari S adalah...',
            difficultyWeight: 1.9,
            orderIndex: 3,
            explanationText:
              'Gunakan pola periodik XOR prefiks X(n) = 1 ^ 2 ^ ... ^ n yang berulang setiap kelipatan 4: jika n mod 4 == 0 maka X(n) = n; jika n mod 4 == 1 maka X(n) = 1; jika n mod 4 == 2 maka X(n) = n + 1; dan jika n mod 4 == 3 maka X(n) = 0. Karena 2026 = 4 * 506 + 2 (sisa bagi 4 adalah 2), maka nilai S = 2026 + 1 = 2027 (dapat pula dicek: X(2023) = 0, sehingga S = 2024 ^ 2025 ^ 2026 = 1 ^ 2026 = 2027).',
            options: [
              { label: 'A', text: '0', isCorrect: false },
              { label: 'B', text: '1', isCorrect: false },
              { label: 'C', text: '2026', isCorrect: false },
              { label: 'D', text: '2027', isCorrect: true },
              { label: 'E', text: '4053', isCorrect: false },
            ],
          },
          {
            questionText:
              'Terdapat 6 pengajuan jadwal pemakaian ruang auditorium dengan interval waktu [mulai, selesai] sebagai berikut: (1, 4), (2, 6), (4, 7), (5, 9), (7, 10), dan (8, 11). Sebuah kegiatan baru boleh dimulai tepat pada waktu selesai kegiatan sebelumnya (mulai_baru >= selesai_lama). Berapa jumlah kegiatan MAKSIMUM yang dapat diterima tanpa bentrok jadwal?',
            difficultyWeight: 1.7,
            orderIndex: 4,
            explanationText:
              'Masalah Activity Selection diselesaikan secara optimal dengan algoritma Greedy: urutkan berdasarkan waktu SELESAI paling awal, lalu ambil kegiatan pertama yang kompatibel. Urutan selesai sudah terurut: ambil (1, 4) -> lewati (2, 6) karena 2 < 4 -> ambil (4, 7) karena 4 >= 4 -> lewati (5, 9) karena 5 < 7 -> ambil (7, 10) karena 7 >= 7 -> lewati (8, 11) karena 8 < 10. Diperoleh maksimum 3 kegiatan.',
            options: [
              { label: 'A', text: '2 kegiatan', isCorrect: false },
              { label: 'B', text: '3 kegiatan', isCorrect: true },
              { label: 'C', text: '4 kegiatan', isCorrect: false },
              { label: 'D', text: '5 kegiatan', isCorrect: false },
              { label: 'E', text: '6 kegiatan', isCorrect: false },
            ],
          },
          {
            questionText:
              'Sebuah mesin penukar koin menyediakan empat jenis pecahan koin bernilai {1, 6, 9, 11} dalam jumlah tak terbatas. Berapakah jumlah koin MINIMUM yang diperlukan untuk membentuk total nilai tepat 24?',
            difficultyWeight: 1.9,
            orderIndex: 5,
            explanationText:
              'Soal ini menunjukkan kegagalan algoritma Greedy naif pada sistem koin non-kanonik: jika selalu memilih koin terbesar 11, diperoleh 11 + 11 + 1 + 1 = 24 (4 koin). Dengan Dynamic Programming dp[x] = min(dp[x - c] + 1), kita cek apakah mungkin 2 koin: maksimum 2 koin adalah 11 + 11 = 22 < 24 (tidak mungkin). Untuk 3 koin, kombinasi 9 + 9 + 6 menghasilkan tepat 24! Maka jumlah minimumnya adalah 3 koin.',
            options: [
              { label: 'A', text: '2 koin', isCorrect: false },
              { label: 'B', text: '3 koin', isCorrect: true },
              { label: 'C', text: '4 koin', isCorrect: false },
              { label: 'D', text: '5 koin', isCorrect: false },
              { label: 'E', text: '6 koin', isCorrect: false },
            ],
          },
        ],
      },
      {
        subtestName: 'Kombinatorika & Teori Bilangan',
        durationMinutes: 35,
        orderIndex: 2,
        questions: [
          {
            questionText:
              'Berapakah sisa pembagian bilangan berpangkat 2^100 apabila dibagi oleh 7?',
            difficultyWeight: 1.6,
            orderIndex: 1,
            explanationText:
              'Perhatikan pangkat kecil basis 2 dalam modulo 7: 2^1 === 2 (mod 7), 2^2 === 4 (mod 7), dan 2^3 = 8 === 1 (mod 7). Uraikan eksponen 100 = 3 * 33 + 1. Maka 2^100 = (2^3)^33 * 2^1 === 1^33 * 2 === 2 (mod 7). Jadi sisanya adalah 2.',
            options: [
              { label: 'A', text: '1', isCorrect: false },
              { label: 'B', text: '2', isCorrect: true },
              { label: 'C', text: '3', isCorrect: false },
              { label: 'D', text: '4', isCorrect: false },
              { label: 'E', text: '6', isCorrect: false },
            ],
          },
          {
            questionText:
              'Banyaknya bilangan bulat dari 1 sampai dengan 300 (inklusif) yang habis dibagi 4 ATAU habis dibagi 6 adalah...',
            difficultyWeight: 1.6,
            orderIndex: 2,
            explanationText:
              'Gunakan Prinsip Inklusi-Eksklusi |A u B| = |A| + |B| - |A n B|. Banyak kelipatan 4 adalah |A| = floor(300 / 4) = 75. Banyak kelipatan 6 adalah |B| = floor(300 / 6) = 50. Irisan A n B adalah kelipatan dari KPK(4, 6) = 12 (hati-hati: bukan 4 * 6 = 24!), yaitu |A n B| = floor(300 / 12) = 25. Maka |A u B| = 75 + 50 - 25 = 100 bilangan.',
            options: [
              { label: 'A', text: '95', isCorrect: false },
              { label: 'B', text: '100', isCorrect: true },
              { label: 'C', text: '112', isCorrect: false },
              { label: 'D', text: '113', isCorrect: false },
              { label: 'E', text: '125', isCorrect: false },
            ],
          },
          {
            questionText:
              'Banyaknya pasangan terurut empat bilangan bulat POSITIF (a, b, c, d) dengan a >= 1, b >= 1, c >= 1, dan d >= 1 yang memenuhi persamaan a + b + c + d = 11 adalah...',
            difficultyWeight: 1.7,
            orderIndex: 3,
            explanationText:
              'Berdasarkan metode Stars and Bars untuk solusi bilangan bulat positif x_1 + x_2 + ... + x_k = n (setiap variabel minimal 1), banyaknya pasangan terurut adalah C(n - 1, k - 1). Dengan n = 11 dan k = 4 diperoleh C(11 - 1, 4 - 1) = C(10, 3) = (10 * 9 * 8) / (3 * 2 * 1) = 120 pasangan.',
            options: [
              { label: 'A', text: '84', isCorrect: false },
              { label: 'B', text: '110', isCorrect: false },
              { label: 'C', text: '120', isCorrect: true },
              { label: 'D', text: '210', isCorrect: false },
              { label: 'E', text: '330', isCorrect: false },
            ],
          },
          {
            questionText:
              'Di dalam sebuah kotak tertutup terdapat 50 kartu yang diberi nomor bilangan bulat berbeda dari 1 sampai dengan 50. Berapa banyak kartu MINIMUM yang harus diambil sekaligus tanpa melihat agar DIJAMIN selalu terdapat dua kartu di tangan yang jumlah nomornya tepat sama dengan 51?',
            difficultyWeight: 1.8,
            orderIndex: 4,
            explanationText:
              'Kelompokkan seluruh 50 kartu ke dalam 25 pasang sarang merpati yang masing-masing berjumlah 51: {1, 50}, {2, 49}, {3, 48}, ..., hingga {25, 26}. Pada skenario terburuk, 25 pengambilan pertama mengambil tepat 1 kartu dari masing-masing ke-25 pasangan tersebut sehingga belum ada pasangan yang lengkap. Berdasarkan Prinsip Sarang Merpati (Pigeonhole Principle), pengambilan kartu ke-26 pasti melengkapi salah satu dari 25 pasangan tersebut.',
            options: [
              { label: 'A', text: '24 kartu', isCorrect: false },
              { label: 'B', text: '25 kartu', isCorrect: false },
              { label: 'C', text: '26 kartu', isCorrect: true },
              { label: 'D', text: '27 kartu', isCorrect: false },
              { label: 'E', text: '50 kartu', isCorrect: false },
            ],
          },
          {
            questionText:
              'Banyaknya bilangan bulat positif pembagi (faktor positif) dari 3.600 yang merupakan bilangan GENAP adalah...',
            difficultyWeight: 1.8,
            orderIndex: 5,
            explanationText:
              'Uraikan faktorisasi prima dari 3.600 = 36 * 100 = (2^2 * 3^2) * (2^2 * 5^2) = 2^4 * 3^2 * 5^2. Setiap faktor positif berbentuk 2^a * 3^b * 5^c dengan 0 <= a <= 4, 0 <= b <= 2, dan 0 <= c <= 2. Agar faktor tersebut bernilai GENAP, eksponen a tidak boleh 0 sehingga pilihan a adalah {1, 2, 3, 4} (4 pilihan), pilihan b adalah {0, 1, 2} (3 pilihan), dan pilihan c adalah {0, 1, 2} (3 pilihan). Maka banyaknya pembagi positif genap adalah 4 * 3 * 3 = 36.',
            options: [
              { label: 'A', text: '27', isCorrect: false },
              { label: 'B', text: '30', isCorrect: false },
              { label: 'C', text: '36', isCorrect: true },
              { label: 'D', text: '40', isCorrect: false },
              { label: 'E', text: '45', isCorrect: false },
            ],
          },
        ],
      },
    ],
  },
];
