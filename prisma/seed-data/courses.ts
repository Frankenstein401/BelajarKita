import { LessonBlockType } from '../../src/generated/prisma/enums.js';

export interface SeedBlock {
  blockType: LessonBlockType;
  orderIndex: number;
  textContent?: string;
  mediaUrl?: string;
  caption?: string;
}

export interface SeedLesson {
  title: string;
  slug: string;
  estimatedReadMinutes: number;
  orderIndex: number;
  isPreviewFree: boolean;
  blocks: SeedBlock[];
}

export interface SeedModule {
  title: string;
  orderIndex: number;
  lessons: SeedLesson[];
}

export interface SeedCourse {
  title: string;
  slug: string;
  description: string;
  category: string;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  isFree: boolean;
  thumbnailUrl: string;
  modules: SeedModule[];
}

const THUMB = {
  utbk: '/thumbnails/utbk.svg',
  bahasa: '/thumbnails/bahasa.svg',
  matematika: '/thumbnails/matematika.svg',
  sains: '/thumbnails/sains.svg',
  ekonomi: '/thumbnails/ekonomi.svg',
  osn: '/thumbnails/osn.svg',
} as const;

const DIAGRAM = {
  logikaTabelKebenaran: '/diagrams/logika-tabel-kebenaran.svg',
  silogismeVenn: '/diagrams/silogisme-diagram-venn.svg',
  statistikPertumbuhan: '/diagrams/statistik-pertumbuhan.svg',
  geometriKesebangunan: '/diagrams/geometri-kesebangunan.svg',
  wacanaArgumen: '/diagrams/wacana-struktur-argumen.svg',
  kalkulusGarisSinggung: '/diagrams/kalkulus-limit-garis-singgung.svg',
  matriksTransformasi: '/diagrams/matriks-transformasi.svg',
  fisikaBendaBebas: '/diagrams/fisika-diagram-benda-bebas.svg',
  kimiaMrsBuffer: '/diagrams/kimia-tabel-mrs-buffer.svg',
  biologiRespirasi: '/diagrams/biologi-respirasi-aerob.svg',
  ekonomiPasar: '/diagrams/ekonomi-kurva-pasar.svg',
  osnBinarySearch: '/diagrams/osn-binary-search.svg',
} as const;

const VID = {
  calculus: 'https://www.youtube.com/embed/WUvTyaaNkzM',
  linearAlgebra: 'https://www.youtube.com/embed/fNk_zzaMoSs',
  physics: 'https://www.youtube.com/embed/kKKM8Y-u7ds',
  chemistry: 'https://www.youtube.com/embed/FSyAehMdpyI',
  biology: 'https://www.youtube.com/embed/QnQe0xW_JY4',
  economics: 'https://www.youtube.com/embed/3ez10ADR_gM',
  algorithms: 'https://www.youtube.com/embed/rL8X2mlNHPM',
} as const;

export const COURSES_SEED: SeedCourse[] = [
  // =========================================================================
  // COURSE 1: PENALARAN UMUM (UTBK-SNBT)
  // =========================================================================
  {
    title: 'Penalaran Umum (PU): Logika Deduktif, Induktif & Kuantitatif',
    slug: 'mastery-penalaran-umum-utbk-2026',
    description:
      'Pelajari fondasi logika proposisional, ekuivalensi implikasi, silogisme kuantor, evaluasi sebab-akibat induktif, serta pola barisan bilangan sesuai standar subtes Penalaran Umum UTBK-SNBT.',
    category: 'UTBK-SNBT',
    level: 'BEGINNER',
    isFree: true,
    thumbnailUrl: THUMB.utbk,
    modules: [
      {
        title: 'Logika Proposisional & Silogisme Kategorik',
        orderIndex: 1,
        lessons: [
          {
            title: 'Implikasi, Konvers, Invers & Ekuivalensi Kontraposisi',
            slug: 'implikasi-kontraposisi',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Dalam subtes Penalaran Umum UTBK-SNBT, pernyataan bersyarat berbentuk implikasi "Jika P maka Q" (ditulis P -> Q) muncul hampir di setiap paket soal. Secara logika formal, implikasi P -> Q hanya bernilai salah pada satu kondisi tunggal, yaitu ketika anteseden P bernilai benar tetapi konsekuen Q bernilai salah. Pada tiga kombinasi nilai kebenaran lainnya, pernyataan implikasi tetap bernilai benar.\n\nDari satu implikasi dasar P -> Q, kita dapat membentuk tiga variasi kalimat turunan: konvers (Q -> P), invers (~P -> ~Q), dan kontraposisi (~Q -> ~P). Kesalahan terbesar peserta ujian adalah menganggap invers memiliki nilai kebenaran yang sama dengan implikasi awal. Berdasarkan tabel kebenaran, P -> Q hanya ekuivalen (setara 100 persen) dengan dua bentuk: kontraposisi (~Q -> ~P) dan bentuk disjungsi (~P v Q).\n\nSelain itu, perhatikan cara menegasi implikasi. Apabila soal meminta ingkaran atau pernyataan yang menyangkal "Jika P maka Q", kita tidak boleh menjawab dengan kalimat "Jika..." lagi. Negasi dari P -> Q adalah ~(P -> Q) yang ekuivalen dengan P ^ ~Q, dibaca "P terjadi, tetapi Q tidak terjadi".',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.logikaTabelKebenaran,
                caption: 'Tabel kebenaran implikasi, kontraposisi, disjungsi setara, dan negasinya',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Pernyataan Awal : P -> Q  ("Jika P, maka Q" / "P hanya jika Q")\nKonvers         : Q -> P  (TIDAK ekuivalen dengan P -> Q)\nInvers          : ~P -> ~Q (TIDAK ekuivalen dengan P -> Q)\nKontraposisi    : ~Q -> ~P (EKUIVALEN dengan P -> Q)\nBentuk Disjungsi: ~P v Q  (EKUIVALEN dengan P -> Q, "Tidak P atau Q")\nNegasi Implikasi: ~(P -> Q) === P ^ ~Q ("P dan tidak Q")\n\nPadanan Kata Penting di Soal SNBT:\n- "Q jika P"              -> P -> Q\n- "P syarat cukup bagi Q" -> P -> Q\n- "Q syarat perlu bagi P" -> P -> Q\n- "Tidak P kecuali Q"     -> ~Q -> ~P === P -> Q',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'PERINGATAN',
                textContent:
                  'Jangan terjebak sesat pikir penyangkalan anteseden! Dari premis "Jika subsidi pupuk ditambah (P), maka produksi padi naik (Q)", fakta bahwa subsidi tidak ditambah (~P) TIDAK mengizinkan kesimpulan bahwa produksi padi tidak naik (~Q).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nPerhatikan pernyataan berikut: "Jika kualitas udara kota memburuk dan curah hujan rendah, maka kasus infeksi saluran pernapasan meningkat." Pernyataan manakah yang PASTI BENAR apabila kasus infeksi saluran pernapasan TIDAK meningkat?\nA. Kualitas udara kota memburuk dan curah hujan tinggi.\nB. Kualitas udara kota tidak memburuk dan curah hujan tidak rendah.\nC. Kualitas udara kota tidak memburuk atau curah hujan tidak rendah.\nD. Jika kualitas udara kota membaik, maka curah hujan tinggi.\nE. Kasus infeksi menurun karena warga memakai masker.\n\nPembahasan:\n1. Misalkan A = kualitas udara kota memburuk, B = curah hujan rendah, dan C = kasus infeksi saluran pernapasan meningkat. Premis berbentuk (A ^ B) -> C.\n2. Diketahui fakta ~C (kasus infeksi tidak meningkat). Gunakan kontraposisi yang sah: ~C -> ~(A ^ B).\n3. Terapkan Hukum De Morgan pada ~(A ^ B): negasi dari konjungsi "dan" berubah menjadi disjungsi "atau", sehingga diperoleh ~A v ~B.\n4. Terjemahkan kembali ke kalimat verbal: "Kualitas udara kota tidak memburuk ATAU curah hujan tidak rendah".\nJawaban: C',
              },
            ],
          },
          {
            title: 'Kuantor Universal-Partikular & Silogisme Diagram Venn',
            slug: 'silogisme-diagram-venn',
            estimatedReadMinutes: 14,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Soal penalaran deduktif sering kali menggabungkan kuantor universal ("Semua", "Setiap", "Seluruh", "Tidak ada") dengan kuantor partikular ("Sebagian", "Beberapa", "Ada", "Sementara"). Ketika dua premis berkuantor digabungkan, menggambar himpunan dengan Diagram Venn jauh lebih aman daripada mengandalkan intuisi bahasa sehari-hari.\n\nKuantor universal "Semua A adalah B" berarti lingkaran himpunan A berada sepenuhnya di dalam lingkaran B. Namun, ini tidak berarti semua B adalah A: masih mungkin ada anggota B di luar A. Sebaliknya, kuantor partikular "Sebagian A adalah C" berarti terdapat minimal satu anggota pada irisan himpunan A dan C (A n C != himpunan kosong).\n\nPerhatikan aturan negasi kuantor saat mengevaluasi pernyataan yang pasti salah. Ingkaran dari "Semua siswa membawa kartu ujian" bukanlah "Semua siswa tidak membawa kartu ujian", melainkan "Ada/sebagian siswa yang tidak membawa kartu ujian". Satu contoh penyangkal saja sudah cukup untuk meruntuhkan klaim universal.',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.silogismeVenn,
                caption: 'Representasi Diagram Venn untuk relasi himpunan Semua A adalah B dan Sebagian A adalah C',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Pola Silogisme Kategorik Sah:\n1. Semua A adalah B + Semua B adalah C    => Semua A adalah C\n2. Semua A adalah B + Sebagian A adalah C => Sebagian B adalah C (dan Sebagian C adalah B)\n3. Semua B adalah C + Sebagian A adalah B => Sebagian A adalah C\n4. Semua A adalah B + Tidak ada B yang C  => Tidak ada A yang C\n\nKasus TIDAK DAPAT DISIMPULKAN Pasti:\n- Semua A adalah B + Sebagian B adalah C  => Hubungan A dan C belum pasti beririsan!\n- Sebagian A adalah B + Sebagian B adalah C => Tidak ada simpulan pasti antara A dan C.\n\nNegasi Kuantor:\n- ~(Semua X adalah Y)    === Sebagian/Ada X yang bukan Y\n- ~(Sebagian X adalah Y) === Tidak ada X yang Y (Semua X bukan Y)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'TIP',
                textContent:
                  'Saat bertemu kata "Sebagian A adalah B", jangan langsung menganggap "Sebagian A bukan B" pasti benar secara logika formal! Dalam logika matematika SNBT, kata "sebagian/beberapa" bermakna "minimal satu, bahkan bisa seluruhnya".',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSemua peserta olimpiade tingkat provinsi telah lulus seleksi tingkat kota. Sebagian anggota klub astronomi SMA Nusantara adalah peserta olimpiade tingkat provinsi. Simpulan manakah yang PASTI BENAR?\nA. Semua anggota klub astronomi SMA Nusantara telah lulus seleksi tingkat kota.\nB. Sebagian anggota klub astronomi SMA Nusantara belum lulus seleksi tingkat kota.\nC. Sebagian yang telah lulus seleksi tingkat kota adalah anggota klub astronomi SMA Nusantara.\nD. Tidak ada peserta seleksi tingkat kota yang berasal dari luar klub astronomi.\nE. Semua yang lulus seleksi tingkat kota menjadi peserta olimpiade provinsi.\n\nPembahasan:\n1. Buat himpunan: P = peserta olimpiade provinsi, K = lulus seleksi kota, A = anggota klub astronomi.\n2. Premis 1: P berada seluruhnya di dalam K (P subset K).\n3. Premis 2: A beririsan dengan P (A n P != kosong).\n4. Karena seluruh P ada di dalam K, maka irisan A dan P otomatis berada di dalam K. Artinya, sebagian A adalah K, yang setara dengan "Sebagian K adalah A" (Sebagian yang telah lulus seleksi tingkat kota adalah anggota klub astronomi SMA Nusantara).\nJawaban: C',
              },
            ],
          },
        ],
      },
      {
        title: 'Penarikan Kesimpulan & Penalaran Kuantitatif',
        orderIndex: 2,
        lessons: [
          {
            title: 'Modus Ponens, Modus Tollens & Rantai Implikasi',
            slug: 'modus-ponens-tollens',
            estimatedReadMinutes: 13,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Tiga kaidah inferensi utama yang menguji ketajaman deduktif di UTBK adalah Modus Ponens, Modus Tollens, dan Silogisme Hipotetis (rantai implikasi). Modus Ponens menegaskan syarat cukup: apabila P -> Q benar dan P terbukti terjadi, maka Q wajib terjadi. Modus Tollens menyangkal syarat perlu: apabila P -> Q benar dan Q terbukti tidak terjadi (~Q), maka P pasti tidak terjadi (~P).\n\nPada soal wacana panjang, pembuat soal kerap menyembunyikan rantai tiga hingga empat implikasi sekaligus, atau mencampurnya dengan disjungsi "P atau R". Kunci menyelesaikannya adalah mengubah setiap kalimat ke simbol huruf kapital singkat di kertas buram, menyamakan bentuk disjungsi menjadi implikasi (~P -> R setara dengan P v R), lalu menyambung ujung-ke-ujung panahnya.\n\nSelain kesimpulan pasti benar, SNBT juga menanyakan kualitas simpulan: "Simpulan pasti benar", "Simpulan mungkin benar", "Simpulan pasti salah", atau "Tidak relevan dengan informasi teks". Jika soal menyajikan premis P -> Q lalu memberikan fakta Q benar, maka simpulan P berstatus "Mungkin benar" (bukan pasti benar dan bukan pasti salah).',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Modus Ponens        : (P -> Q) dan P       ==> Q         [SAH / PASTI BENAR]\n2. Modus Tollens       : (P -> Q) dan ~Q      ==> ~P        [SAH / PASTI BENAR]\n3. Silogisme Hipotetis : (P -> Q) dan (Q -> R)==> P -> R    [SAH / PASTI BENAR]\n4. Silogisme Disjungtif: (P v Q)  dan ~P      ==> Q         [SAH / PASTI BENAR]\n5. Dilema Konstruktif  : (P -> Q), (R -> S), (P v R) ==> Q v S\n\nEvaluasi Kualitas Simpulan (Tipe Soal SNBT Terbaru):\n- Diketahui P -> Q dan fakta Q  : Klaim "P terjadi" -> MUNGKIN BENAR (belum pasti)\n- Diketahui P -> Q dan fakta ~P : Klaim "~Q terjadi" -> MUNGKIN BENAR (belum pasti)\n- Diketahui P -> Q dan fakta P  : Klaim "~Q terjadi" -> PASTI SALAH',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Jika di dalam teks terdapat dua implikasi yang tidak langsung nyambung seperti (A -> B) dan (~C -> ~B), segera kontraposisikan kalimat kedua menjadi (B -> C). Seketika rantainya tersambung mulus menjadi A -> B -> C!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nJika laboratorium sekolah memperoleh hibah mikroskop digital, maka praktikum histologi dilaksanakan setiap pekan. Jika guru pembimbing tidak mengikuti pelatihan kalibrasi, maka praktikum histologi tidak dilaksanakan setiap pekan. Pekan ini laboratorium sekolah memperoleh hibah mikroskop digital. Simpulan yang paling tepat adalah...\nA. Guru pembimbing tidak mengikuti pelatihan kalibrasi.\nB. Guru pembimbing telah mengikuti pelatihan kalibrasi.\nC. Praktikum histologi ditunda hingga semester depan.\nD. Hibah mikroskop digital dialihkan ke laboratorium fisika.\nE. Simpulan tidak dapat ditentukan.\n\nPembahasan:\n1. Terjemahkan ke simbol: H = dapat hibah mikroskop, P = praktikum tiap pekan, K = guru ikut pelatihan kalibrasi.\n2. Premis 1: H -> P.\n3. Premis 2: ~K -> ~P. Ubah ke kontraposisi agar nyambung dengan P: P -> K.\n4. Gabungkan rantai: H -> P -> K, sehingga diperoleh H -> K.\n5. Fakta: H benar (memperoleh hibah mikroskop digital). Dengan Modus Ponens pada H -> K, kesimpulan sahnya adalah K benar: guru pembimbing mengikuti pelatihan kalibrasi.\nJawaban: B',
              },
            ],
          },
          {
            title: 'Pola Barisan Bertingkat, Rasio & Operasi Aritmetika',
            slug: 'pola-deret-bertingkat',
            estimatedReadMinutes: 12,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Bagian penalaran kuantitatif di dalam subtes Penalaran Umum menguji kecepatan mengenali keteraturan angka melalui barisan bilangan, matriks angka berpola, serta estimasi pecahan/persentase. Berbeda dengan Matematika Lanjut yang menuntut rumus rumit, soal barisan di PU bertumpu pada empat arsitektur dasar: selisih bertingkat, rasio perkalian campuran, barisan larik selang-seling (ganjil-genap), dan barisan rekursif bergaya Fibonacci.\n\nLangkah diagnostik tercepat saat melihat barisan 6 sampai 8 suku adalah memeriksa perilaku pertumbuhannya. Jika angka naik secara perlahan dan stabil, hitung selisih antar-suku berdekatan (tingkat pertama dan tingkat kedua). Jika angka melonjak tajam berkali-kali lipat, uji pola perkalian yang dikombinasikan dengan penjumlahan konstan seperti U(n) = 2*U(n-1) + k. Namun, apabila barisan tampak naik-turun secara zig-zag, hampir dipastikan barisan tersebut terdiri atas dua sub-barisan terpisah pada indeks ganjil (U1, U3, U5, ...) dan indeks genap (U2, U4, U6, ...).\n\nUntuk soal hitungan cepat pecahan dan persentase data tabel, biasakan menghafal ekuivalensi pecahan istimewa (seperti 1/8 = 12,5%, 3/8 = 37,5%, 1/6 = 16,67%, 1/7 = 14,28%). Mengubah persentase keriting menjadi pecahan sederhana memangkas waktu perkalian desimal hingga lebih dari separuh.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Checklist 15 Detik Pola Barisan:\n1. Naik stabil      -> Cek selisih tingkat 1 & 2 (contoh: +3, +5, +7, +9)\n2. Naik eksponensial-> Cek kali + tambah (contoh: x2 + 1, x2 + 2, x2 + 3)\n3. Zig-zag / acak   -> Pisahkan suku ganjil (U1,U3,U5) & genap (U2,U4,U6)\n4. Suku = jumlah 2 sebelumnya -> Pola Fibonacci: U(n) = U(n-1) + U(n-2)\n5. Angka kuadrat/kubik dekat  -> Cek n^2 +- 1 atau n^3 +- 1 (3, 8, 15, 24, 35)\n\nPecahan Istimewa Wajib Hafal:\n1/8 = 12,5%   | 3/8 = 37,5%   | 5/8 = 62,5%   | 7/8 = 87,5%\n1/6 = 16,67%  | 5/6 = 83,33%  | 1/7 = 14,28%  | 1/9 = 11,11%',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Jika sebuah barisan memiliki 7 suku atau lebih dan selisih berdekatannya tampak kacau (misalnya +5, -2, +7, -2, +9), berhenti menghitung selisih lurus! Lingkari suku ke-1, ke-3, ke-5, dan ke-7: polanya langsung terlihat sangat rapi.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nPerhatikan barisan bilangan berikut: 4, 18, 9, 15, 16, 12, 25, x, y. Nilai x + y yang memenuhi pola barisan tersebut adalah...\nA. 36\nB. 42\nC. 45\nD. 48\nE. 55\n\nPembahasan:\n1. Barisan terlihat naik-turun (4 ke 18 naik, 18 ke 9 turun, 9 ke 15 naik) dan terdiri dari banyak suku. Pisahkan menjadi dua larik selang-seling.\n2. Larik indeks ganjil (U1, U3, U5, U7, U9): 4, 9, 16, 25, y. Ini adalah bilangan kuadrat berurutan: 2^2, 3^2, 4^2, 5^2, maka y = 6^2 = 36.\n3. Larik indeks genap (U2, U4, U6, U8): 18, 15, 12, x. Ini adalah barisan aritmetika dengan beda -3, maka x = 12 - 3 = 9.\n4. Hitung nilai yang ditanyakan: x + y = 9 + 36 = 45.\nJawaban: C',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 2: PENGETAHUAN & PEMAHAMAN UMUM (PPU)
  // =========================================================================
  {
    title: 'Pengetahuan & Pemahaman Umum (PPU): Semantik, Kalimat & Kriptografi Bahasa',
    slug: 'ppu-semantik-kalimat-snbt',
    description:
      'Tajamkan kepekaan semantik, perubahan makna kata, pembentukan afiksasi, pemetaan pola inti sintaksis, hingga strategi sistematis memecahkan soal bahasa buatan (bahasa panda) di SNBT.',
    category: 'UTBK-SNBT',
    level: 'BEGINNER',
    isFree: true,
    thumbnailUrl: THUMB.utbk,
    modules: [
      {
        title: 'Relasi Makna, Afiksasi & Pergeseran Semantik',
        orderIndex: 1,
        lessons: [
          {
            title: 'Makna Leksikal, Gramatikal, Polisemi & Perubahan Makna',
            slug: 'relasi-makna-semantik-ppu',
            estimatedReadMinutes: 13,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Subtes Pengetahuan dan Pemahaman Umum (PPU) sangat gemar menguji ketelitian membedakan relasi makna kata di dalam konteks kalimat. Dua konsep dasar yang wajib dibedakan adalah polisemi dan homonimi. Polisemi adalah satu kata yang memiliki banyak makna tetapi masih terhubung dalam satu akar konsep dasar, misalnya kata "kepala" pada "kepala sekolah", "kepala keluarga", dan "kepala surat" yang sama-sama bermakna bagian teratas atau pemimpin. Sebaliknya, homonimi adalah dua kata berbeda asal-usul yang kebetulan sama bentuk dan bunyinya, seperti "bisa" (racun ular) dan "bisa" (mampu).\n\nSelain relasi hierarki makna berupa hiponimi (kata khusus) dan hipernimi (kata umum/payung), PPU juga menguji sejarah pergeseran makna kata. Meluas (generalisasi) terjadi ketika cakupan makna sekarang lebih lebar daripada makna asalnya, seperti kata "berlayar" yang dulu khusus memakai layar kain kini mencakup semua perjalanan laut bermesin. Menyempit (spesialisasi) terjadi sebaliknya, seperti kata "sarjana" yang dulu berarti semua orang pandai kini khusus lulusan S-1.\n\nPerhatikan pula perubahan nilai rasa kata: ameliorasi membuat nilai rasa kata menjadi lebih sopan atau terhormat (misalnya "pramuniaga" menggantikan "pelayan toko", atau "tunarungu" menggantikan "tuli"), sedangkan peyorasi menurunkan nilai rasa kata menjadi lebih kasar atau negatif dibanding makna dahulunya (misalnya "gerombolan" atau "kroninya").',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Peta Relasi & Perubahan Makna PPU:\n- Hipernimi vs Hiponimi : "Unggas" (hipernim/umum) -> merpati, itik, elang (hiponim/khusus)\n- Polisemi              : 1 kata banyak makna masih sekonsep ("kaki meja", "kaki gunung")\n- Homonimi              : Ejaan & lafal sama, makna tak berhubungan ("hak sepatu" vs "hak asasi")\n- Homograf              : Ejaan sama, lafal beda ("apel" buah vs "apel" upacara; "mental" vs "mental")\n- Homofon               : Lafal sama, ejaan beda ("bank" vs "bang"; "massa" vs "masa")\n- Sinestesia            : Pertukaran dua indra ("kata-katanya pedas", "tatapannya dingin")\n- Asosiasi              : Perumpamaan sifat ke benda ("amplop" = uang suap, "kursi" = jabatan)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Untuk menguji apakah kalimat mengandung perubahan makna sinestesia, cek apakah kata sifat indra yang satu dipasangkan dengan objek indra yang lain: contohnya "suaranya cerah" (suara = pendengaran, cerah = penglihatan).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nPerhatikan kalimat berikut: "Komentar tajam pengamat ekonomi itu membuat suasana diskusi panel mendadak terasa dingin." Pola pergeseran makna pada frasa "komentar tajam" dan "suasana terasa dingin" sejenis dengan kalimat...\nA. Para sarjana teknik berkumpul di aula universitas pagi ini.\nB. Bapak dan Ibu dipersilakan menempati kursi depan yang telah disediakan.\nC. Senyum manis petugas perpustakaan itu menyambut siswa yang baru datang.\nD. Kapal kargo tersebut telah berlayar melintasi Samudra Hindia selama dua pekan.\nE. Ia harus merogoh amplop tebal agar perizinan usahanya cepat selesai.\n\nPembahasan:\n1. Identifikasi gejala semantik pada soal: "komentar" (indra pendengaran) disifati dengan "tajam" (indra peraba). Ini adalah gejala sinestesia, yaitu pertukaran tanggapan antar-indra.\n2. Cek opsi satu per satu: Opsi A (sarjana = spesialisasi), Opsi B (Bapak/Ibu = generalisasi atau makna denotatif sapaan), Opsi D (berlayar = generalisasi), Opsi E (amplop = asosiasi).\n3. Pada Opsi C, "senyum" ditangkap oleh indra penglihatan, sedangkan "manis" adalah sifat indra pengecap. Terjadi pertukaran dua indra (sinestesia) yang persis sejenis.\nJawaban: C',
              },
            ],
          },
          {
            title: 'Afiksasi, Kata Berpasangan Tetap & Kepaduan Frasa',
            slug: 'afiksasi-frasa-baku-ppu',
            estimatedReadMinutes: 12,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Soal PPU sering menanyakan pasangan imbuhan (afiks) yang menghasilkan makna gramatikal setara, misalnya makna resiprokal (saling), kausatif (membuat jadi), lokatif, atau hasil perbuatan. Kunci menganalisisnya adalah mengupas kata berimbuhan hingga kembali ke kelas kata dasarnya (apakah verba, nomina, atau adjektiva) sebelum membandingkan makna imbuhannya. Misalnya, konfiks ke-an pada "kehujanan" bermakna terkena/menderita, berbeda dengan ke-an pada "kemanusiaan" yang bermakna hal/sifat.\n\nSelain afiksasi, cermati hukum peluluhan fonem K-T-S-P saat bertemu prefiks meN- atau peN-. Huruf awal k, t, s, dan p yang diikuti huruf vokal WAJIB luluh (misalnya meN- + kupas -> mengupas, meN- + memesona? Hati-hati: kata dasarnya "pesona", sehingga meN- + pesona -> memesona, bukan mempesona!). Sebaliknya, jika huruf k, t, s, p diikuti oleh konsonan (gugus konsonan), huruf awal tersebut TIDAK luluh, kecuali pada prefiks berimbuhan bertingkat tertentu seperti "memperhatikan". Maka kita menulis "memproduksi", "mengkritik", "mentransfer", dan "mensyukuri" (sy adalah satu fonem konsonan).\n\nTopik krusial berikutnya adalah kata berpasangan tetap (idiomatik preposisional). Banyak kalimat terdengar wajar di percakapan lisan tetapi salah secara kaidah baku, seperti "terdiri dari" yang seharusnya "terdiri atas" (atau "terdiri dari" dalam konteks bahan pembentuk tertentu, namun dalam SNBT pasangan baku kolektif adalah "terdiri atas"), "bergantung kepada" yang seharusnya "bergantung pada", dan "sesuai dengan" (bukan "sesuai sama" atau "sesuai" tanpa preposisi saat diikuti nomina).',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Hukum Peluluhan K-T-S-P + Vokal (meN- / peN-):\n- meN- + pesona -> memesona      (BUKAN mempesona)\n- meN- + ubah   -> mengubah      (BUKAN merubah, kata dasar: ubah)\n- meN- + taati  -> menaati       (BUKAN mentaati)\n- meN- + terjemah -> menerjemahkan (BUKAN menterjemahkan)\n- Gugus konsonan TIDAK luluh: mengkritik, memproduksi, memproses, mengklasifikasi\n  (Pengecualian populer KBBI: memengaruhi dari kata dasar pengaruh, memerhatikan dari perhati)\n\nPasangan Preposisi Baku (Idiomatik):\n- terdiri atas       | bergantung pada     | sesuai dengan\n- berbeda dengan     | berkaitan dengan    | berdampak pada\n- disebabkan oleh    | dibagi atas / menjadi| berbicara tentang',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Bedakan kata dasar "pengaruh" dan "perhati"! Dalam KBBI Edisi V/VI, bentuk baku untuk meN- + pengaruh adalah "memengaruhi" (p luluh), sedangkan bentuk berprefiks per- + hati + meN- + -kan adalah "memperhatikan" (bukan memerhatikan!).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nMakna konfiks peN-...-an pada kata "pemukiman" dalam kalimat "Pemerintah mempercepat pemukiman kembali warga terdampak erupsi" memiliki kesejajaran makna gramatikal dengan kata bercetak tebal pada kalimat...\nA. Warga bergotong royong membersihkan saluran air di **permukiman** padat penduduk.\nB. **Pegunungan** Bukit Barisan membentang sepanjang Pulau Sumatra.\nC. Proses **pengeringan** biji kakao membutuhkan sinar matahari yang stabil.\nD. **Peristirahatan** terakhir pahlawan nasional itu dikunjungi banyak pelajar.\nE. **Penghasilan** petani kopi meningkat tajam pada musim panen tahun ini.\n\nPembahasan:\n1. Bedakan "pemukiman" (peN-...-an) dengan "permukiman" (per-...-an)! "Pemukiman" bermakna PROSES/perbuatan memukimkan, sedangkan "permukiman" bermakna TEMPAT bermukim.\n2. Evaluasi makna gramatikal tiap opsi: A (permukiman = tempat), B (pegunungan = kumpulan/tempat), C (pengeringan = proses/perbuatan mengeringkan), D (peristirahatan = tempat), E (penghasilan = hasil).\n3. Kata yang sama-sama menyatakan makna proses/perbuatan adalah "pengeringan".\nJawaban: C',
              },
            ],
          },
        ],
      },
      {
        title: 'Struktur Sintaksis & Bahasa Buatan (Kriptografi)',
        orderIndex: 2,
        lessons: [
          {
            title: 'Pola Inti Kalimat (S-P-O-K) & Transformasi Kalimat Majemuk',
            slug: 'inti-kalimat-transformasi-sintaksis',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Menemukan inti kalimat atau kalimat berpola setara adalah soal langganan PPU dan PBM. Inti kalimat diperoleh dengan membuang seluruh keterangan tambahan, perluasan anak kalimat (yang diawali kata "yang", "ketika", "karena", "meskipun"), serta aposisi, sehingga tersisa kerangka utama Subjek + Predikat (+ Objek atau Pelengkap apabila predikatnya menuntut kehadiran keduanya).\n\nKunci terpenting dalam membedah fungsi kalimat bahasa Indonesia adalah membedakan Objek (O), Pelengkap (Pel), dan Keterangan (K). Objek selalu berupa nomina/frasa nominal yang terletak langsung di belakang predikat verba transitif aktif (biasanya berawalan meN-) dan DAPAT berubah menjadi Subjek ketika kalimat dipasifkan (di-). Pelengkap juga terletak di belakang predikat (sering kali verba berawalan ber-, ter-, menjadi, merupakan, atau ke-an), tetapi TIDAK DAPAT dijadikan Subjek kalimat pasif. Adapun Keterangan bersifat luwes: umumnya didahului preposisi (di, ke, dari, pada, dalam, untuk, secara) dan posisinya bisa dipindah ke awal atau akhir kalimat tanpa merusak makna.\n\nIngat satu aturan emas: Subjek dan Objek TIDAK BOLEH didahului oleh preposisi! Apabila sebuah kalimat diawali kata "Dalam penelitian ini membuktikan bahwa...", fungsi "Dalam penelitian ini" berubah menjadi Keterangan sehingga kalimat tersebut kehilangan Subjek dan menjadi tidak baku.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Uji Cepat Fungsi Sintaksis:\n1. SUBJEK (S)    : Menjawab Apa/Siapa sebelum P; TIDAK diawali preposisi (di/dalam/bagi/untuk).\n2. PREDIKAT (P)  : Umumnya verba/adjektiva; dapat diuji dengan kata negasi "tidak" atau "bukan".\n3. OBJEK (O)     : Di belakang P aktif transitif (meN-); BISA jadi Subjek saat kalimat dipasifkan.\n4. PELENGKAP(Pel): Di belakang P intransitif (ber-, menjadi, merupakan); TIDAK BISA dipasifkan.\n5. KETERANGAN (K): Diawali preposisi / konjungsi waktu-tempat-sebab; POSISI BISA DIPINDAH.\n\nContoh Perbandingan:\n- Siswa (S) menyusun (P) laporan praktikum (O).         -> Laporan praktikum disusun siswa (BISA = O)\n- Negara kita (S) berdasarkan (P) Pancasila (Pel).      -> TIDAK BISA dipasifkan (= Pel)\n- Sejak pagi (K) peneliti (S) mengamati (P) sampel (O). -> Pola: K - S - P - O',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Saat mencari "inti kalimat" dari kalimat sepanjang 4 baris, coret segera semua bagian setelah kata "yang" hingga batas fungsi berikutnya, serta coret semua frasa yang diawali kata depan (di, pada, dalam, menurut, berdasarkan).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nPerhatikan kalimat berikut: "Melalui teleskop radio beresolusi tinggi, tim astronom internasional yang bekerja di Gurun Atacama berhasil mendeteksi sinyal gelombang gravitasi purba." Pola fungsi sintaksis kalimat tersebut setara dengan kalimat...\nA. Para arkeolog muda menemukan artefak perunggu di lembah sungai kuno.\nB. Dengan metode kromatografi gas, analis laboratorium memisahkan senyawa volatil tersebut.\nC. Penelitian terbaru itu merupakan terobosan besar bagi dunia kedokteran molekuler.\nD. Di ruang sidang utama dibahas rancangan anggaran pendidikan daerah.\nE. Ketika musim kemarau tiba, debit air waduk menyusut secara drastis.\n\nPembahasan:\n1. Bedah fungsi kalimat soal:\n   - "Melalui teleskop radio beresolusi tinggi," = Keterangan (K, diawali preposisi melalui).\n   - "tim astronom internasional yang bekerja di Gurun Atacama" = Subjek (S, perluasan dengan "yang").\n   - "berhasil mendeteksi" = Predikat (P, verba aktif transitif).\n   - "sinyal gelombang gravitasi purba" = Objek (O, dapat dipasifkan menjadi "sinyal ... berhasil dideteksi").\n   Pola soal adalah K - S - P - O.\n2. Cek pola tiap opsi:\n   - A: S - P - O - K\n   - B: "Dengan metode kromatografi gas," (K) + "analis laboratorium" (S) + "memisahkan" (P) + "senyawa volatil tersebut" (O) -> Pola K - S - P - O.\n   - C: S - P - Pel - K\n   - D: K - P - S (kalimat pasif inversi)\n   - E: K - S - P - K (menyusut intransitif)\nJawaban: B',
              },
            ],
          },
          {
            title: 'Dekode Bahasa Panda & Kriptografi Morfosintaksis SNBT',
            slug: 'bahasa-panda-kriptografi-ppu',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Soal bahasa buatan (populer disebut "bahasa panda") di subtes PPU menguji kemampuan linguistik komputasional dasar tanpa memerlukan pengetahuan bahasa asing apa pun. Terdapat dua keluarga besar soal bahasa panda: pertama, kriptografi geser huruf (Caesar cipher / substitusi alfabet); kedua, terjemahan morfosintaksis bahasa hipotesis yang memiliki aturan urutan kata dan imbuhan tersendiri.\n\nUntuk tipe geser huruf, segera ubah huruf ke nomor indeks alfabet A=1 hingga Z=26, lalu cek selisih maju/mundur pada 2 huruf pertama dan terakhir. Waspadai pola pembalikan kata (reverse) sebelum digeser, atau pergeseran berselang-seling (+2, -1, +2, -1).\n\nUntuk tipe bahasa hipotesis (misalnya diberikan 3 kalimat contoh bahasa X beserta artinya dalam bahasa Indonesia), lakukan eliminasi irisan kata! Cari dua kalimat bahasa Indonesia yang memiliki satu kata yang sama (misalnya sama-sama memuat kata "kucing" atau "melihat"), lalu cari morfem/kata yang berulang di kedua kalimat bahasa buatan tersebut. Setelah kosakata dasar ketemu, amati urutan sintaksisnya (apakah bahasa itu memakai urutan S-O-P, P-S-O, atau membalik posisi kata sifat menjadi sebelum kata benda, serta penanda jamak/kala lampau/pasif).',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Indeks Cepat Alfabet (Kelipatan 5, Jembatan EJOTY):\nE = 5   |   J = 10   |   O = 15   |   T = 20   |   Y = 25\n\nAlgoritma 4 Langkah Bahasa Hipotesis:\n1. IRISAN KOSAKATA : Bandingkan 2 kalimat yang punya 1 kata sama -> kunci arti morfem dasar.\n2. CEK URUTAN S-P-O: Perhatikan apakah Subjek di depan/belakang, atau Objek mendahului Predikat.\n3. CEK URUTAN FRASA: Bahasa Indonesia = D-M (buku biru); Bahasa Hipotesis sering M-D (biru buku).\n4. CEK AFIKS/KALA  : Perhatikan imbuhan penanda pasif, negasi, kepemilikan, atau bentuk jamak.',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Jangan terburu-buru menganggap urutan kata di bahasa buatan sama dengan urutan bahasa Indonesia! Banyak peserta menemukan arti tiap kata dengan benar, tetapi gagal di langkah akhir karena lupa mengecek apakah bahasa buatan tersebut berpola S-O-P atau O-P-S.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nDalam suatu bahasa buatan diketahui data terjemahan berikut:\n- "nara piko vel" berarti "dokter muda datang"\n- "sima piko tor" berarti "guru muda membaca"\n- "sima zeno narati" berarti "dokter dibantu guru"\nJika kata sifat senior dalam bahasa buatan tersebut adalah "baku", bagaimanakah cara mengatakan "guru senior dibantu dokter"?\nA. sima baku zeno narati\nB. nara zeno simati baku\nC. nara zeno sima bakuti\nD. simati baku zeno nara\nE. bakuti sima zeno nara\n\nPembahasan:\n1. Cari irisan kalimat 1 dan 2: arti bahasa Indonesia sama-sama memuat kata "muda", sedangkan kalimat bahasa buatan sama-sama memuat kata "piko" di posisi kedua. Maka piko = muda, nara = dokter, vel = datang, sima = guru, dan tor = membaca. Urutan frasa nominalnya adalah Nomina + Adjektiva ("nara piko" = dokter muda).\n2. Analisis kalimat 3: "sima zeno narati" berarti "dokter dibantu guru". Perhatikan bahwa pelaku yang membantu adalah guru ("sima", diletakkan paling depan tanpa akhiran), kata kerja adalah "zeno", sedangkan penerima bantuan adalah dokter yang diberi akhiran penanda objek pasif "-ti" ("narati", diletakkan paling belakang).\n3. Terapkan aturan yang sama untuk "guru senior dibantu dokter": pelaku yang membantu adalah dokter ("nara", di depan), diikuti verba "zeno", diikuti frasa penerima bantuan "guru senior" ("sima baku") yang mendapat akhiran penanda "-ti" di ujung frasanya menjadi "sima bakuti".\n4. Susunan lengkapnya adalah "nara zeno sima bakuti".\nJawaban: C',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 3: PEMAHAMAN BACAAN & MENULIS (PBM)
  // =========================================================================
  {
    title: 'Pemahaman Bacaan & Menulis (PBM): Kaidah EYD V & Kalimat Efektif',
    slug: 'pbm-kaidah-eyd-lima-snbt',
    description:
      'Kuasai aturan resmi Ejaan Bahasa Indonesia yang Disempurnakan Edisi V (EYD V), ketepatan tanda baca, pembakuan kosakata KBBI, perbaikan kalimat tidak efektif, serta koherensi antarparagraf.',
    category: 'UTBK-SNBT',
    level: 'BEGINNER',
    isFree: true,
    thumbnailUrl: THUMB.utbk,
    modules: [
      {
        title: 'Ejaan Bahasa Indonesia EYD Edisi V',
        orderIndex: 1,
        lessons: [
          {
            title: 'Huruf Kapital, Huruf Miring & Penulisan Kata Gabung',
            slug: 'kapital-miring-kata-gabung-eyd',
            estimatedReadMinutes: 13,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Dalam EYD Edisi V, aturan huruf kapital pada nama geografi dan jabatan adalah jebakan yang paling sering memakan korban di subtes PBM. Huruf kapital dipakai pada nama geografi HANYA jika diikuti nama diri tempatnya (misalnya: Sungai Kapuas, Gunung Semeru, Selat Sunda). Namun, huruf kapital TIDAK dipakai apabila istilah geografi tersebut berdiri sendiri sebagai jenis ruang ("berenang di sungai") ATAU menyatakan nama jenis flora/fauna/kuliner khas yang sudah menjadi istilah umum (misalnya: jeruk bali, kacang bogor, pisang ambon, petai cina, gula jawa, kunci inggris). Sebaliknya, karya budaya yang bukan nama jenis biologis tetap kapital pada nama tempatnya, seperti batik Pekalongan, ukiran Jepara, dan tari Bali.\n\nAturan serupa berlaku untuk gelar dan jabatan: "Gubernur Jawa Tengah" dan "Profesor Soepomo" ditulis kapital karena diikuti nama orang atau nama wilayah/instansi pengganti nama diri, sedangkan "Dilantik menjadi gubernur tahun lalu" ditulis huruf kecil. Huruf miring (italik) digunakan untuk tiga fungsi utama: menuliskan judul buku/jurnal/surat kabar yang dikutip dalam naskah, menegaskan atau mengkhususkan huruf/kata yang sedang dibahas, serta menuliskan ungkapan bahasa asing atau bahasa daerah yang belum diserap ke dalam KBBI.\n\nUntuk gabungan kata dan bentuk terikat, ingat rumus sederhana ini: gabungan kata yang hanya mendapat awalan saja ATAU akhiran saja tetap ditulis TERPISAH (bertepuk tangan, menganak sungai, garis bawahi, sebar luaskan). Gabungan kata baru ditulis SERANGKAI apabila diapit oleh awalan dan akhiran sekaligus (menggarisbawahi, menyebarluaskan, mempertanggungjawabkan). Adapun bentuk terikat seperti antar-, pasca-, sub-, non-, pra-, multi-, dan mancanegara ditulis serangkai dengan kata yang mengikutinya (antarkota, pascasarjana, nonformal), kecuali jika diikuti kata berhuruf awal kapital maka disambung tanda hubung (non-ASEAN).',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Geografi vs Nama Jenis:\n   - KAPITAL : Danau Toba, Teluk Jakarta, batik Solo, film Korea, sarung Makassar\n   - KECIL   : garam inggris, jeruk bali, gula jawa, bika ambon, soto lamongan (nama jenis kuliner/hayati)\n\n2. Gabungan Kata Berimbuhan:\n   - Awalan saja / Akhiran saja -> PISAH   : bekerja sama, terima kasih, beri tahu, tanda tangani\n   - Konfiks (Awalan + Akhiran) -> GABUNG  : memberitahukan, menandatangani, pertanggungjawaban\n\n3. Bentuk Terikat & Partikel:\n   - SERANGKAI : antarpulau, pascapanen, prasejarah, caturwulan, ekstrakurikuler, tunawisma\n   - "pun" PISAH (bermakna juga): apa pun, siapa pun, sekali pun (1 kali juga)\n   - "pun" GABUNG (konjungsi padu, 12 kata): adapun, andaipun, ataupun, bagaimanapun, biarpun,\n     kalaupun, kendatipun, maupun, meskipun, sekalipun (walaupun), sungguhpun, walaupun.',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Bedakan preposisi "di" dan imbuhan pasif "di-"! Jika menunjuk tempat/waktu dan dapat dijawab dengan "di mana/kapan" atau dipasangkan dengan "ke/dari", wajib PISAH (di samping, di antara, di luar). Jika membentuk kata kerja pasif dan bisa diubah ke aktif "meN-", wajib SERANGKAI (disampingkan, diantarai).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nManakah kalimat di bawah ini yang SELURUH ejaannya telah sesuai dengan kaidah EYD Edisi V?\nA. Kerjasama antar negara di kawasan Pasifik dibahas dalam konferensi tingkat menteri tersebut.\nB. Meskipun baru pasca operasi, beliau tetap menanda tangani surat pertanggungjawaban proyek.\nC. Wisatawan yang menyeberangi Selat Bali gemar membeli oleh-oleh jeruk bali dan batik Cirebon.\nD. Siapapun peserta yang hadir diwajibkan membawa kartu ujian ke dalam ruang laboratorium.\nE. Artikel ilmiahnya dimuat dalam majalah "Sains Nasional" edisi Nopember tahun lalu.\n\nPembahasan:\n1. Evaluasi A: salah pada "Kerjasama" (seharusnya "Kerja sama") dan "antar negara" (seharusnya serangkai "antarnegara").\n2. Evaluasi B: salah pada "pasca operasi" (seharusnya "pascaoperasi") dan "menanda tangani" (mendapat awalan meN- dan akhiran -i, wajib serangkai "menandatangani").\n3. Evaluasi C: "Selat Bali" (nama geografi + nama diri = kapital, benar), "jeruk bali" (nama jenis buah = kecil, benar), "batik Cirebon" (karya budaya khas daerah = Cirebon kapital, benar). Seluruh ejaan tepat!\n4. Evaluasi D: salah pada "Siapapun" (seharusnya terpisah "Siapa pun").\n5. Evaluasi E: nama majalah seharusnya dicetak miring (bukan tanda petik) dan "Nopember" tidak baku (baku: "November").\nJawaban: C',
              },
            ],
          },
          {
            title: 'Pemakaian Tanda Koma, Titik Koma & Kata Baku Serapan',
            slug: 'tanda-baca-kata-baku-eyd',
            estimatedReadMinutes: 12,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Lebih dari separuh soal tanda baca di subtes PBM berpusat pada tanda koma (,). Tiga kaidah tanda koma yang paling sering diujikan adalah: pertama, tanda koma WAJIB dipakai jika anak kalimat mendahului induk kalimat ("Karena sampel terkontaminasi, eksperimen diulang"), tetapi TIDAK dipakai jika induk kalimat mendahului anak kalimat ("Eksperimen diulang karena sampel terkontaminasi"). Kedua, tanda koma WAJIB dipakai setelah konjungsi antarkalimat di awal kalimat (seperti "Oleh karena itu,", "Namun,", "Akan tetapi,", "Meskipun demikian,", "Jadi,"). Ketiga, dalam pemerincian tiga unsur atau lebih di bahasa Indonesia, tanda koma WAJIB diletakkan sebelum kata "dan" atau "atau" terakhir (komanya bersifat wajib: "nitrogen, fosfor, dan kalium").\n\nSebaliknya, waspadai tanda koma terlarang! Tanda koma TIDAK dipakai untuk memisahkan petikan langsung apabila petikan langsung tersebut berakhir dengan tanda tanya (?) atau tanda seru (!). Selain itu, jangan meletakkan tanda koma di antara Subjek yang panjang dan Predikat utamanya, serta jangan meletakkan koma sebelum kata hubung "bahwa", "karena", "agar", atau "sehingga" yang menghubungkan induk kalimat ke anak kalimat kecuali ada sisipan aposisi sebelumnya.\n\nSelain tanda baca, penguasaan bentuk kata baku serapan KBBI adalah lumbung poin instan di PBM. Banyak kesalahan ejaan terjadi karena kebiasaan fonetik lisan, misalnya menulis "analisa" padahal bakunya "analisis" (akhiran Inggris -ysis diserap menjadi -isis: hipotesis, sintesis, diagnosis), atau menulis "resiko" padahal bakunya "risiko".',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Aturan Tanda Koma Wajib vs Terlarang:\n- WAJIB KOMA   : Anak kalimat, induk kalimat. ("Jika suhu naik, laju reaksi bertambah.")\n- TANPA KOMA   : Induk kalimat + karena/agar/bahwa/jika/ketika + anak kalimat.\n- WAJIB KOMA   : ..., tetapi ... | ..., melainkan ... | ..., sedangkan ...\n- WAJIB KOMA   : Perincian >= 3 unsur: A, B, dan C.\n- WAJIB KOMA   : Konjungsi antarkalimat: "Namun, ...", "Oleh sebab itu, ...", "Dengan demikian, ..."\n\n30 Kata Baku KBBI Paling Sering Keluar di PBM:\nanalisis (bukan analisa)     | risiko (bukan resiko)        | praktik (bukan praktek)\napotek (bukan apotik)        | atlet (bukan atlit)          | sistem (bukan sistim)\nekstrem (bukan ekstrim)      | karier (bukan karir)         | konkret (bukan konkrit)\nkualitas (bukan kwalitas)    | jadwal (bukan jadual)        | izin (bukan ijin)\nnasihat (bukan nasehat)      | napas (bukan nafas)          | paham (bukan faham)\nhierarki (bukan hirarki)     | standar (bukan standard)     | objek (bukan obyek)\nsubjek (bukan subyek)        | sekadar (bukan sekedar)      | cedera (bukan cidera)\ncendekiawan (bukan cendikia) | autentik (bukan otentik)     | aktivitas (bukan aktifitas)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Trik cepat membedakan f/v menjadi p atau tetap f/v di KBBI: kata dasar berimbuhan Latin "-ivity" berubah menjadi "-ivitas" (pakai v: aktivitas, produktivitas, kreativitas), sedangkan kata sifat dasarnya berakhir "-if" (aktif, produktif, kreatif).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nPerhatikan kalimat berikut: "Menurut hasil diagnosis dokter spesialis gizi itu bahwa defisiensi zat besi, asam folat dan vitamin B12 beresiko menurunkan konsentrasi belajar siswa."\nPerbaikan yang paling tepat agar kalimat tersebut baku dan mematuhi EYD V adalah...\nA. Menghilangkan kata "bahwa", memberi koma setelah "asam folat", dan mengubah "beresiko" menjadi "berisiko".\nB. Menambahkan koma setelah kata "itu", mempertahankan "bahwa", dan mengubah "diagnosis" menjadi "diagnosa".\nC. Mengubah kata "Menurut" menjadi "Berdasarkan", menambahkan koma sebelum "bahwa", dan mempertahankan "beresiko".\nD. Menghilangkan kata "Menurut", menghapus kata "bahwa", dan mengubah "defisiensi" menjadi "defisiansi".\nE. Menambahkan koma setelah "Menurut", memberi koma setelah "asam folat", dan mengubah "vitamin" menjadi "fitamin".\n\nPembahasan:\n1. Cek struktur kalimat: kalimat diawali "Menurut hasil diagnosis..." (Keterangan) lalu langsung disambung "bahwa..." tanpa Subjek dan Predikat induk! Jika kata "Menurut" dipertahankan dengan koma ("Menurut hasil diagnosis dokter spesialis gizi itu, defisiensi... berisiko..."), maka kata "bahwa" wajib dihapus dan diberi koma setelah keterangan pembuka, ATAU periksa opsi yang tersedia.\n2. Mari periksa detail ejaan dan tanda baca di kalimat: (a) perincian 3 unsur "zat besi, asam folat, dan vitamin B12" wajib memakai koma setelah "asam folat"; (b) kata tidak baku "beresiko" wajib diubah menjadi "berisiko" (kata dasar baku: risiko); (c) kehadiran "Menurut ... bahwa ..." secara bersamaan merusak kalimat. Jika "bahwa" dihilangkan dan diberi jeda/perbaikan struktur (serta pada Opsi A: menghilangkan "bahwa", memberi koma setelah "asam folat", dan mengubah "beresiko" menjadi "berisiko", dengan catatan koma setelah frasa keterangan "Menurut... itu," melengkapi struktur K, S-P-Pel).\n3. Bandingkan dengan opsi B, C, D, E: B salah karena "diagnosa" tidak baku; C salah karena "beresiko" tidak baku; D salah karena "defisiansi" tidak baku; E salah karena "fitamin" tidak baku. Maka Opsi A adalah satu-satunya opsi yang memperbaiki ketiganya secara tepat.\nJawaban: A',
              },
            ],
          },
        ],
      },
      {
        title: 'Kalimat Efektif & Koherensi Paragraf',
        orderIndex: 2,
        lessons: [
          {
            title: 'Syarat Kalimat Efektif: Kehematan, Paralelisme & Kelogisan',
            slug: 'syarat-kalimat-efektif-pbm',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Sebuah kalimat dinyatakan efektif dalam ujian PBM apabila memenuhi empat pilar utama: kesepadanan struktur (memiliki minimal Subjek dan Predikat yang jelas), kehematan kata (bebas pleonasme/pemborosan), kesejajaran bentuk (paralelisme), dan kelogisan makna. Ketika soal menanyakan "Mengapa kalimat (4) tidak efektif?", lakukan pemeriksaan berurutan terhadap keempat pilar tersebut.\n\nPemborosan kata (pleonasme) sering bersembunyi dalam penggandaan penanda jamak ("para siswa-siswi", "banyak desa-desa", "beberapa faktor-faktor") atau penyandingan dua kata bersinonim ("agar supaya", "adalah merupakan", "sangat ... sekali", "mulai sejak", "saling bantu-membantu"). Cukup pilih salah satu penanda saja, misalnya "para siswa" atau "siswa-siswi", dan "saling membantu" atau "bantu-membantu".\n\nKesejajaran bentuk (paralelisme) menuntut setiap unsur dalam perincian yang dihubungkan kata "dan", "atau", maupun "serta" memiliki kelas kata dan pola imbuhan yang seragam. Jika unsur pertama berupa verba aktif berawalan meN- ("mengumpulkan data"), maka unsur kedua dan ketiga juga harus berupa verba aktif berawalan meN- ("mengolah statistik, dan menyusun simpulan"), tidak boleh tiba-tiba berubah menjadi pasif di- atau nomina peN-an ("pengolahan statistik, dan disusunnya simpulan"). Terakhir, kelogisan makna sering dilanggar pada kalimat seperti "Waktu dan tempat kami persilakan" (yang dipersilakan seharusnya pembicaranya, bukan waktu dan tempat) atau "Untuk mempersingkat waktu" (waktu tidak bisa disingkat, yang tepat "Untuk menghemat waktu").',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '4 Pilar Audit Kalimat Efektif:\n1. KESEPADANAN (S + P wajib jelas):\n   - SALAH : Bagi peserta yang terlambat dilarang masuk. (Subjek hilang karena kata "Bagi")\n   - BENAR : Peserta yang terlambat dilarang masuk.\n\n2. KEHEMATAN (Bebas Pleonasme & Hipernim-Hiponim ganda):\n   - SALAH : Para peneliti-peneliti saling tukar-menukar sampel burung merpati.\n   - BENAR : Para peneliti saling menukar sampel merpati.\n\n3. PARALELISME (Imbuhan sejenis dalam perincian):\n   - SALAH : Tahap riset meliputi pengumpulan sampel, menguji reagen, dan pencatatan pH.\n   - BENAR : Tahap riset meliputi pengumpulan sampel, pengujian reagen, dan pencatatan pH.\n\n4. KELOGISAN MAKNA:\n   - SALAH : Pencuri berhasil ditangkap polisi. (Masak pencuri "berhasil" ditangkap?)\n   - BENAR : Polisi berhasil menangkap pencuri. / Pencuri tertangkap oleh polisi.',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Waspadai penyebutan hipernim bersama hiponimnya secara mubazir! Menulis "warna merah", "bunga mawar", atau "pohon beringin" terkadang masih berterima dalam konteks pembeda tertentu, tetapi menulis "Naik ke atas", "Mundur ke belakang", dan "Sejak dari tahun 2020" selalu dinilai tidak efektif di PBM.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nPerhatikan kalimat berikut: "(1) Dalam lokakarya konservasi pesisir tersebut membahas pemetaan hutan mangrove, penanaman bibit bakau, dan memberdayakan masyarakat nelayan."\nPerbaikan yang tepat agar kalimat (1) menjadi kalimat efektif adalah...\nA. Menghapus kata "Dalam" dan mengubah "memberdayakan" menjadi "pemberdayaan".\nB. Menambahkan kata "para" sebelum "masyarakat" dan mengubah "membahas" menjadi "dibahas".\nC. Mengubah "pemetaan" menjadi "memetakan" tetapi tetap mempertahankan kata "Dalam".\nD. Menghapus kata "tersebut" dan mengganti "dan" dengan "maupun".\nE. Mengubah "membahas" menjadi "dibahas" dan mengubah "penanaman" menjadi "menanam".\n\nPembahasan:\n1. Cek Kesepadanan: kalimat diawali preposisi "Dalam" sehingga "Dalam lokakarya konservasi pesisir tersebut" berubah menjadi Keterangan, akibatnya predikat aktif "membahas" tidak memiliki Subjek! Solusi pertama: hapus kata "Dalam" (atau ubah predikat menjadi pasif "dibahas").\n2. Cek Paralelisme pada objek perincian: unsur 1 = "pemetaan..." (peN-an), unsur 2 = "penanaman..." (peN-an), unsur 3 = "memberdayakan..." (meN-kan, tidak sejajar!). Agar sejajar dengan nomina peN-an, ubah "memberdayakan" menjadi "pemberdayaan".\n3. Gabungan kedua perbaikan itu ada secara presisi pada Opsi A: "Lokakarya konservasi pesisir tersebut membahas pemetaan hutan mangrove, penanaman bibit bakau, dan pemberdayaan masyarakat nelayan."\nJawaban: A',
              },
            ],
          },
          {
            title: 'Konjungsi Intrakalimat vs Antarkalimat & Kepaduan Wacana',
            slug: 'konjungsi-koherensi-paragraf-pbm',
            estimatedReadMinutes: 13,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Soal pengisian kata hubung rumpang dan kalimat sumbang di PBM menguji pemahaman atas posisi sintaksis konjungsi serta logika hubungan antaride. Kesalahan paling fatal adalah menukar konjungsi intrakalimat (penghubung klausa di dalam satu kalimat) dengan konjungsi antarkalimat (penghubung kalimat baru dengan kalimat sebelumnya).\n\nKonjungsi koordinatif intrakalimat seperti "dan", "tetapi", "melainkan", "sedangkan", serta "sehingga" TIDAK BOLEH diletakkan di awal kalimat baru setelah tanda titik! Jika penulis ingin memulai kalimat baru yang menyatakan pertentangan, gunakan konjungsi antarkalimat "Namun," atau "Akan tetapi,". Jika ingin memulai kalimat baru yang menyatakan akibat/simpulan, gunakan "Oleh karena itu,", "Oleh sebab itu,", atau "Dengan demikian," (bukan memulai kalimat dengan "Sehingga..." atau "Maka dari itu..." yang tidak baku).\n\nPerhatikan pula konjungsi korelatif (berpasangan tetap): "tidak ..., tetapi ...", "bukan ..., melainkan ...", "baik ... maupun ...", dan "entah ... entah ...". Kata "tidak" berpasangan dengan "tetapi" untuk menyangkal verba/adjektiva, sedangkan "bukan" berpasangan dengan "melainkan" untuk menyangkal nomina. Dalam mengevaluasi kepaduan paragraf (mencari kalimat sumbang/tidak padu), tentukan dulu satu topik mikro paragraf dari kalimat utama, lalu cari satu kalimat yang tiba-tiba melompat membicarakan aspek di luar topik mikro tersebut meskipun masih menyebut kata kunci yang sama.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Peta Konjungsi Wajib Hafal PBM:\n1. INTRAKALIMAT (Di tengah kalimat, TIDAK BOLEH di awal kalimat):\n   - Pertentangan : ..., tetapi ... | ..., sedangkan ... | ..., melainkan ...\n   - Akibat/Hasil : ... sehingga ... (tanpa koma sebelumnya)\n   - Sebab/Alasan : ... karena ... (boleh di awal jika bentuknya Anak Kalimat, Induk Kalimat)\n\n2. ANTARKALIMAT (Wajib di AWAL kalimat baru + diikuti tanda KOMA):\n   - Pertentangan : Namun, ... | Akan tetapi, ... | Biarpun demikian, ...\n   - Penguatan    : Bahkan, ... | Selain itu, ... | Lebih lanjut, ...\n   - Akibat/Simpul: Oleh karena itu, ... | Dengan demikian, ... | Akibatnya, ...\n   - Kebalikan    : Sebaliknya, ...\n\n3. KORELATIF (Pasangan Tidak Boleh Ditukar):\n   - tidak ... tetapi ...     (untuk verba/adjektiva: tidak tidur, tetapi belajar)\n   - bukan ... melainkan ...  (untuk nomina: bukan bakteri, melainkan virus)\n   - baik ... maupun ...      (BUKAN "baik ... ataupun ...")',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Jangan pernah tertipu oleh kalimat "Namun demikian, ..."! Frasa "Namun demikian" adalah bentuk kontaminasi (rancu) dari "Namun," dan "Meskipun demikian,". Di soal PBM, pilihlah salah satu: "Namun," atau "Meskipun demikian,".',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nBacalah kutipan berikut:\n"(1) Penggunaan plastik biodegradable berbahan pati singkong dinilai mampu menekan akumulasi limbah kemasan sekali pakai di tempat pembuangan akhir. (2) [ ... ], proses penguraian plastik jenis ini tetap membutuhkan suhu kompos industri di atas 50 derajat Celsius agar terdegradasi sempurna. (3) Plastik ini bukan terbuat dari polimer minyak bumi, [ ... ] dari polisakarida nabati terbarukan."\nPasangan konjungsi yang paling tepat untuk mengisi bagian rumpang pada kalimat (2) dan (3) adalah...\nA. Namun ; tetapi\nB. Oleh karena itu ; melainkan\nC. Akan tetapi ; melainkan\nD. Namun demikian ; tetapi\nE. Sebaliknya ; sedangkan\n\nPembahasan:\n1. Analisis hubungan kalimat (1) dan (2): kalimat (1) memaparkan keunggulan plastik biodegradable, sedangkan kalimat (2) memberikan catatan syarat/keterbatasannya. Hubungannya adalah pertentangan antarkalimat di awal kalimat (2), sehingga pilihannya adalah "Namun" atau "Akan tetapi" (eliminasi B, D karena "Namun demikian" rancu, dan E karena bukan kebalikan mutlak).\n2. Analisis kalimat (3): terdapat penanda korelatif "bukan terbuat dari polimer minyak bumi, [ ... ] dari polisakarida nabati". Kata ingkar "bukan" wajib berpasangan dengan "melainkan" (bukan "tetapi").\n3. Maka pasangan yang tepat secara sintaksis dan semantis adalah "Akan tetapi" dan "melainkan".\nJawaban: C',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 4: PENGETAHUAN KUANTITATIF (PK)
  // =========================================================================
  {
    title: 'Pengetahuan Kuantitatif (PK): Aljabar, Geometri & Kecukupan Data',
    slug: 'pengetahuan-kuantitatif-snbt-2026',
    description:
      'Kuasai teknik manipulasi aljabar tanpa hitung panjang, sifat fungsi dan pertidaksamaan, kesebangunan geometri datar, serta kerangka sistematis menaklukkan soal Kecukupan Data dan Perbandingan P-Q.',
    category: 'UTBK-SNBT',
    level: 'INTERMEDIATE',
    isFree: false,
    thumbnailUrl: THUMB.matematika,
    modules: [
      {
        title: 'Manipulasi Aljabar, Fungsi & Pertidaksamaan',
        orderIndex: 1,
        lessons: [
          {
            title: 'Identitas Aljabar, Eksponen & Sistem Persamaan Linear-Kuadrat',
            slug: 'identitas-aljabar-eksponen-pk',
            estimatedReadMinutes: 15,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Subtes Pengetahuan Kuantitatif (PK) dirancang untuk diselesaikan rata-rata dalam 90 detik per soal. Oleh sebab itu, soal aljabar di PK hampir tidak pernah menghendaki peserta menghitung angka puluhan ribu secara manual, melainkan menguji kelincahan memfaktorkan identitas aljabar seperti selisih dua kuadrat a^2 - b^2 = (a - b)(a + b), kuadrat sempurna (a +- b)^2, serta jumlah/selisih pangkat tiga.\n\nPada topik persamaan kuadrat ax^2 + bx + c = 0 dengan akar-akar x1 dan x2, biasakan langsung menggunakan Teorema Vieta: x1 + x2 = -b/a dan x1 * x2 = c/a tanpa perlu mencari nilai masing-masing akar lewat rumus ABC. Dengan dua nilai dasar tersebut, ekspresi simetris seperti x1^2 + x2^2, 1/x1 + 1/x2, maupun |x1 - x2| dapat dihitung seketika.\n\nUntuk persamaan eksponen dan logaritma dasar di PK, selalu samakan basis ke bilangan prima terkecil (2, 3, 5, atau 7). Waspadai kasus khusus persamaan berbentuk f(x)^g(x) = 1: selain kemungkinan pangkat g(x) = 0 (dengan syarat f(x) != 0), jangan lupakan kemungkinan basis f(x) = 1 atau basis f(x) = -1 dengan pangkat g(x) bernilai genap!',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Identitas Aljabar Penghemat Waktu:\n- a^2 - b^2   = (a - b)(a + b)\n- a^2 + b^2   = (a + b)^2 - 2ab  = (a - b)^2 + 2ab\n- (a + b)^2 - (a - b)^2 = 4ab\n- a^3 + b^3   = (a + b)(a^2 - ab + b^2) = (a + b)^3 - 3ab(a + b)\n- a^3 - b^3   = (a - b)(a^2 + ab + b^2)\n\nTeorema Vieta (ax^2 + bx + c = 0, akar x1 dan x2):\n- x1 + x2     = -b / a\n- x1 * x2     =  c / a\n- |x1 - x2|   = sqrt(D) / |a|, dengan D = b^2 - 4ac\n- Syarat 2 akar real berbeda: D > 0 | menyinggung/kembar: D = 0 | definit positif: a > 0 dan D < 0',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Saat melihat hitungan angka raksasa seperti (2026^2 - 2024^2) / 4050, dilarang keras mengkuadratkan 2026! Ubah langsung ke (2026 - 2024)(2026 + 2024) / 4050 = (2 * 4050) / 4050 = 2 dalam 5 detik.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nDiketahui bilangan real positif a dan b memenuhi sistem persamaan a + b = 7 dan a^2 + b^2 = 29. Nilai dari a^3 + b^3 adalah...\nA. 133\nB. 147\nC. 196\nD. 203\nE. 238\n\nPembahasan:\n1. Cari nilai perkalian ab terlebih dahulu menggunakan identitas a^2 + b^2 = (a + b)^2 - 2ab.\n2. Substitusikan data soal: 29 = 7^2 - 2ab -> 29 = 49 - 2ab -> 2ab = 20 -> ab = 10.\n3. Gunakan identitas jumlah pangkat tiga: a^3 + b^3 = (a + b)^3 - 3ab(a + b).\n4. Substitusikan a + b = 7 dan ab = 10: a^3 + b^3 = 7^3 - 3(10)(7) = 343 - 210 = 133.\nJawaban: A',
              },
            ],
          },
          {
            title: 'Fungsi Komposisi, Invers & Pertidaksamaan Pecahan-Mutlak',
            slug: 'fungsi-komposisi-pertidaksamaan-pk',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Pada soal fungsi komposisi (f o g)(x) = f(g(x)) dan fungsi invers f^(-1)(x), trik tercepat ketika soal hanya menanyakan nilai di satu titik angka (misalnya f^(-1)(5)) adalah menggunakan sifat kebalikan: f^(-1)(b) = a jika dan hanya jika f(a) = b. Dengan sifat ini, Anda tidak perlu menurunkan rumus umum f^(-1)(x) terlebih dahulu, cukup samakan rumus f(x) dengan angka 5 lalu cari nilai x yang memenuhi.\n\nApabila soal memberikan fungsi komposisi berbentuk f(2x - 3) = 4x + 7 dan menanyakan f(5), jangan membuang waktu mencari rumus umum f(x). Cukup samakan isi di dalam kurung: 2x - 3 = 5 -> 2x = 8 -> x = 4, kemudian substitusikan x = 4 ke ruas kanan: f(5) = 4(4) + 7 = 23.\n\nPada pertidaksamaan pecahan P(x)/Q(x) <= 0, aturan paling krusial adalah DILARANG mengalikan silang penyebut Q(x) ke ruas kanan karena tanda positif/negatif Q(x) belum diketahui! Pindahkan seluruh suku ke ruas kiri, samakan penyebut hingga menjadi satu pecahan tunggal, faktorkan pembilang dan penyebut, lalu gambarkan garis bilangan tanda (+ / -). Ingat bahwa pembuat nol dari penyebut SELALU berlubang terbuka (tidak boleh ikut tanda sama dengan, Q(x) != 0) agar pecahan tetap terdefinisi.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Sifat Cepat Fungsi & Invers:\n- f(a) = b  <==>  f^(-1)(b) = a\n- (f o g)^(-1)(x) = (g^(-1) o f^(-1))(x)  [Urutan dibalik!]\n- Invers Fungsi Pecahan Linear: f(x) = (ax + b)/(cx + d)  ==>  f^(-1)(x) = (-dx + b)/(cx - a)\n  (Tukar posisi & tanda koefisien a dan d saja!)\n\nPertidaksamaan Pecahan & Nilai Mutlak:\n- f(x)/g(x) <= 0  ==> Cari pembuat nol f(x)=0 dan g(x)=0, uji garis bilangan, WAJIB g(x) != 0.\n- |u| < a (a > 0) ==> -a < u < a\n- |u| > a (a > 0) ==> u < -a  ATAU  u > a\n- |u| < |v|       ==> (u - v)(u + v) < 0  (kuadratkan lalu faktorkan selisih kuadrat!)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Ketika menyelesaikan pertidaksamaan pecahan (x - 4)/(x + 2) <= 1, jangan sekali-kali menulis x - 4 <= x + 2! Cara itu menghilangkan seluruh selang solusi untuk x < -2. Wajib ubah menjadi (x - 4)/(x + 2) - 1 <= 0 terlebih dahulu.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nDiketahui fungsi g(x) = (2x + 1)/(x - 3) untuk x != 3 dan komposisi (f o g)(x) = 3x - 2. Nilai dari f^(-1)(10) adalah...\nA. 3\nB. 4\nC. 7\nD. 9\nE. 11\n\nPembahasan:\n1. Gunakan sifat dasar fungsi invers: f^(-1)(10) = k jika dan hanya jika f(k) = 10.\n2. Dari persamaan komposisi f(g(x)) = 3x - 2, samakan ruas kanan dengan 10: 3x - 2 = 10 -> 3x = 12 -> x = 4 (memenuhi syarat domain x != 3).\n3. Substitusikan x = 4 ke dalam g(x): g(4) = (2(4) + 1)/(4 - 3) = 9/1 = 9.\n4. Karena f(g(4)) = 10 dan g(4) = 9, maka f(9) = 10, sehingga f^(-1)(10) = 9.\nJawaban: D',
              },
            ],
          },
        ],
      },
      {
        title: 'Geometri Datar & Analisis Kecukupan Data',
        orderIndex: 2,
        lessons: [
          {
            title: 'Kesebangunan Segitiga, Garis Sejajar & Luas Daerah Irisan',
            slug: 'geometri-datar-kesebangunan',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Soal geometri di Pengetahuan Kuantitatif jarang menuntut trigonometri rumit; mayoritas bertumpu pada sifat sudut garis sejajar, kesebangunan segitiga, tripel Pythagoras, dan perbandingan luas segitiga yang berbagi tinggi yang sama. Dua segitiga dinyatakan sebangun apabila memiliki minimal dua pasang sudut yang sama besar (kriteria Sudut-Sudut). Begitu kesebangunan terbukti, rasio seluruh sisi yang bersesuaian bernilai konstan k, sedangkan rasio luas kedua segitiga tersebut menjadi kuadratnya, yakni k^2.\n\nPrinsip kedua yang sangat ampuh untuk mencari luas daerah terarsir di dalam persegi, jajargenjang, atau trapesium adalah Teorema Rasio Alas: dua segitiga yang memiliki puncak yang sama (atau tinggi yang sama terhadap satu garis lurus) memiliki perbandingan luas yang sama persis dengan perbandingan panjang alasnya. Prinsip ini memungkinkan kita memecah bangun datar kompleks menjadi potongan-potongan rasio luas tanpa perlu mengetahui panjang tinggi dalam satuan sentimeter.\n\nPada lingkaran, kuasai hubungan sudut pusat dan sudut keliling yang menghadap busur yang sama: besar sudut pusat selalu dua kali besar sudut keliling. Khusus sudut keliling yang menghadap diameter lingkaran, besarnya selalu siku-siku (90 derajat), sehingga segitiga di dalamnya otomatis mematuhi Teorema Pythagoras.',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.geometriKesebangunan,
                caption: 'Proporsi sisi bersesuaian dan rasio luas k kuadrat pada kesebangunan segitiga garis sejajar',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Kesebangunan Segitiga (DE sejajar BC pada segitiga ABC):\n   - AD / AB = AE / AC = DE / BC = k\n   - Luas(ADE) / Luas(ABC) = k^2\n   - Luas Trapesium BDEC   = (1 - k^2) * Luas(ABC)\n\n2. Segitiga Jam Pasir (AB sejajar CD, diagonal AC dan BD berpotongan di O):\n   - AO / OC = BO / OD = AB / CD = k\n   - Luas(AOB) : Luas(BOC) : Luas(COD) : Luas(AOD) = k^2 : k : 1 : k\n\n3. Tripel Pythagoras Wajib Hafal:\n   (3, 4, 5) | (5, 12, 13) | (8, 15, 17) | (7, 24, 25) | (9, 40, 41) beserta kelipatannya',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'TIP',
                textContent:
                  'Hati-hati saat menulis perbandingan garis sejajar di dalam segitiga! Rasio sisi alas DE / BC sama dengan AD / AB (sisi kecil dibagi sisi TOTAL utuh), BUKAN AD / DB (sisi atas dibagi potongan sisa bawah).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nPada segitiga ABC, titik D terletak pada sisi AB dan titik E terletak pada sisi AC sehingga ruas garis DE sejajar dengan BC. Diketahui perbandingan AD : DB = 2 : 3. Jika luas trapesium BDEC adalah 63 cm^2, maka luas segitiga ABC seluruhnya adalah...\nA. 75 cm^2\nB. 84 cm^2\nC. 90 cm^2\nD. 98 cm^2\nE. 105 cm^2\n\nPembahasan:\n1. Karena AD : DB = 2 : 3, maka perbandingan sisi segitiga kecil ADE terhadap segitiga utuh ABC adalah k = AD / AB = 2 / (2 + 3) = 2/5.\n2. Perbandingan luas segitiga sebangun adalah kuadrat rasio sisinya: Luas(ADE) / Luas(ABC) = k^2 = (2/5)^2 = 4/25.\n3. Artinya, jika Luas(ABC) = 25 bagian, maka Luas(ADE) = 4 bagian, sehingga sisa luas trapesium BDEC = 25 - 4 = 21 bagian.\n4. Diketahui 21 bagian = 63 cm^2, sehingga 1 bagian = 3 cm^2. Maka Luas(ABC) = 25 * 3 = 75 cm^2.\nJawaban: A',
              },
            ],
          },
          {
            title: 'Strategi Soal Kecukupan Data (Pernyataan 1 dan 2) & Perbandingan P-Q',
            slug: 'kecukupan-data-perbandingan-pq',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Dua format soal khas Pengetahuan Kuantitatif SNBT adalah Kecukupan Data (memutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan) serta Perbandingan Kuantitas P dan Q. Pada soal Kecukupan Data, tujuan Anda BUKAN menghitung jawaban akhir hingga tuntas, melainkan memeriksa apakah data yang diberikan menghasilkan SATU jawaban tunggal yang pasti (unik).\n\nProsedur baku Kecukupan Data wajib disiplin: uji Pernyataan (1) SENDIRIAN sambil menutup total Pernyataan (2). Ingat bahwa informasi di Pernyataan (2) tidak boleh bocor ke pikiran Anda saat menguji Pernyataan (1)! Selanjutnya, uji Pernyataan (2) SENDIRIAN sambil melupakan Pernyataan (1). Hanya jika masing-masing pernyataan gagal secara terpisah, barulah Anda menggabungkan Pernyataan (1) dan (2) secara bersamaan untuk mengecek apakah pilihannya C (bersama-sama cukup) atau E (bersama-sama tetap tidak cukup).\n\nJebakan nomor satu di Kecukupan Data dan Perbandingan P-Q adalah asumsi domain bilangan! Jika soal hanya menyebut "x adalah bilangan real" atau bahkan tidak menyebut jenis bilangan sama sekali, Anda WAJIB menguji angka negatif, angka nol, dan pecahan (seperti 1/2), bukan hanya bilangan bulat positif. Selain itu, pada pertanyaan kecukupan data berjenis Ya/Tidak (misalnya "Apakah x > 0?"), apabila Pernyataan (1) membuktikan bahwa x PASTI negatif (sehingga jawabannya pasti "Tidak"), maka Pernyataan (1) sudah dinyatakan CUKUP karena memberikan kepastian tunggal.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Kode Opsi Baku Kecukupan Data SNBT:\nA : Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.\nB : Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.\nC : DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup.\nD : Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.\nE : Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.\n\nProtokol Uji Angka Ekstrem Perbandingan P vs Q (Metode ZONF):\n- Z (Zero)     : Uji x = 0\n- O (One)      : Uji x = 1 dan x = -1\n- N (Negative) : Uji bilangan negatif besar, misal x = -2\n- F (Fraction) : Uji pecahan di antara 0 dan 1, misal x = 1/2',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Dari persamaan x^2 = 9, nilai x memiliki DUA kemungkinan (+3 atau -3), sehingga pernyataan "x^2 = 9" TIDAK CUKUP untuk menentukan nilai tunggal 2x + 1. Namun, pernyataan "x^2 = 9" SUDAH CUKUP untuk menjawab berapa nilai x^4 + 5 karena (+3)^4 dan (-3)^4 menghasilkan nilai tunggal yang sama!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nBerapakah nilai dari x + y untuk bilangan real x dan y?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) x^2 - y^2 = 24 dan x - y = 3\n(2) 2x + 2y + 5 = 21\n\nA. Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup.\nB. Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup.\nC. DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan saja tidak cukup.\nD. Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup.\nE. Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.\n\nPembahasan:\n1. Uji Pernyataan (1) saja: diketahui x^2 - y^2 = 24 dan x - y = 3. Faktorkan persamaan pertama menjadi (x - y)(x + y) = 24. Karena x - y = 3 (bukan nol), maka 3(x + y) = 24 -> x + y = 8 (nilai tunggal dan pasti). Jadi Pernyataan (1) SAJA cukup.\n2. Uji Pernyataan (2) saja (tutup Pernyataan 1): diketahui 2x + 2y + 5 = 21 -> 2(x + y) = 16 -> x + y = 8 (meskipun nilai x dan y masing-masing tidak diketahui, nilai gabungan x + y tunggal dan pasti!). Jadi Pernyataan (2) SAJA juga cukup.\n3. Karena masing-masing pernyataan secara mandiri sudah cukup menjawab pertanyaan, pilihannya adalah D.\nJawaban: D',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 5: LITERASI BAHASA INDONESIA
  // =========================================================================
  {
    title: 'Literasi Bahasa Indonesia: Analisis Wacana Ilmiah & Evaluasi Argumen',
    slug: 'literasi-bahasa-indonesia-snbt',
    description:
      'Latih ketajaman membaca cepat dan kritis pada teks sains populer, sosial-humaniora, dan sastra untuk menemukan simpulan implisit, mengevaluasi kekuatan bukti argumen, serta memverifikasi data lintas teks.',
    category: 'UTBK-SNBT',
    level: 'BEGINNER',
    isFree: true,
    thumbnailUrl: THUMB.bahasa,
    modules: [
      {
        title: 'Gagasan Pokok, Simpulan Implisit & Struktur Argumen',
        orderIndex: 1,
        lessons: [
          {
            title: 'Menentukan Gagasan Utama, Tujuan Penulis & Simpulan Tersirat',
            slug: 'gagasan-utama-simpulan-tersirat',
            estimatedReadMinutes: 13,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Subtes Literasi dalam Bahasa Indonesia tidak lagi menanyakan ejaan mekanis seperti PBM, melainkan menguji pemahaman mendalam atas wacana utuh sepanjang 3 hingga 5 paragraf. Strategi membaca paling efisien adalah membaca pertanyaan terlebih dahulu selama 5 detik sebelum menyentuh teks, sehingga mata Anda memiliki radar yang jelas saat memindai bacaan.\n\nUntuk menentukan gagasan utama sebuah paragraf atau keseluruhan wacana, bedakan kalimat utama dari kalimat penjelas. Kalimat penjelas biasanya ditandai oleh angka statistik rinci, contoh kasus spesifik ("misalnya", "seperti"), kutipan narasumber, atau kata tunjuk rujukan balik ("hal tersebut", "kondisi ini", "mereka"). Gagasan utama sebuah bacaan multiparagraf harus merangkum benang merah seluruh paragraf: opsi yang terlalu sempit (hanya merangkum paragraf ke-3 saja) atau terlalu lebar (melampaui cakupan teks) wajib dieliminasi.\n\nKetika soal menanyakan simpulan tersirat (implisit), pegang teguh prinsip kesetiaan pada teks: simpulan yang benar harus diturunkan langsung dari fakta di dalam bacaan tanpa memasukkan opini pribadi atau asumsi luar teks. Waspadai opsi pengecoh yang menggunakan kata mutlak ekstrem seperti "seluruhnya", "satu-satunya penyebab", "tidak pernah", atau "pasti menggantikan total" padahal teks aslinya menggunakan bahasa terukur seperti "cenderung", "berpotensi", atau "salah satu faktor".',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Filter 3 Langkah Gagasan Utama & Simpulan Wacana:\n1. UJI CAKUPAN : Terlalu sempit (cuma 1 paragraf)? -> CORET.\n                 Terlalu luas (di luar bahasan teks)? -> CORET.\n2. UJI DIKSI   : Mengandung klaim ekstrem ("satu-satunya", "selalu", "mustahil")\n                 yang tidak tertulis di teks? -> CORET.\n3. TUJUAN TEKS :\n   - Teks Eksposisi/Sains : "Memaparkan mekanisme / menjelaskan dampak X terhadap Y"\n   - Teks Argumentasi     : "Meyakinkan pembaca perlunya kebijakan X berdasarkan bukti Y"\n   - Teks Deskripsi/Naratif: "Menggambarkan kondisi/pengalaman subjek X"',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Jika kalimat pertama sebuah paragraf disusul oleh kalimat kedua yang diawali kata pertentangan ("Namun,", "Akan tetapi,", "Sebaliknya,"), maka gagasan utama paragraf tersebut hampir selalu bergeser ke kalimat kedua setelah kata pertentangan itu!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nBacalah kutipan berikut:\n"Selama puluhan tahun, restorasi terumbu karang mengandalkan transplantasi fragmen karang secara manual yang memakan biaya besar dan cakupan areanya terbatas. Namun, riset akustik kelautan terbaru menunjukkan bahwa pemutaran rekaman suara ekosistem karang sehat melalui pengeras suara bawah air mampu menarik dua kali lebih banyak larva ikan dan invertebrata untuk menetap di terumbu yang rusak. Kehadiran biota muda ini mempercepat pembersihan alga pengganggu sehingga koloni karang baru dapat tumbuh alami."\nGagasan pokok kutipan di atas adalah...\nA. Tingginya biaya transplantasi fragmen terumbu karang secara manual di berbagai perairan.\nB. Peran ikan pemakan alga sebagai satu-satunya penentu keberhasilan pemulihan terumbu karang.\nC. Pemanfaatan pengayaan akustik bawah air untuk mempercepat pemulihan alami ekosistem terumbu karang.\nD. Penurunan populasi larva ikan dan invertebrata akibat kebisingan kapal di laut lepas.\nE. Penggantian seluruh metode transplantasi karang manual oleh teknologi pengeras suara bawah air.\n\nPembahasan:\n1. Kalimat pertama adalah pengantar latar belakang masalah lama, lalu kalimat kedua diawali kata "Namun," yang menggeser fokus utama paragraf ke temuan pengayaan akustik bawah air, diikuti kalimat ketiga yang menjelaskan mekanisme pemulihannya.\n2. Eliminasi A (terlalu sempit, hanya kalimat pertama), B (ekstrem "satu-satunya"), D (tidak dibahas kebisingan kapal), dan E (ekstrem "penggantian seluruh metode", tidak diklaim di teks).\n3. Opsi C merangkum inti kalimat kedua dan ketiga secara akurat dan proporsional.\nJawaban: C',
              },
            ],
          },
          {
            title: 'Evaluasi Klaim, Bukti Empiris & Memperkuat-Memperlemah Argumen',
            slug: 'evaluasi-struktur-argumen-ilmiah',
            estimatedReadMinutes: 14,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Tipe soal penalaran kritis yang paling menantang di Literasi Bahasa Indonesia dan Penalaran Umum adalah mengevaluasi argumen seorang ahli di dalam wacana: manakah fakta baru yang PALING MEMPERKUAT atau PALING MEMPERLEMAH klaim peneliti tersebut? Untuk menjawabnya secara objektif, kita harus mengurai argumen menjadi tiga komponen: Klaim (kesimpulan yang diperjuangkan), Bukti/Data (fakta yang diajukan), dan Asumsi Penghubung (jembatan tak tertulis antara bukti dan klaim).\n\nSebuah pernyataan baru akan MEMPERKUAT argumen apabila pernyataan tersebut mengonfirmasi asumsi penghubung, memberikan data empiris sejalan pada sampel representatif, atau menutup kemungkinan adanya faktor penyebab alternatif (variabel pengganggu). Sebaliknya, sebuah pernyataan baru akan MEMPERLEMAH argumen apabila menunjukkan adanya penyebab lain di balik data tersebut (korelasi bukan kausalitas), membuktikan bahwa sampelnya bias, atau menunjukkan bahwa efek yang diklaim tetap terjadi meskipun faktor penyebabnya dihilangkan.\n\nPerhatikan perbedaan antara "memperlemah argumen" dan "sekadar tidak relevan". Opsi yang membicarakan topik sampingan (misalnya harga alat laboratorium ketika klaimnya membahas efektivitas biologis vaksin) berstatus tidak relevan dan bukan pelemah argumen yang valid.',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.wacanaArgumen,
                caption: 'Skema pembedahan Bukti, Asumsi Penghubung, dan Klaim dalam mengevaluasi argumen wacana',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Anatomi Evaluasi Argumen Kritis:\n[Bukti Data X]  +  (Asumsi Tersembunyi: Tidak ada variabel pengganggu Z)  ===>  [Klaim: X menyebabkan Y]\n\nCara MEMPERKUAT Klaim "X menyebabkan Y":\n- Tunjukkan saat X ditingkatkan, Y konsisten naik pada kelompok kontrol terukur.\n- Tunjukkan variabel pengganggu Z sudah dikendalikan / tidak berpengaruh.\n\nCara MEMPERLEMAH Klaim "X menyebabkan Y":\n- Tunjukkan variabel ketiga Z-lah yang sebenarnya menyebabkan Y (bukan X).\n- Tunjukkan hubungan terbalik (Y yang menyebabkan X), atau X ada tetapi Y tidak terjadi.',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'PERINGATAN',
                textContent:
                  'Waspadai jebakan korelasi semu! Jika teks menyatakan "Kota dengan banyak jalur sepeda memiliki angka obesitas rendah, maka pembangunan jalur sepeda menurunkan obesitas", pelemah terkuatnya adalah bukti bahwa warga yang sudah gemar berolahraga memang memilih pindah ke kota berjalur sepeda.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSeorang peneliti pendidikan menyatakan: "Sekolah menengah yang menerapkan kebijakan larangan ponsel di ruang kelas sejak awal semester mencatat kenaikan rata-rata nilai ujian matematika sebesar 12 persen. Hal ini membuktikan bahwa pembatasan akses ponsel di kelas secara langsung meningkatkan kemampuan numerasi siswa."\nManakah temuan berikut yang, jika benar, PALING MEMPERLEMAH simpulan peneliti tersebut?\nA. Sebagian siswa merasa keberatan dengan kebijakan penitipan ponsel di loker pagi hari.\nB. Sekolah yang menerapkan larangan ponsel tersebut pada semester yang sama juga menambah dua jam klinik pendalaman matematika setiap pekan.\nC. Kebijakan larangan ponsel tidak memerlukan anggaran infrastruktur besar dari pihak sekolah.\nD. Guru mata pelajaran bahasa juga melaporkan siswa lebih jarang mengantuk saat jam pelajaran berlangsung.\nE. Di beberapa sekolah lain, ponsel sesekali digunakan untuk mengakses aplikasi kalkulator grafik.\n\nPembahasan:\n1. Identifikasi Bukti & Klaim: Bukti = sekolah pelarang ponsel mengalami kenaikan nilai matematika 12%. Klaim = larangan ponsel secara langsung menjadi penyebab kenaikan nilai matematika.\n2. Cari celah Asumsi Penghubung: peneliti berasumsi tidak ada intervensi akademik lain di semester yang sama yang ikut mendongkrak nilai matematika.\n3. Opsi B menghadirkan variabel pengganggu langsung (penambahan 2 jam klinik pendalaman matematika per pekan pada semester yang sama), sehingga meruntuhkan kepastian bahwa kenaikan 12% murni disebabkan oleh larangan ponsel.\nJawaban: B',
              },
            ],
          },
        ],
      },
      {
        title: 'Sintesis Antarteks & Verifikasi Infografik Wacana',
        orderIndex: 2,
        lessons: [
          {
            title: 'Membandingkan Sudut Pandang Dua Teks Sains & Sosial Humaniora',
            slug: 'perbandingan-sudut-pandang-wacana',
            estimatedReadMinutes: 12,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Dalam paket Literasi Bahasa Indonesia, sering disajikan Teks 1 dan Teks 2 yang membahas fenomena induk yang sama (misalnya transisi kendaraan listrik, kecerdasan buatan di dunia medis, atau ketahanan pangan lokal) tetapi dari kacamata berbeda. Soal biasanya menanyakan hubungan kedua teks, persamaan sikap penulis, atau perbedaan fokus pembahasan.\n\nTerdapat empat pola relasi antarteks yang paling umum muncul. Pertama, pola saling melengkapi aspek: Teks 1 membahas manfaat teknis suatu inovasi, sedangkan Teks 2 membahas tantangan regulasi atau dampak lingkungannya. Kedua, pola umum-khusus: Teks 1 memaparkan fenomena global secara makro, sedangkan Teks 2 menyajikan studi kasus spesifik di satu daerah Indonesia. Ketiga, pola sebab-solusi: Teks 1 membedah akar krisis, sedangkan Teks 2 menawarkan alternatif kebijakan penyelesaiannya. Keempat, pola kontradiksi/perdebatan: kedua penulis mengambil simpulan yang berseberangan terhadap isu yang sama.\n\nSaat merumuskan perbedaan kedua teks, gunakan teknik matriks dua kolom di kertas coretan: tulis 3 kata kunci fokus Teks 1 di kiri dan 3 kata kunci fokus Teks 2 di kanan. Pastikan opsi jawaban yang Anda pilih mewakili Teks 1 dan Teks 2 secara berurutan tanpa terbalik posisinya!',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '4 Pola Hubungan Teks 1 & Teks 2 di SNBT:\n1. Komplementer Aspek : Teks 1 fokus peluang ekonomi  | Teks 2 fokus dampak ekologis\n2. Deduktif - Studi Kasus: Teks 1 tren umum nasional   | Teks 2 contoh nyata di satu wilayah\n3. Masalah - Mitigasi : Teks 1 memetakan risiko bahaya | Teks 2 menjelaskan solusi pencegahan\n4. Kontra - Perspektif: Teks 1 mendukung kebijakan X   | Teks 2 mengkritisi kelemahan X\n\nCek Keberpihakan Penulis:\n- Objektif/Netral : Menyajikan data dua sisi tanpa ajakan memihak.\n- Kritis/Waspada  : Mengakui manfaat awal, namun menekankan risiko yang belum tertangani.\n- Optimistis/Mendukung: Menunjukkan bukti keberhasilan dan mendorong perluasan penerapan.',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Periksa urutan penyebutan di opsi jawaban dengan ekstra teliti! Pembuat soal sering menaruh opsi pengecoh yang isinya 100% akurat, tetapi menukar label "Teks 1 menguraikan B, sedangkan Teks 2 menguraikan A" padahal di soal B ada di Teks 2.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nTeks 1:\nDesalinasi air laut berbasis membran osmosis balik kini mampu menyuplai hingga 40 persen kebutuhan air bersih di wilayah kepulauan gersang. Efisiensi pompa pemulihan tekanan generasi terbaru berhasil memangkas konsumsi listrik proses penyaringan hingga sepertiga dibandingkan satu dekade silam.\n\nTeks 2:\nPembuangan limbah air garam pekat (brine) sisa instalasi desalinasi kembali ke perairan dangkal berisiko meningkatkan salinitas lokal dan menurunkan kadar oksigen terlarut. Tanpa pipa difusi laut dalam, organisme bentik seperti lamun dan karang di sekitar titik pembuangan dapat mengalami stres osmotik berat.\n\nPerbedaan fokus penyajian antara Teks 1 dan Teks 2 yang paling tepat adalah...\nA. Teks 1 membahas sejarah kegagalan desalinasi, sedangkan Teks 2 membahas penghematan energi pompa.\nB. Teks 1 menguraikan kemajuan efisiensi teknologi desalinasi, sedangkan Teks 2 menyoroti risiko ekologis limbahnya.\nC. Teks 1 menolak pembangunan instalasi desalinasi, sedangkan Teks 2 mendukung perluasan desalinasi pesisir.\nD. Teks 1 menyoroti kerusakan padang lamun, sedangkan Teks 2 menjelaskan suplai air bersih kepulauan.\nE. Kedua teks sama-sama membuktikan bahwa desalinasi tidak layak diterapkan di wilayah kepulauan.\n\nPembahasan:\n1. Kata kunci Teks 1: suplai air bersih 40%, efisiensi pompa memangkas konsumsi listrik -> fokus pada manfaat dan kemajuan efisiensi teknologi.\n2. Kata kunci Teks 2: limbah brine pekat, kenaikan salinitas, risiko stres osmotik organisme bentik -> fokus pada dampak/risiko ekologis apabila tidak dimitigasi.\n3. Cek urutan Teks 1 lalu Teks 2: Opsi B cocok secara isi maupun urutan (sedangkan Opsi D sengaja dibalik untuk menjebak pembaca terburu-buru).\nJawaban: B',
              },
            ],
          },
          {
            title: 'Verifikasi Pernyataan Benar-Salah Berdasarkan Tabel & Teks Ilmiah',
            slug: 'verifikasi-fakta-opini-wacana',
            estimatedReadMinutes: 12,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Format soal tabel verifikasi pernyataan (menentukan Benar/Salah atau Sesuai/Tidak Sesuai untuk 4 sampai 5 butir klaim sekaligus) menguji ketelitian silang antara narasi teks dan data numerik pelengkap. Tantangan terbesarnya bukan pada kerumitan bahasa, melainkan pada jebakan perubahan satuan, pergeseran rentang waktu, dan pencampuradukan antara jumlah absolut dengan persentase.\n\nSebagai contoh, apabila sebuah tabel melaporkan bahwa pangsa energi surya meningkat dari 8 persen (tahun 2020) menjadi 12 persen (tahun 2025), ada dua cara berbeda menyatakan kenaikan tersebut: terjadi kenaikan sebesar 4 poin persentase (12 - 8 = 4), ATAU terjadi peningkatan relatif sebesar 50 persen terhadap porsi awal ((12 - 8)/8 * 100% = 50%). Pembuat soal kerap memancing kesalahan siswa dengan menulis "pangsa meningkat 4 persen dari kapasitas awal" atau mengklaim "jumlah produksi turun" padahal hanya persentase porsinya yang turun di tengah kue total produksi yang membesar.\n\nSaat memverifikasi kalimat fakta vs opini di dalam wacana jurnalistik-ilmiah, ingat patokan objektifnya: fakta adalah peristiwa yang telah terjadi dan memiliki parameter terverifikasi (angka pengukuran, tanggal kejadian, lokasi, hasil observasi tercatat), sedangkan opini/prediksi ditandai oleh kata penilaian subjektif ("cukup memuaskan", "sangat mengkhawatirkan") atau proyeksi masa depan yang belum terjadi ("diperkirakan akan", "sebaiknya pemerintah").',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '4 Jebakan Klasik Verifikasi Data Wacana:\n1. Porsi (%) vs Nilai Absolut : Persentase turun BELUM TENTU jumlah aslinya turun jika totalnya naik besar!\n2. Poin Persentase vs % Relatif: Naik dari 10% ke 15% = naik 5 poin persentase = naik 50% secara relatif.\n3. Kata Kualifikasi Kuantitas :\n   - "Mayoritas / Sebagian besar" === wajib > 50% dari total\n   - "Hampir separuh"             === sekitar 45% - 49% (kurang dari 50%)\n   - "Seluruh / Tanpa terkecuali" === wajib 100%\n4. Batas Waktu & Wilayah      : Cek apakah klaim menyebut "setiap tahun" padahal ada 1 tahun yang stagnan!',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Jika data grafik tahun 2021-2025 berturut-turut adalah 120, 135, 135, 150, dan 170 ton, pernyataan "Volume panen selalu meningkat setiap tahun selama periode 2021-2025" bernilai SALAH karena pada 2022 ke 2023 nilainya stagnan (tetap 135 ton)!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nBerdasarkan laporan Dinas Perpustakaan Kota X, total kunjungan pembaca pada tahun 2024 tercatat sebanyak 100.000 kunjungan (60% pelajar SMA, 25% mahasiswa, 15% umum). Pada tahun 2025, total kunjungan melonjak menjadi 150.000 kunjungan dengan komposisi 50% pelajar SMA, 30% mahasiswa, dan 20% umum.\nManakah pernyataan berikut yang SESUAI dengan data laporan tersebut?\nA. Jumlah kunjungan pelajar SMA pada tahun 2025 mengalami penurunan dibandingkan tahun 2024.\nB. Lebih dari separuh pengunjung perpustakaan pada tahun 2025 berasal dari kalangan non-pelajar SMA.\nC. Jumlah kunjungan pelajar SMA bertambah sebanyak 15.000 kunjungan meskipun persentase porsinya turun.\nD. Kunjungan kelompok umum pada tahun 2024 lebih banyak daripada kunjungan mahasiswa tahun 2024.\nE. Kenaikan jumlah kunjungan mahasiswa dari tahun 2024 ke 2025 kurang dari 10.000 kunjungan.\n\nPembahasan:\n1. Hitung nilai absolut pelajar SMA: tahun 2024 = 60% * 100.000 = 60.000 kunjungan. Tahun 2025 = 50% * 150.000 = 75.000 kunjungan.\n2. Terlihat jelas bahwa meskipun porsi persentasenya turun dari 60% ke 50%, jumlah kunjungan absolut pelajar SMA justru NAIK dari 60.000 menjadi 75.000 (bertambah 15.000 kunjungan). Ini menggugurkan A dan membuktikan C benar!\n3. Verifikasi cepat opsi lain: B salah (non-SMA 2025 tepat 50%, bukan "lebih dari separuh"); D salah (15% < 25%); E salah (mahasiswa naik dari 25.000 ke 45.000 = naik 20.000).\nJawaban: C',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 6: PENALARAN MATEMATIKA (PM)
  // =========================================================================
  {
    title: 'Penalaran Matematika (PM): Pemodelan Kontekstual, Peluang & Data',
    slug: 'penalaran-matematika-kontekstual-snbt',
    description:
      'Ubah soal cerita panjang SNBT menjadi model matematika ringkas pada topik aritmetika sosial, tarif progresif, geometri ruang kontekstual, peluang bersyarat, dan analisis laju pertumbuhan statistik.',
    category: 'UTBK-SNBT',
    level: 'INTERMEDIATE',
    isFree: false,
    thumbnailUrl: THUMB.matematika,
    modules: [
      {
        title: 'Pemodelan Aritmetika Sosial, Rasio & Optimasi Ruang',
        orderIndex: 1,
        lessons: [
          {
            title: 'Aritmetika Sosial, Bunga Majemuk, Diskon Bertingkat & Tarif Progresif',
            slug: 'aritmetika-sosial-tarif-progresif',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Penalaran Matematika (PM) menguji kemampuan menerjemahkan wacana dunia nyata seperti skema diskon ritel, pajak progresif, cicilan koperasi, atau pembagian keuntungan usaha menjadi persamaan aljabar yang presisi. Kesalahan paling umum pada diskon bertingkat (misalnya tertulis "Diskon 30% + 20%") adalah menjumlahkan persentase secara langsung menjadi 50%. Secara matematis, diskon kedua dihitung dari harga yang SUDAH dipotong diskon pertama, sehingga faktor pengali harganya adalah (1 - 0,30) * (1 - 0,20) = 0,70 * 0,80 = 0,56, artinya total diskon efektifnya 44%.\n\nPrinsip serupa membedakan bunga tunggal dan bunga majemuk. Bunga tunggal dihitung tetap dari modal awal M0 pada setiap periode: Mn = M0 * (1 + n * i). Sebaliknya, bunga majemuk menghitung bunga di atas akumulasi modal plus bunga periode sebelumnya: Mn = M0 * (1 + i)^n.\n\nPada soal tarif progresif (seperti tagihan air PDAM, tarif parkir per jam, atau pajak penghasilan berlapis), pecahlah konsumsi total ke dalam blok-blok kuota sesuai tabel aturan. Misalnya 10 m^3 pertama dikenai tarif blok I, 10 m^3 berikutnya dikenai tarif blok II, dan hanya kelebihan sisanya yang dikenai tarif blok III.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Diskon Bertingkat d1% lalu d2%:\n   - Harga Akhir    = Harga_Awal * (1 - d1/100) * (1 - d2/100)\n   - Diskon Efektif = d1 + d2 - (d1 * d2)/100  (dalam %)\n\n2. Untung/Rugi terhadap Harga Beli (Modal M):\n   - Harga Jual     = M * (1 + p/100)  untuk untung p%\n   - Modal Awal M   = Harga_Jual / (1 + p/100)  [JANGAN kurangi p% dari Harga Jual!]\n\n3. Bunga Tunggal vs Bunga Majemuk (Modal M0, suku bunga i per periode, n periode):\n   - Bunga Tunggal  : Mn = M0 * (1 + n * i)\n   - Bunga Majemuk  : Mn = M0 * (1 + i)^n',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Jika seorang pedagang menjual barang seharga Rp240.000 dan memperoleh untung 20%, modal belinya BUKAN Rp240.000 dikurangi 20% (Rp192.000)! Modal selalu 100%, sehingga Harga Jual = 120% * Modal -> Modal = 240.000 / 1,2 = Rp200.000.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebuah toko buku pendidikan menawarkan dua skema promosi untuk paket buku persiapan PTN berlabel harga Rp250.000. Toko A memberikan diskon bertingkat 20% + 10%, sedangkan Toko B memberikan potongan harga langsung Rp65.000 tanpa diskon tambahan. Pernyataan manakah yang benar?\nA. Harga akhir di Toko A sama dengan harga akhir di Toko B, yaitu Rp175.000.\nB. Harga akhir di Toko A lebih murah Rp5.000 dibandingkan Toko B.\nC. Harga akhir di Toko B lebih murah Rp5.000 dibandingkan Toko A.\nD. Harga akhir di Toko A adalah Rp175.000 sehingga lebih hemat Rp10.000.\nE. Diskon efektif di Toko A setara dengan potongan 30% atau Rp75.000.\n\nPembahasan:\n1. Hitung harga akhir di Toko A (diskon bertingkat 20% dilanjutkan 10%): Harga_A = 250.000 * (1 - 0,20) * (1 - 0,10) = 250.000 * 0,8 * 0,9 = 250.000 * 0,72 = Rp180.000.\n2. Hitung harga akhir di Toko B (potongan tunai Rp65.000): Harga_B = 250.000 - 65.000 = Rp185.000.\n3. Bandingkan keduanya: Rp180.000 lebih murah Rp5.000 dibandingkan Rp185.000.\nJawaban: B',
              },
            ],
          },
          {
            title: 'Pemodelan Geometri Ruang, Debit Fluida & Optimasi Lintasan',
            slug: 'pemodelan-geometri-debit-kontekstual',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Wacana geometri kontekstual di Penalaran Matematika biasanya menggabungkan bangun ruang tiga dimensi (tabung, kerucut, prisma atap rumah, tandon air) dengan laju perubahan terhadap waktu seperti debit pengisian keran, kecepatan putaran roda gigi, atau jarak pandang menara pengawas. Langkah pertama yang wajib dilakukan sebelum menulis rumus volume adalah menyamakan seluruh satuan panjang! Ingat konversi vital: 1 liter setara tepat dengan 1 dm^3 atau 1.000 cm^3, sedangkan 1 m^3 setara dengan 1.000 liter.\n\nPada soal laju kerja bersama (dua pompa mengisi tandon sementara terdapat satu celah kebocoran, atau dua mesin mencetak dokumen bersama-sama), jumlahkan laju kerja per satuan waktunya, bukan waktunya! Jika Pompa A mengisi penuh dalam tA menit dan Pompa B mengisi penuh dalam tB menit, maka dalam 1 menit keduanya mengisi sebesar (1/tA + 1/tB) bagian tandon.\n\nUntuk soal lintasan terpendek semut atau kabel yang merambat di permukaan luar kubus/tabung dari satu sudut ke sudut seberang, bukalah jaring-jaring bangun ruang tersebut menjadi bidang datar dua dimensi terlebih dahulu. Jarak terpendek di permukaan ruang adalah garis lurus hipotenusa Pythagoras pada bidang jaring-jaring yang telah direbahkan.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Konversi Satuan Volume & Debit:\n- 1 m^3 = 1.000 dm^3 = 1.000 liter\n- 1 liter = 1 dm^3 = 1.000 cm^3 = 1.000 mL\n- Waktu = Volume_Target / Debit_Bersih, dengan Debit_Bersih = Sum(Q_masuk) - Sum(Q_keluar)\n\nLaju Kerja Bersama (Pekerja A butuh waktu tA, Pekerja B butuh waktu tB):\n- 1 / t_gabungan = 1 / tA + 1 / tB   ===>   t_gabungan = (tA * tB) / (tA + tB)\n\nVolume Bangun Ruang Sering Diujikan:\n- Prisma / Tabung : V = Luas_Alas * Tinggi\n- Limas / Kerucut : V = (1/3) * Luas_Alas * Tinggi\n- Bola            : V = (4/3) * pi * r^3,  Luas Permukaan = 4 * pi * r^2',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Ubah satuan sentimeter (cm) langsung menjadi desimeter (dm) SEBELUM dipangkatkan dalam rumus volume! Mengubah r = 70 cm menjadi 7 dm jauh lebih aman daripada menghitung 70^2 * 100 lalu lupa membagi 1.000 saat mengubah cm^3 ke liter.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebuah tandon air berbentuk tabung tegak memiliki jari-jari alas 70 cm dan mula-mula dalam keadaan kosong. Tandon tersebut diisi menggunakan dua pipa masuk dengan debit masing-masing 18 liter/menit dan 14 liter/menit. Akibat katup penguras bawah yang kurang rapat, air merembes keluar secara konstan dengan laju 4 liter/menit. Berapa menit waktu yang diperlukan hingga ketinggian air di dalam tandon mencapai 100 cm? (Gunakan pi = 22/7)\nA. 45 menit\nB. 50 menit\nC. 55 menit\nD. 60 menit\nE. 65 menit\n\nPembahasan:\n1. Konversi ukuran ke desimeter (dm) agar volume langsung dalam satuan liter (dm^3): r = 70 cm = 7 dm dan tinggi air target h = 100 cm = 10 dm.\n2. Hitung volume target air: V = pi * r^2 * h = (22/7) * 7 * 7 * 10 = 22 * 7 * 10 = 1.540 dm^3 = 1.540 liter.\n3. Hitung debit bersih pengisian: Q_bersih = 18 + 14 - 4 = 28 liter/menit.\n4. Waktu yang dibutuhkan: t = V / Q_bersih = 1.540 / 28 = 55 menit.\nJawaban: C',
              },
            ],
          },
        ],
      },
      {
        title: 'Peluang Kejadian & Interpretasi Data Statistik',
        orderIndex: 2,
        lessons: [
          {
            title: 'Peluang Bersyarat, Frekuensi Harapan & Pengambilan Sampel',
            slug: 'peluang-bersyarat-kontekstual-pm',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Soal peluang di Penalaran Matematika sering disajikan dalam bentuk tabel silang dua arah (tabel kontingensi hasil survei atau uji medis) maupun skenario pengambilan sampel tanpa pengembalian. Pada tabel silang dua arah, bacalah kalimat pertanyaan dengan cermat untuk menentukan siapa ruang sampel penyebutnya! Frasa "Jika dipilih satu siswa secara acak dari SELURUH responden, peluang terpilihnya siswa kelas 12 yang gemar fisika" memakai total seluruh responden sebagai penyebut. Namun, frasa "Jika dipilih satu siswa dari kelompok KELAS 12, peluang ia gemar fisika" adalah peluang bersyarat P(Fisika | Kelas 12) yang hanya memakai jumlah siswa kelas 12 sebagai penyebut.\n\nKetika soal memuat kata kunci "minimal satu", "paling sedikit satu", atau "tidak semuanya gagal", menghitung satu per satu seluruh kombinasi akan menguras waktu ujian. Gunakan prinsip peluang komplemen: P(minimal satu berhasil) = 1 - P(semuanya gagal). Dengan satu pengurangan sederhana, tiga atau empat kasus terpisah langsung terwakili.\n\nBedakan pula pengambilan sampel acak SEKALIGUS (atau berurutan tanpa pengembalian) dengan pengambilan DENGAN pengembalian. Pengambilan k objek sekaligus dari total N objek diselesaikan paling rapi menggunakan kombinasi C(N, k) karena urutan pengambilan tidak memengaruhi isi genggaman akhir.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Rumus Inti Peluang Kontekstual:\n1. Peluang Komplemen ("Minimal 1 sukses") : P(A) = 1 - P(A^c) = 1 - P(0 sukses)\n2. Gabungan Dua Kejadian ("A atau B")     : P(A u B) = P(A) + P(B) - P(A n B)\n3. Kejadian Saling Bebas ("A dan B")      : P(A n B) = P(A) * P(B)\n4. Peluang Bersyarat ("A jika diketahui B"): P(A | B) = P(A n B) / P(B) = n(A n B) / n(B)\n5. Frekuensi Harapan dari N percobaan     : Fh(A) = N * P(A)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Pada soal tabel dua arah (misalnya Baris = Jenis Kelamin, Kolom = Pilihan Prodi), lingkari segera frasa setelah kata "dari" atau "di antara" pada kalimat pertanyaan. Angka total dari kelompok yang dilingkari itulah penyebut pecahan peluang Anda!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebuah kotak komponen praktikum elektronika berisi 5 sensor ultrasonik berfungsi baik dan 3 sensor rusak yang kemasannya identik. Jika seorang asisten laboratorium mengambil 2 sensor sekaligus secara acak, berapakah peluang terpilihnya PALING SEDIKIT satu sensor yang berfungsi baik?\nA. 15/28\nB. 18/28\nC. 21/28\nD. 25/28\nE. 27/28\n\nPembahasan:\n1. Total sensor di kotak N = 5 + 3 = 8 sensor. Banyak cara memilih 2 sensor sekaligus dari 8 sensor adalah n(S) = C(8, 2) = (8 * 7) / 2 = 28 cara.\n2. Gunakan komplemen dari "paling sedikit 1 baik", yaitu kejadian "kedua sensor yang terambil semuanya rusak".\n3. Banyak cara terambil 2 sensor rusak dari 3 sensor rusak yang ada: n(2 rusak) = C(3, 2) = 3 cara.\n4. Peluang komplemen P(2 rusak) = 3/28. Maka P(minimal 1 baik) = 1 - 3/28 = 25/28.\nJawaban: D',
              },
            ],
          },
          {
            title: 'Ukuran Pemusatan, Sebaran & Analisis Laju Pertumbuhan Data',
            slug: 'analisis-tren-laju-pertumbuhan',
            estimatedReadMinutes: 14,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Statistika di Penalaran Matematika menitikberatkan pemahaman konseptual atas rata-rata gabungan, median data berkelompok/diagram batang, serta perilaku ukuran sebaran (jangkauan, simpangan kuartil, simpangan baku) ketika seluruh data dimodifikasi. Aturan emas perubahan data yang wajib dikuasai di luar kepala: apabila setiap data dikali konstanta k lalu ditambah c, maka semua ukuran PEMUSATAN (rata-rata, median, modus, kuartil) ikut dikali |k| (atau k) dan ditambah c, sedangkan semua ukuran SEBARAN (jangkauan, jangkauan antarkuartil, simpangan rata-rata, simpangan baku) HANYA dikali |k| dan TIDAK berubah oleh penjumlahan c!\n\nUntuk menghitung rata-rata gabungan dua kelompok tanpa perkalian angka ribuan, gunakan teknik simpangan (deviasi) terhadap nilai acuan atau perbandingan jarak bobot. Jika Kelompok 1 (n1 orang, rata-rata x1) digabung dengan Kelompok 2 (n2 orang, rata-rata x2), rata-rata gabungannya selalu membagi selisih jarak antara x1 dan x2 berbanding terbalik dengan rasio jumlah anggotanya (n2 : n1).\n\nKetika menganalisis grafik pertumbuhan tahunan, perhatikan perbedaan kemiringan segmen garis (kenaikan absolut terbesar: y2 - y1 tertinggi) dengan laju pertumbuhan persentase terbesar ((y2 - y1)/y1 * 100%). Kenaikan absolut yang sama besar akan menghasilkan persentase pertumbuhan yang lebih tinggi apabila terjadi dari titik awal y1 yang lebih kecil.',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.statistikPertumbuhan,
                caption: 'Perbandingan kenaikan absolut dengan laju pertumbuhan relatif tahunan pada grafik data',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Rata-Rata Gabungan:\n   x_gab = (n1 * x1 + n2 * x2) / (n1 + n2)\n\n2. Efek Transformasi Linear (Setiap data x_i diubah menjadi y_i = a * x_i + b):\n   - Pemusatan (Mean, Median, Modus) : Ikut dikali DAN ditambah -> y_bar = a * x_bar + b\n   - Sebaran (Jangkauan, Qd, s)      : HANYA dikali |a| (penjumlahan b diabaikan!) -> s_y = |a| * s_x\n\n3. Laju Pertumbuhan Relatif Periode t-1 ke t:\n   g (%) = ((Nilai_t - Nilai_{t-1}) / Nilai_{t-1}) * 100%',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'TIP',
                textContent:
                  'Saat mencari median dari diagram batang frekuensi dengan N data (pastikan data sudah terurut!), hitung dulu total frekuensi N. Jika N ganjil, median adalah data ke-(N+1)/2; jika N genap, median adalah rata-rata data ke-(N/2) dan data ke-(N/2 + 1).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nRata-rata nilai ujian praktikum kimia dari 18 siswa kelas XII IPA-1 adalah 76. Setelah 2 siswa yang mengikuti ujian susulan ditambahkan, rata-rata nilai seluruh 20 siswa tersebut naik menjadi 77. Jika selisih nilai kedua siswa ujian susulan tersebut adalah 6 poin, maka nilai tertinggi di antara kedua siswa susulan itu adalah...\nA. 83\nB. 85\nC. 87\nD. 89\nE. 92\n\nPembahasan:\n1. Hitung total nilai awal 18 siswa: Jumlah_18 = 18 * 76 = 1.368.\n2. Hitung total nilai keseluruhan 20 siswa: Jumlah_20 = 20 * 77 = 1.540.\n3. Jumlah nilai kedua siswa susulan (misalkan a dan b dengan a > b): a + b = 1.540 - 1.368 = 172.\n4. Diketahui selisih nilai keduanya a - b = 6. Jumlahkan kedua persamaan: (a + b) + (a - b) = 172 + 6 -> 2a = 178 -> a = 89 (dan b = 83).\nJawaban: D',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 7: LITERASI BAHASA INGGRIS SNBT
  // =========================================================================
  {
    title: 'Literasi Bahasa Inggris SNBT: Reading Comprehension, Tone & Paired Passages',
    slug: 'literasi-bahasa-inggris-snbt',
    description:
      'Kuasai teknik membaca aktif teks akademik berbahasa Inggris untuk menjawab soal gagasan utama, parafrasa kalimat, kosakata kontekstual, nada sikap penulis, hingga sintesis utas diskusi multipenulis.',
    category: 'Bahasa Inggris',
    level: 'INTERMEDIATE',
    isFree: true,
    thumbnailUrl: THUMB.bahasa,
    modules: [
      {
        title: 'Main Idea, Purpose & Contextual Vocabulary',
        orderIndex: 1,
        lessons: [
          {
            title: 'Main Idea, Primary Purpose & Supporting Details in Academic Texts',
            slug: 'main-idea-vs-supporting-detail',
            estimatedReadMinutes: 13,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Teks Literasi Bahasa Inggris di UTBK-SNBT didominasi oleh artikel sains populer, kesehatan masyarakat, sosiologi, dan lingkungan sepanjang 200 hingga 350 kata. Pertanyaan seperti "What is the passage mainly about?", "What is the author\'s primary purpose?", atau "Which title best summarizes the text?" menguji kemampuan Anda memisahkan payung gagasan utama (main idea) dari rincian pendukung (supporting details).\n\nUntuk memetakan struktur teks dalam 30 detik, bacalah kalimat pertama dan terakhir paragraf pembuka (tempat thesis statement biasanya diletakkan), lalu baca kalimat pertama (topic sentence) dari setiap paragraf berikutnya. Perhatikan kata transisi penanda arah pikiran penulis: kata seperti "However", "Yet", "Nevertheless", dan "Contrary to popular belief" menandai pergeseran dari pandangan lama menuju argumen inti penulis yang sesungguhnya.\n\nSaat memilih jawaban Primary Purpose, perhatikan kata kerja pembuka pada opsi A sampai E! Kata kerja "To describe / To explain / To examine" cocok untuk teks eksposisi objektif; "To argue / To advocate / To challenge" cocok untuk teks beropini kuat yang menolak atau mengusulkan kebijakan; sedangkan "To compare / To contrast" menuntut teks benar-benar menimbang dua subjek secara seimbang, bukan sekadar menyebut satu contoh pembanding di satu kalimat kecil.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Kamus Verba Tujuan Penulis (Author Purpose Verbs):\n- Netral / Eksposisi : to explain, to illustrate, to examine, to outline, to trace\n- Argumentatif       : to argue for/against, to advocate, to refute, to criticize, to urge\n- Evaluatif          : to assess, to weigh the pros and cons, to highlight limitations\n\nUji Eliminasi Opsi Main Idea:\n1. Too Narrow : Hanya menyalin fakta 1 paragraf / 1 contoh kasus spesifik.\n2. Too Broad  : Topik terlalu umum (misal "Climate change in Asia" padahal teks khusus bahas gambut Kalimantan).\n3. Distorted  : Memutarbalikkan sebab-akibat atau menyelipkan kata ekstrem (solely, completely, never).',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Pada soal detail negatif ("All of the following are mentioned in the passage EXCEPT..." atau "Which statement is NOT true?"), jangan membaca ulang seluruh teks dari awal! Ambil kata benda unik/angka/tahun dari tiap opsi, lalu pindai (scan) lokasinya di paragraf.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nRead the following excerpt:\n"For decades, forest ecologists viewed trees primarily as solitary competitors fighting for sunlight and soil minerals. Recent isotope-tracing experiments, however, reveal that underground mycorrhizal fungal networks link the root systems of neighboring trees across species boundaries. Through these microscopic filaments, mature canopy trees transfer surplus carbon and nitrogen to shaded seedlings, measurably increasing juvenile survival rates during seasonal droughts."\n\nWhat is the primary purpose of the excerpt?\nA. To urge forestry departments to ban commercial timber harvesting in temperate forests.\nB. To explain how recent experimental findings revise an older view of resource interaction among forest trees.\nC. To classify all known species of mycorrhizal fungi found in tropical soil ecosystems.\nD. To prove that shaded seedlings no longer require sunlight to perform photosynthesis.\nE. To compare the financial costs of isotope-tracing experiments with traditional soil sampling.\n\nPembahasan:\n1. Kalimat pertama menyajikan pandangan lama ("For decades... solitary competitors"). Kalimat kedua memiliki penanda "however" yang memperkenalkan temuan eksperimen baru tentang jaringan jamur bawah tanah, dilanjutkan kalimat ketiga tentang dampaknya bagi bibit pohon.\n2. Evaluasi verba dan isi opsi: A (to urge... ban harvesting = tidak dibahas), C (to classify all species = terlalu luas/tidak ada klasifikasi), D (no longer require sunlight = distorsi ekstrem), E (financial costs = tidak disebut).\n3. Opsi B ("To explain how recent experimental findings revise an older view...") menangkap struktur kontras pandangan lama vs bukti eksperimen baru secara utuh.\nJawaban: B',
              },
            ],
          },
          {
            title: 'Contextual Vocabulary, Restatement & Reference Resolution',
            slug: 'vocabulary-context-clues',
            estimatedReadMinutes: 13,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Soal kosakata dalam konteks ("The word X in paragraph 2 is closest in meaning to...") TIDAK menguji arti kamus paling populer, melainkan arti spesifik kata tersebut di dalam kalimat soal! Kata bahasa Inggris sehari-hari sering memiliki makna sekunder akademik: misalnya kata "address" dalam kalimat "to address the water shortage" bukan berarti alamat rumah, melainkan "menangani/mengatasi" (deal with / tackle); kata "novel" dalam "a novel battery architecture" bukan berarti buku cerita fiksi, melainkan "baru/inovatif" (new / innovative); dan kata "sound" dalam "a scientifically sound method" berarti "valid/kokoh".\n\nApabila Anda bertemu kosakata sulit yang belum pernah dilihat sebelumnya, gunakan empat petunjuk konteks (context clues) di kalimat sekitarnya: petunjuk sinonim/definisi (setelah koma, kata "or", atau "that is"), petunjuk antonim/kontras (setelah "unlike", "whereas", "although"), petunjuk contoh ("such as", "including"), serta petunjuk sebab-akibat ("because", "consequently").\n\nPada soal Restatement ("Which of the following best restates the underlined sentence?"), jangan terpikat oleh opsi yang mengulang banyak kosakata persis dari kalimat asli! Opsi pengecoh sering menyalin kata-kata aslinya tetapi menukar posisi subjek-objek atau mengubah hubungan sebab-akibat. Parafrasa yang benar mempertahankan struktur logika utama (misalnya klausa syarat atau pertentangan) menggunakan sinonim yang setara tanpa menambah maupun memotong inti informasi.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Polisemi Akademik yang Sering Menjebak di SNBT:\n- address (v)  = tackle / deal with (menangani)     | novel (adj)   = new / original (baru)\n- sound (adj)  = valid / reliable (kuat/sahih)      | yield (v/n)   = produce / harvest (menghasilkan)\n- harbor (v)   = contain / shelter (menyimpan)      | stem from (v) = originate from (berasal dari)\n- offset (v)   = counterbalance (mengimbangi)       | ubiquitous    = widespread / everywhere\n- mitigate (v) = alleviate / lessen (meredakan)     | ephemeral     = short-lived / temporary\n\nChecklist Soal Restatement (Parafrasa):\n1. Tandai konektor logika kalimat asli (Although / Because / Unless / Not only...).\n2. Pastikan opsi pilihan menjaga hubungan logika yang SAMA menggunakan sinonim.\n3. Eliminasi opsi yang mengubah derajat kepastian ("may reduce" diubah jadi "eliminates").',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Saat mengerjakan soal rujukan kata ganti ("The word \'they\' in line 6 refers to..."), jangan hanya memilih kata benda jamak terdekat di sebelah kirinya! Substitusikan kandidat kata benda tersebut menggantikan "they" lalu baca utuh kalimatnya untuk memastikan predikatnya masuk akal secara makna.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nRead the following sentence from an academic article:\n"Unless municipal governments pair electric bus subsidies with dedicated transit lanes, commuter travel times will remain stagnant despite lower tailpipe emissions."\n\nWhich of the following best restates the idea of the sentence above?\nA. Electric bus subsidies have failed to reduce tailpipe emissions in cities that lack dedicated transit lanes.\nB. Commuter travel times will improve only if city authorities combine electric bus incentives with exclusive bus lanes, even though emissions already drop.\nC. Dedicated transit lanes are more effective at cutting tailpipe emissions than providing financial subsidies for electric buses.\nD. Municipal governments should cancel electric bus subsidies until commuter traffic congestion disappears completely.\nE. Because electric buses move slower than diesel buses, cities must build wider highways for daily commuters.\n\nPembahasan:\n1. Bedah logika kalimat asli: "Unless A (subsidies + dedicated lanes), B (travel times remain stagnant / do not improve), despite C (lower emissions)." Ingat bahwa "Unless P, ~Q" setara secara logis dengan "Q only if P"!\n2. Terjemahkan: waktu tempuh komuter hanya akan membaik apabila pemerintah kota menggabungkan insentif/subsidi bus listrik dengan jalur khusus bus, meskipun emisi gas buang sudah turun.\n3. Opsi B memparafrasakan syarat "only if" dan konsesi "even though" secara akurat menggunakan sinonim (municipal governments -> city authorities, subsidies -> incentives, dedicated -> exclusive).\nJawaban: B',
              },
            ],
          },
        ],
      },
      {
        title: 'Inference, Author Tone & Paired Passages',
        orderIndex: 2,
        lessons: [
          {
            title: 'Author Attitude, Tone Spectrum & Logical Inference',
            slug: 'author-attitude-tone-inference',
            estimatedReadMinutes: 13,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Menentukan sikap atau nada penulis (Author\'s Tone / Attitude) di teks akademik UTBK jauh lebih mudah apabila Anda memahami satu konvensi penulisan ilmiah: penulis jurnal dan artikel sains hampir TIDAK PERNAH bersikap ekstrem emosional! Oleh sebab itu, kosakata nada ekstrem seperti "hostile" (bermusuhan), "indifferent / apathetic" (masa bodoh, padahal penulis bersusah payah menulis artikel panjang!), "cynical" (sinis), "outraged" (murka), atau "euphoric" hampir selalu merupakan opsi pengecoh.\n\nSebagian besar teks SNBT berada di spektrum tengah yang terukur. Apabila teks semata-mata menyajikan data hasil riset tanpa penilaian nilai baik-buruk, nadanya adalah "objective", "informative", "analytical", atau "neutral". Apabila penulis mendukung suatu inovasi tetapi tetap jujur mengakui kendala teknis yang harus dibenahi, nadanya adalah "cautiously optimistic" atau "balanced and supportive". Apabila penulis menyoroti risiko serius yang diabaikan banyak pihak, nadanya adalah "concerned" atau "critical" (kritis-analitis, bukan mencaci).\n\nUntuk soal Logical Inference ("What can be reasonably inferred from paragraph 3?"), bedakan inferensi logis dari spekulasi liar! Inferensi di ujian bahasa Inggris standar adalah kesimpulan jarak dekat yang pasti benar berdasarkan penggabungan satu atau dua kalimat di teks, bukan ramalan jauh di luar data bacaan.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Spektrum Kosakata Tone / Attitude SNBT:\n[POSITIF TERUKUR]         [NETRAL / ILMIAH]          [KRITIS / WASPADA]\n- cautiously optimistic   - objective / impartial    - concerned\n- supportive / approving  - analytical / explanatory - skeptical (meragukan bukti)\n- appreciative            - informative / factual    - critical / cautionary\n\nOpsi Pengecoh Ekstrem (95% SALAH di Teks Akademik):\n- indifferent / apathetic (acuh tak acuh)   - hostile / belligerent (bermusuhan)\n- sarcastic / mocking (mengejek)            - pessimistic / hopeless (putus asa)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Saat kalimat penutup penulis berbunyi "While X offers promising gains, long-term clinical trials remain essential before widespread adoption", perhatikan kombinasi kata "promising" (+) dan "remain essential" (kehati-hatian): itulah definisi buku teks dari nada "cautiously optimistic"!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nRead the passage below:\n"Sodium-ion batteries have emerged as a compelling alternative for grid-scale energy storage because sodium is orders of magnitude more abundant and inexpensive than lithium. Admittedly, current sodium-ion cells store roughly 25 percent less energy per kilogram, making them unsuitable for long-range passenger aircraft. For stationary solar farms where weight is negligible, however, early commercial deployments demonstrate reliable cycle stability even in sub-zero temperatures."\n\nThe author\'s attitude toward sodium-ion battery technology for grid storage can best be described as...\nA. Dismissive due to its low energy density.\nB. Indifferent toward its commercial viability.\nC. Cautiously supportive and analytical.\nD. Uncritically enthusiastic about its use in aviation.\nE. Hostile toward traditional lithium mining industries.\n\nPembahasan:\n1. Amati pilihan diksi penulis: penulis menggunakan kata positif terukur ("compelling alternative", "inexpensive", "reliable cycle stability"), sambil secara jujur memetakan batasannya ("Admittedly... 25 percent less energy per kilogram, making them unsuitable for... aircraft").\n2. Sikap yang mengakui keterbatasan aplikasi penerbangan namun mendukung penggunaannya untuk penyimpanan jaringan surya stasioner berbasis bukti adalah "cautiously supportive and analytical".\n3. Eliminasi A (dismissive = meremehkan total, salah), B (indifferent = tak peduli, salah), D (aviation justru disebut unsuitable), dan E (hostile = ekstrem tak berdasar).\nJawaban: C',
              },
            ],
          },
          {
            title: 'Paired Passages & Multi-Post Forum Thread Synthesis',
            slug: 'paired-passages-forum-synthesis',
            estimatedReadMinutes: 14,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Sejak format SNBT diperbarui, salah satu tipe wacana paling khas di Literasi Bahasa Inggris adalah utas forum diskusi daring (online discussion thread) yang memuat 4 hingga 6 unggahan singkat dari pengguna bernama berbeda (misalnya Maya, Liam, Nadia, dan Chen) yang menanggapi satu pertanyaan pemantik, di samping format klasik Paired Passages (Passage A dan Passage B).\n\nKunci menaklukkan soal utas diskusi adalah memberi label sikap satu kata pada setiap nama pengunggah tepat saat membaca pertama kali: apakah ia Setuju penuh (+), Setuju dengan syarat (+/-), Menolak (-), atau Menggeser sudut pandang ke solusi alternatif (Alt)? Banyak pertanyaan menanyakan "Who among the following participants shares a similar concern with Maya?" atau "Which poster directly refutes Liam\'s assumption?". Dengan catatan 1 baris per nama di kertas buram, Anda tidak akan tertukar siapa berpendapat apa.\n\nPada soal Paired Passages akademik, pertanyaan sintesis sering meminta Anda memprediksi bagaimana Penulis Teks B akan menanggapi klaim spesifik di Teks A. Jangan mengarang argumen baru: carilah titik temu variabel yang dibahas kedua penulis, lalu gunakan alasan eksplisit di Teks B sebagai dasar tanggapannya.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Metode Pemetaan Cepat Utas Forum SNBT (4-5 Posters):\nPoster 1 (Raka)  : [+] Pro jadwal masuk sekolah jam 08.30 (alasan: kualitas tidur remaja)\nPoster 2 (Elena) : [-] Kontra (alasan: bentrok jam berangkat kerja orang tua)\nPoster 3 (Tariq) : [+/-] Setuju manfaat tidur, TAPI usul bus sekolah gratis dulu (solusi syarat)\nPoster 4 (Sora)  : [+] Dukung Raka + tambah bukti riset nilai ujian naik\n\nTipe Pertanyaan Khas Forum Thread:\n- "Who provides empirical/personal evidence supporting X\'s claim?" -> Cari yang searah [+]\n- "On which point do Elena and Tariq agree?" -> Keduanya mengakui kendala transportasi pagi!\n- "What is the tone of the thread overall?"  -> Constructive / deliberative debate.',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Waspadai unggahan peserta forum yang dibuka dengan kalimat sopan seperti "I see Nadia\'s point, but..."! Kalimat tersebut BUKAN tanda persetujuan penuh, melainkan konsesi sopan sebelum menyampaikan ketidaksetujuan atau keberatan utama setelah kata "but".',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nRead the discussion thread below regarding mandatory community service for high school graduation:\n- Aris: "Requiring 40 hours of volunteering helps students connect classroom civic theory with real neighborhood needs. My stint at a local river clean-up sparked my interest in environmental engineering."\n- Bella: "Calling it \'volunteering\' when graduation depends on it is contradictory. Many twelfth-graders already help run family small businesses after school and simply lack spare afternoon hours."\n- Danu: "I share Bella\'s concern about time pressure on working families, yet scrapping the program altogether would be a mistake. Schools could instead count documented caregiving or neighborhood apprenticeships toward the requirement."\n\nHow does Danu\'s contribution relate to Aris\'s and Bella\'s posts?\nA. He completely rejects Aris\'s belief in civic engagement while endorsing Bella\'s call to abolish graduation requirements.\nB. He acknowledges the equity issue raised by Bella and proposes a flexible policy adjustment that preserves the program.\nC. He argues that environmental engineering internships should be the only activity counted as community service.\nD. He criticizes both Aris and Bella for ignoring the administrative workload placed on high school teachers.\nE. He proves that forty hours of volunteering is insufficient to influence students\' university major choices.\n\nPembahasan:\n1. Petakan posisi ketiga penutur: Aris [+] mendukung penuh berdasarkan pengalaman positif; Bella [-] menolak karena beban waktu siswa yang membantu usaha keluarga; Danu [+/-] mengakui kekhawatiran Bella ("share Bella\'s concern..."), menolak penghapusan total ("scrapping... would be a mistake"), dan mengusulkan fleksibilitas pengakuan jam.\n2. Evaluasi opsi: Opsi B merangkum secara presisi jembatan sintesis yang dibangun Danu di antara keberatan Bella dan keberlanjutan program.\nJawaban: B',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 8: MATEMATIKA TINGKAT LANJUT (KALKULUS PTN)
  // =========================================================================
  {
    title: 'Matematika Tingkat Lanjut: Limit, Turunan & Integral (Ujian Mandiri PTN)',
    slug: 'matematika-lanjut-kalkulus-ptn',
    description:
      'Pendalaman kalkulus SMA untuk Ujian Mandiri PTN (SIMAK UI, UTUL UGM, SM ITB) dan TKA Saintek: limit aljabar-trigonometri, garis singgung kurva, optimasi stasioner, teknik integral, hingga luas dan volume benda putar.',
    category: 'Matematika',
    level: 'INTERMEDIATE',
    isFree: false,
    thumbnailUrl: THUMB.matematika,
    modules: [
      {
        title: 'Limit Fungsi & Aplikasi Turunan',
        orderIndex: 1,
        lessons: [
          {
            title: 'Limit Aljabar, Limit Trigonometri & Aturan L\'Hopital',
            slug: 'limit-aljabar-lhopital',
            estimatedReadMinutes: 16,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Langkah pertama dalam mengerjakan limit fungsi lim_{x->a} f(x)/g(x) adalah melakukan substitusi langsung x = a. Apabila hasilnya berupa bilangan terdefinisi (termasuk 0 dibagi bilangan bukan nol yang hasilnya 0), maka itulah jawabannya! Metode pemfaktoran, perkalian sekawan akar, maupun Aturan L\'Hopital HANYA boleh dipakai apabila substitusi langsung menghasilkan bentuk tak tentu 0/0 atau inf/inf.\n\nPada limit trigonometri untuk x mendekati 0, fondasi utamanya adalah kesetaraan lim_{u->0} (sin u)/u = 1 dan lim_{u->0} (tan u)/u = 1. Musuh utama yang sering membuat bentuk 0/0 belum bisa dicoret adalah fungsi kosinus! Setiap kali Anda melihat bentuk (1 - cos(kx)), jangan pernah mencoret cos seperti sin, melainkan segera ubah menggunakan identitas sudut rangkap: 1 - cos(kx) = 2 * sin^2(kx/2), yang untuk u kecil berperilaku setara dengan (1/2) * (kx)^2.\n\nUntuk limit menuju tak hingga berbentuk selisih akar kuadrat lim_{x->inf} (sqrt(ax^2 + bx + c) - sqrt(px^2 + qx + r)), periksa koefisien kuadratnya terlebih dahulu. Jika a > p hasilnya +inf; jika a < p hasilnya -inf; dan tepat ketika a = p, nilai limit hingganya dapat dihitung cepat menggunakan rumus (b - q) / (2 * sqrt(a)).',
              },
              {
                blockType: LessonBlockType.VIDEO,
                orderIndex: 2,
                mediaUrl: VID.calculus,
                caption: 'Visualisasi intuisi dasar kalkulus, perubahan sesaat, dan konsep limit menuju turunan',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Aproksimasi Cepat Limit Trigonometri (Saat u -> 0):\n- sin(au) ~ au             |  tan(au) ~ au\n- 1 - cos(au) = 2*sin^2(au/2) ~ (1/2) * a^2 * u^2\n- cos(au) - cos(bu) ~ (1/2) * (b^2 - a^2) * u^2\n\nAturan L\'Hopital (KHUSUS Bentuk Tak Tentu 0/0 atau inf/inf):\n- lim_{x->a} f(x)/g(x) = lim_{x->a} f\'(x)/g\'(x)   (asalkan limit ruas kanan ada)\n\nLimit Tak Hingga Selisih Akar (Koefisien utama sama, a = p):\n- lim_{x->inf} [sqrt(ax^2 + bx + c) - sqrt(ax^2 + qx + r)] = (b - q) / (2 * sqrt(a))',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'PERINGATAN',
                textContent:
                  'Jangan terapkan Aturan L\'Hopital secara membabi buta tanpa mengecek apakah substitusi awal benar-benar 0/0! Jika lim_{x->0} cos(2x)/(x + 1) diturunkan dengan L\'Hopital menjadi -2*sin(2x)/1 = 0, jawaban Anda langsung salah karena substitusi awalnya 1/1 = 1 (bukan 0/0).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nNilai dari lim_{x->0} (1 - cos(4x)) / (x * tan(2x)) adalah...\nA. 1\nB. 2\nC. 4\nD. 8\nE. 16\n\nPembahasan:\n1. Substitusi x = 0 menghasilkan (1 - 1) / (0 * 0) = 0/0 (bentuk tak tentu).\n2. Ubah pembilang menggunakan identitas trigonometri: 1 - cos(4x) = 2 * sin^2(2x).\n3. Tulis ulang bentuk limitnya:\n   lim_{x->0} [2 * sin(2x) * sin(2x)] / [x * tan(2x)]\n   = 2 * lim_{x->0} (sin(2x) / x) * lim_{x->0} (sin(2x) / tan(2x)).\n4. Karena lim_{x->0} (sin(2x)/x) = 2 dan lim_{x->0} (sin(2x)/tan(2x)) = 1, diperoleh hasil akhir 2 * 2 * 1 = 4.\nJawaban: C',
              },
            ],
          },
          {
            title: 'Turunan Aturan Rantai, Garis Singgung & Titik Stasioner',
            slug: 'turunan-garis-singgung-optimasi',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Secara geometris, turunan pertama f\'(x0) menyatakan kemiringan (gradien m) garis singgung kurva y = f(x) tepat di titik singgung (x0, f(x0)). Dua kata kunci hubungan garis yang wajib dikuasai di ujian mandiri PTN adalah: dua garis SEJAJAR memiliki gradien sama (m1 = m2), sedangkan dua garis TEGAK LURUS (seperti garis singgung dan garis normal) memiliki hasil kali gradien sama dengan -1 (m1 * m2 = -1).\n\nKetika menurunkan fungsi komposisi berlapis y = [u(x)]^n atau y = sin(g(x)), terapkan Aturan Rantai (Chain Rule) dari lapisan terluar menuju lapisan terdalam tanpa terlewat: dy/dx = n * [u(x)]^(n-1) * u\'(x). Pada soal laju yang berkaitan (related rates) maupun gerak lurus kinematika, posisi s(t) diturunkan menjadi kecepatan v(t) = s\'(t) dan diturunkan sekali lagi menjadi percepatan a(t) = v\'(t) = s\'\'(t).\n\nUntuk analisis kemonotonan dan optimasi nilai ekstrem fungsi terdiferensialkan pada interval tertutup [a, b], carilah seluruh titik stasioner pembuat f\'(x) = 0 terlebih dahulu. Fungsi naik pada interval f\'(x) > 0 dan turun pada f\'(x) < 0. Jangan lupa membandingkan nilai fungsi di titik stasioner dengan nilai fungsi di kedua ujung batas interval f(a) dan f(b) untuk menentukan nilai maksimum/minimum mutlak!',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.kalkulusGarisSinggung,
                caption: 'Interpretasi geometris turunan pertama sebagai gradien garis singgung dan titik stasioner kurva',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Aturan Dasar Turunan:\n- (u * v)\' = u\'v + uv\'               |  (u / v)\' = (u\'v - uv\') / v^2\n- d/dx [u(x)^n]   = n * u(x)^(n-1) * u\'(x)\n- d/dx [sin u(x)] =  cos(u(x)) * u\'(x) |  d/dx [cos u(x)] = -sin(u(x)) * u\'(x)\n\nPersamaan Garis di Titik Singgung (x1, y1) dengan m = f\'(x1):\n- Garis Singgung : y - y1 = m * (x - x1)\n- Garis Normal   : y - y1 = (-1 / m) * (x - x1)\n\nUji Turunan Pertama & Kedua di Titik Stasioner f\'(c) = 0:\n- f\'\'(c) < 0  ==> Maksimum Lokal   |  f\'\'(c) > 0  ==> Minimum Lokal\n- f\'\'(c) = 0 (dengan perubahan tanda f\'\') ==> Titik Belok',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'TIP',
                textContent:
                  'Jika soal memberikan titik P(xp, yp) dan meminta garis singgung kurva y = f(x) yang melalui P, CEK DULU apakah yp == f(xp)! Banyak soal SIMAK UI menaruh titik P di LUAR kurva, sehingga Anda harus memisalkan titik singgung di kurva sebagai (a, f(a)) terlebih dahulu.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nPersamaan garis singgung pada kurva f(x) = x^3 - 3x^2 + 5x - 1 yang sejajar dengan garis y = 2x + 7 adalah...\nA. y = 2x - 3\nB. y = 2x - 1\nC. y = 2x\nD. y = 2x + 1\nE. y = 2x + 2\n\nPembahasan:\n1. Garis acuan y = 2x + 7 memiliki gradien m = 2. Karena garis singgung sejajar dengannya, maka gradien garis singgung juga m_gs = 2.\n2. Turunkan fungsi kurva: f\'(x) = 3x^2 - 6x + 5. Samakan dengan gradien m_gs = 2:\n   3x^2 - 6x + 5 = 2 -> 3x^2 - 6x + 3 = 0 -> 3(x - 1)^2 = 0 -> diperoleh absis titik singgung tunggal x1 = 1.\n3. Cari ordinat titik singgung dengan mensubstitusi x1 = 1 ke fungsi ASLI f(x):\n   y1 = f(1) = 1^3 - 3(1)^2 + 5(1) - 1 = 1 - 3 + 5 - 1 = 2. Titik singgungnya adalah (1, 2).\n4. Susun persamaan garis singgung: y - 2 = 2(x - 1) -> y - 2 = 2x - 2 -> y = 2x.\nJawaban: C',
              },
            ],
          },
        ],
      },
      {
        title: 'Teknik Integral & Luas-Volume Benda Putar',
        orderIndex: 2,
        lessons: [
          {
            title: 'Integral Substitusi, Parsial & Sifat Simetri Integral Tentu',
            slug: 'integral-substitusi-parsial-tentu',
            estimatedReadMinutes: 15,
            orderIndex: 1,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Memilih teknik pengintegralan yang tepat menghemat banyak baris aljabar di ujian mandiri PTN. Gunakan Integral Substitusi setiap kali salah satu bagian integran merupakan kelipatan dari turunan bagian yang berada di dalam pangkat/akar/trigonometri, misalnya bentuk int x * sqrt(x^2 + 4) dx (karena turunan x^2 + 4 adalah 2x yang sebanding dengan faktor x di luar akar). Pada integral tentu, biasakan langsung mengubah batas bawah dan batas atas x menjadi batas dalam variabel u agar tidak perlu mengembalikan variabel u ke x di akhir perhitungan!\n\nSebaliknya, gunakan Integral Parsial (int u dv = u*v - int v du, atau metode tabel Tanzalin untuk polinomial dikali sinus/kosinus/eksponen) ketika integran berupa perkalian dua jenis fungsi berbeda yang tidak memiliki hubungan turunan satu sama lain, contohnya int x * cos(2x) dx. Pilih polinomial x^n sebagai bagian yang terus diturunkan hingga mencapai nol, dan pilih fungsi trigonometri sebagai bagian yang diintegralkan berulang.\n\nJangan lewatkan senjata rahasia SIMAK UI dan UTUL UGM: sifat simetri integral tentu pada selang simetris [-a, a]! Apabila f(x) adalah fungsi GANJIL (memenuhi f(-x) = -f(x), seperti x^3, sin(x), atau x^5 * cos(x)), maka int_{-a}^{a} f(x) dx = 0 secara instan tanpa perlu mengintegralkan sebaris pun! Apabila f(x) fungsi GENAP (f(-x) = f(x)), nilainya menjadi 2 * int_{0}^{a} f(x) dx.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Sifat Penting Integral Tentu:\n1. Teorema Dasar Kalkulus : int_{a}^{b} f(x) dx = F(b) - F(a), dengan F\'(x) = f(x)\n2. Fungsi Ganjil f(-x)=-f(x): int_{-a}^{a} f(x) dx = 0  (Cek pertama kali saat batas -a s.d. a!)\n3. Fungsi Genap  f(-x)= f(x): int_{-a}^{a} f(x) dx = 2 * int_{0}^{a} f(x) dx\n4. Sifat Refleksi Raja    : int_{a}^{b} f(x) dx = int_{a}^{b} f(a + b - x) dx\n\nSkema Tabel Parsial Tanzalin (contoh: int x^2 * sin(x) dx):\nTurunkan (u) | Integralkan (dv) | Tanda\n   x^2       |     sin(x)       |\n   2x        |    -cos(x)       |  (+) -> -x^2*cos(x)\n   2         |    -sin(x)       |  (-) -> +2x*sin(x)\n   0         |     cos(x)       |  (+) -> +2*cos(x) + C',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Saat memakai substitusi u = g(x) pada integral tentu int_{a}^{b}, langsung ganti batas integral menjadi u1 = g(a) dan u2 = g(b). Begitu antiturunan dalam u selesai dihitung, substitusikan u2 dan u1 secara langsung!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nNilai dari integral tentu int_{0}^{sqrt(5)} 3x * sqrt(x^2 + 4) dx adalah...\nA. 14\nB. 16\nC. 19\nD. 21\nE. 27\n\nPembahasan:\n1. Gunakan substitusi: misalkan u = x^2 + 4, maka du = 2x dx sehingga x dx = (1/2) du.\n2. Ubah batas pengintegralan ke variabel u:\n   - Batas bawah: saat x = 0 -> u = 0^2 + 4 = 4.\n   - Batas atas : saat x = sqrt(5) -> u = (sqrt(5))^2 + 4 = 5 + 4 = 9.\n3. Tulis ulang dan hitung integral tentu dalam u:\n   int_{4}^{9} 3 * u^(1/2) * (1/2) du = (3/2) * [(2/3) * u^(3/2)]_{4}^{9} = [u^(3/2)]_{4}^{9}.\n4. Evaluasi batasnya: 9^(3/2) - 4^(3/2) = (sqrt(9))^3 - (sqrt(4))^3 = 3^3 - 2^3 = 27 - 8 = 19.\nJawaban: C',
              },
            ],
          },
          {
            title: 'Luas Daerah di Antara Dua Kurva & Volume Benda Putar',
            slug: 'luas-kurva-volume-benda-putar',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Luas daerah datar yang dibatasi oleh kurva atas y = f(x) dan kurva bawah y = g(x) dari x = a hingga x = b dirumuskan sebagai L = int_{a}^{b} (y_atas - y_bawah) dx. Apabila kedua kurva berpotongan di tengah-tengah interval [a, b], Anda WAJIB memecah integral menjadi dua bagian pada titik potong tersebut agar bagian luas di bawah tidak saling meniadakan dengan bagian luas di atas.\n\nKhusus untuk daerah tertutup murni yang dibatasi oleh parabola-garis atau parabola-parabola tanpa batas garis vertikal tambahan (artinya batas a dan b semata-mata berasal dari dua akar titik potong persamaan selisih ax^2 + bx + c = 0), Anda dapat menggunakan rumus pintas diskriminan: Luas = (D * sqrt(D)) / (6 * a^2), dengan D = b^2 - 4ac. Rumus ini sah secara analitik dari hasil pengintegralan polinomial kuadrat di antara kedua akarnya dan memangkas perhitungan pecahan pangkat tiga yang rawan salah tanda.\n\nUntuk volume benda putar sejauh 360 derajat mengelilingi sumbu-X, metode cakram/cincin menggunakan irisan tegak lurus sumbu putar: V = pi * int_{a}^{b} ([R_luar(x)]^2 - [r_dalam(x)]^2) dx. Perhatikan letak kuadratnya: kuadratkan masing-masing fungsi terlebih dahulu baru dikurangkan (y1^2 - y2^2), BUKAN dikurangkan dulu baru dikuadratkan ((y1 - y2)^2)!',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Luas Daerah di Antara Dua Kurva (x dari a ke b, f(x) >= g(x)):\n   L = int_{a}^{b} [f(x) - g(x)] dx\n\n2. Rumus Pintas Luas Tertutup Parabola-Garis / Dua Parabola:\n   Selisihkan y1 - y2 = ax^2 + bx + c = 0  (hitung D = b^2 - 4ac > 0)\n   L = (D * sqrt(D)) / (6 * a^2)\n\n3. Volume Benda Putar 360 Derajat:\n   - Putar Sumbu-X (Metode Cincin): V = pi * int_{a}^{b} (y_luar^2 - y_dalam^2) dx\n   - Putar Sumbu-Y (Metode Cincin): V = pi * int_{c}^{d} (x_luar^2 - x_dalam^2) dy\n   - Metode Kulit Tabung (Putar Sumbu-Y): V = 2 * pi * int_{a}^{b} x * |y1(x) - y2(x)| dx',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Rumus pintas D*sqrt(D)/(6a^2) HANYA berlaku apabila daerah hanya dibatasi oleh kedua kurva dari titik potong kiri penuh sampai titik potong kanan! Jika soal menambahkan batas potong garis vertikal seperti "dibatasi pula oleh sumbu-Y (x = 0)", Anda wajib menghitung integral tentu dengan batas yang diminta.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nLuas daerah tertutup yang dibatasi oleh parabola y = x^2 - 2x dan garis lurus y = x + 4 adalah...\nA. 64/6 satuan luas\nB. 85/6 satuan luas\nC. 108/6 satuan luas\nD. 125/6 satuan luas\nE. 144/6 satuan luas\n\nPembahasan:\n1. Karena daerah tertutup murni hanya dibatasi oleh satu parabola dan satu garis lurus di antara kedua titik potongnya, bentuk persamaan selisih y1 - y2 = 0:\n   (x^2 - 2x) - (x + 4) = 0 -> x^2 - 3x - 4 = 0.\n2. Identifikasi koefisien persamaan kuadrat selisih: a = 1, b = -3, dan c = -4.\n3. Hitung nilai diskriminan D = b^2 - 4ac = (-3)^2 - 4(1)(-4) = 9 + 16 = 25 (sehingga sqrt(D) = 5).\n4. Substitusikan ke rumus luas tertutup: L = (D * sqrt(D)) / (6 * a^2) = (25 * 5) / (6 * 1^2) = 125/6 satuan luas.\nJawaban: D',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 9: ALJABAR LINEAR, MATRIKS, KOMBINATORIKA & TRANSFORMASI
  // =========================================================================
  {
    title: 'Aljabar Linear, Matriks, Kombinatorika & Transformasi Geometri',
    slug: 'aljabar-matriks-kombinatorika-sma',
    description:
      'Kuasai operasi matriks, sifat determinan dan invers, komposisi transformasi geometri bidang datar, hingga kaidah pencacahan permutasi, kombinasi, dan ekspansi binomial untuk SMA dan seleksi PTN.',
    category: 'Matematika',
    level: 'BEGINNER',
    isFree: true,
    thumbnailUrl: THUMB.matematika,
    modules: [
      {
        title: 'Operasi Matriks, Determinan & Transformasi Geometri',
        orderIndex: 1,
        lessons: [
          {
            title: 'Perkalian Matriks, Determinan, Invers & Persamaan Matriks AX = B',
            slug: 'determinan-invers-persamaan-matriks',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Perkalian matriks A * B tidak bersifat komutatif! Secara umum A * B != B * A, sehingga urutan pengalian dari KIRI atau dari KANAN sangat menentukan kebenaran penyelesaian persamaan matriks. Dua matriks A_(m x n) dan B_(p x q) hanya dapat dikalikan apabila banyak kolom matriks kiri sama dengan banyak baris matriks kanan (n = p), menghasilkan matriks berukuran m x q.\n\nAkibat sifat non-komutatif tersebut, penyelesaian persamaan matriks A * X = B berbeda dengan X * A = B. Untuk menyelesaikan A * X = B, kita mengalikan A^(-1) dari sebelah KIRI kedua ruas sehingga diperoleh X = A^(-1) * B. Sebaliknya, untuk menyelesaikan X * A = B, kita mengalikan A^(-1) dari sebelah KANAN sehingga diperoleh X = B * A^(-1). Matriks persegi A disebut matriks singular apabila tidak memiliki invers, yang terjadi tepat ketika det(A) = 0.\n\nTrik terpenting di soal ujian PTN adalah sifat multiplikatif determinan: det(A * B) = det(A) * det(B) dan det(A^(-1)) = 1 / det(A). Jika soal memberikan persamaan matriks rumit seperti A^3 * X = B^2 lalu hanya menanyakan nilai determinan det(X), Anda DILARANG menghitung pangkat dan invers matriks satu per satu! Cukup ambil determinan kedua ruas menjadi [det(A)]^3 * det(X) = [det(B)]^2.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Matriks Persegi 2x2, A = [[a, b], [c, d]]:\n- Determinan : det(A) = |A| = ad - bc\n- Invers     : A^(-1) = (1 / (ad - bc)) * [[d, -b], [-c, a]]   (syarat ad - bc != 0)\n\nSifat Sakti Determinan (Ordo n x n, misalnya 2 x 2 maka n = 2):\n- det(A * B)   = det(A) * det(B)\n- det(A^T)     = det(A)\n- det(A^(-1))  = 1 / det(A)\n- det(k * A)   = k^n * det(A)    [HATI-HATI: untuk matriks 2x2, det(3A) = 3^2 * det(A) = 9*det(A)!]\n\nPersamaan Matriks:\n- A * X = B  ==>  X = A^(-1) * B\n- X * A = B  ==>  X = B * A^(-1)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Jebakan klasik nomor satu di matriks 2x2 adalah sifat det(k * A)! Karena konstanta k mengalikan kedua baris matriks 2x2 sekaligus, maka det(2A) = 2^2 * det(A) = 4 * det(A), BUKAN 2 * det(A). Untuk matriks 3x3, det(2A) = 2^3 * det(A) = 8 * det(A).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nDiketahui matriks A = [[3, 2], [2, 2]] dan matriks B = [[5, -1], [4, 6]]. Jika matriks X berukuran 2x2 memenuhi persamaan A * X = B, maka nilai determinan dari matriks 2X adalah...\nA. 17\nB. 34\nC. 51\nD. 68\nE. 136\n\nPembahasan:\n1. Gunakan sifat determinan perkalian matriks pada A * X = B tanpa perlu mencari elemen matriks X: det(A) * det(X) = det(B).\n2. Hitung masing-masing determinan:\n   - det(A) = (3)(2) - (2)(2) = 6 - 4 = 2.\n   - det(B) = (5)(6) - (-1)(4) = 30 + 4 = 34.\n3. Maka 2 * det(X) = 34 -> det(X) = 17.\n4. Ingat sifat skalar pada matriks ordo 2x2 (n = 2): det(2X) = 2^2 * det(X) = 4 * 17 = 68.\nJawaban: D',
              },
            ],
          },
          {
            title: 'Komposisi Transformasi Geometri: Translasi, Rotasi, Refleksi & Dilatasi',
            slug: 'matriks-transformasi-geometri',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Transformasi geometri pada bidang Kartesius memetakan setiap titik P(x, y) ke bayangan P\'(x\', y\') melalui empat operasi dasar: translasi (pergeseran penjumlahan vektor), refleksi (pencerminan), rotasi (perputaran), dan dilatasi (perkalian skala). Seluruh transformasi linear yang berpusat di titik asal O(0, 0) dapat direpresentasikan secara ringkas sebagai perkalian matriks 2x2 terhadap vektor kolom titik [x; y].\n\nAturan urutan komposisi matriks transformasi WAJIB dibaca dari kanan ke kiri! Apabila suatu titik ditransformasikan oleh T1 (matriks M1) lalu DILANJUTKAN oleh T2 (matriks M2), maka bayangan akhirnya adalah P\'\' = M2 * (M1 * P) = (M2 * M1) * P. Artinya, matriks transformasi yang dikerjakan BELAKANGAN ditulis di sebelah KIRI.\n\nKaitan paling elegan antara matriks dan geometri terletak pada arti geometris nilai determinan: luas daerah bangun datar hasil transformasi oleh matriks M selalu sama dengan nilai mutlak determinan M dikalikan luas bangun semula, yakni Luas_Bayangan = |det(M)| * Luas_Awal. Jika det(M) bernilai negatif (seperti pada semua matriks pencerminan/refleksi yang determinannya -1), tanda negatif tersebut menandakan bahwa orientasi urutan titik sudut bangun terbalik (searah jarum jam menjadi berlawanan arah jarum jam).',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.matriksTransformasi,
                caption: 'Pemetaan petak bidang oleh matriks transformasi linear dan makna luas determinan',
              },
              {
                blockType: LessonBlockType.VIDEO,
                orderIndex: 3,
                mediaUrl: VID.linearAlgebra,
                caption: 'Visualisasi transformasi linear, vektor basis, dan determinan dalam aljabar linear',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 4,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Matriks Transformasi Standar (Pusat O(0,0)):\n- Refleksi Sumbu-X : [[1, 0], [0, -1]]     | Refleksi Sumbu-Y : [[-1, 0], [0, 1]]\n- Refleksi y = x   : [[0, 1], [1, 0]]      | Refleksi y = -x  : [[0, -1], [-1, 0]]\n- Rotasi +theta    : [[cos t, -sin t], [sin t, cos t]] (Rotasi +90 deg: [[0, -1], [1, 0]])\n- Dilatasi [O, k]  : [[k, 0], [0, k]]\n\nKomposisi & Luas Bayangan:\n- T1 (matriks M1) dilanjutkan T2 (matriks M2)  ==>  Matriks Gabungan M = M2 * M1  [M2 di KIRI!]\n- Luas Bayangan Bangun Datar                   ==>  L\' = |det(M2) * det(M1)| * L_awal\n\nBayangan Kurva y = f(x):\n1. Cari hubungan (x\', y\') = T(x, y).\n2. Nyatakan x dan y lama dalam x\' dan y\', lalu substitusikan kembali ke persamaan kurva awal!',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 5,
                caption: 'TIP',
                textContent:
                  'Tidak perlu menghafal mati 8 matriks pencerminan dan rotasi! Cukup uji ke mana vektor basis kanan (1, 0) dan vektor basis atas (0, 1) berpindah secara visual: bayangan dari (1, 0) adalah kolom pertama matriks, dan bayangan dari (0, 1) adalah kolom kedua matriks.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 6,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSegitiga PQR memiliki titik-titik sudut P(1, 1), Q(5, 1), dan R(3, 7). Segitiga tersebut ditransformasikan oleh matriks M1 = [[2, 1], [1, 3]], kemudian dilanjutkan dengan pencerminan terhadap garis y = x. Luas bayangan akhir segitiga P\'\'Q\'\'R\'\' adalah...\nA. 30 satuan luas\nB. 48 satuan luas\nC. 60 satuan luas\nD. 72 satuan luas\nE. 120 satuan luas\n\nPembahasan:\n1. Hitung luas segitiga awal PQR: sisi PQ mendatar (sama-sama y = 1) dengan panjang alas = 5 - 1 = 4, dan tinggi dari puncak R(3, 7) ke garis y = 1 adalah 7 - 1 = 6. Maka L_awal = (1/2) * 4 * 6 = 12 satuan luas.\n2. Hitung determinan matriks pertama M1: det(M1) = (2)(3) - (1)(1) = 6 - 1 = 5.\n3. Pencerminan terhadap garis y = x memiliki matriks M2 = [[0, 1], [1, 0]] dengan det(M2) = -1 (pencerminan selalu mempertahankan ukuran luas karena |-1| = 1).\n4. Gunakan rumus luas transformasi: L_akhir = |det(M2) * det(M1)| * L_awal = |(-1) * 5| * 12 = 5 * 12 = 60 satuan luas.\nJawaban: C',
              },
            ],
          },
        ],
      },
      {
        title: 'Kaidah Pencacahan, Kombinatorika & Teorema Binomial',
        orderIndex: 2,
        lessons: [
          {
            title: 'Aturan Perkalian, Permutasi Siklis, Unsur Sama vs Kombinasi',
            slug: 'permutasi-vs-kombinasi',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Pertanyaan pertama yang harus selalu Anda ajukan di setiap soal pencacahan adalah: "Apakah menukar urutan elemen menghasilkan kejadian yang BERBEDA?" Apabila jawabannya YA (seperti menyusun angka PIN 1-2-3 vs 3-2-1, memilih Ketua-Sekretaris-Bendahara, atau mengatur posisi duduk berjajar), gunakan Aturan Pengisian Tempat (Filling Slots) atau Permutasi P(n, r). Apabila jawabannya TIDAK (seperti memilih 3 anggota tim lomba cerdas cermat, berjabat tangan, atau mengambil 4 kelereng sekaligus), gunakan Kombinasi C(n, r).\n\nKapan kita memakai Aturan Penjumlahan dan kapan memakai Aturan Perkalian? Gunakan PERKALIAN apabila tahapan-tahapan pilihan terjadi secara berangkai dalam satu skenario utuh (kata kunci: "DAN", misalnya memilih baju DAN celana DAN sepatu). Gunakan PENJUMLAHAN apabila kita memecah persoalan menjadi beberapa kasus terpisah yang saling lepas/tidak mungkin terjadi bersamaan (kata kunci: "ATAU", misalnya Kasus 1 angka satuan 0 ATAU Kasus 2 angka satuan genap bukan 0).\n\nUntuk susunan duduk melingkar di meja bundar berisi n orang, satu orang dijadikan patokan tetap sehingga banyak susunan berbeda adalah Permutasi Siklis (n - 1)!. Apabila ada k orang tertentu yang disyaratkan WAJIB duduk berdampingan, ikatlah k orang tersebut menjadi 1 blok kesatuan terlebih dahulu, susun objek besarnya, lalu kalikan dengan k! (permutasi internal di dalam ikatan tersebut).',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Peta Rumus Kombinatorika SMA:\n1. Permutasi r dari n  (Urutan PENTING)     : P(n, r) = n! / (n - r)!\n2. Kombinasi r dari n  (Urutan ABaikan)     : C(n, r) = n! / (r! * (n - r)!)\n3. Permutasi Unsur Sama (k1, k2 unsur kembar): P = n! / (k1! * k2! * ...)\n4. Permutasi Siklis Meja Bundar             : P_siklis = (n - 1)!\n\nTeknik "Ikat Blok" & "Selipkan Celah":\n- k orang WAJIB berdampingan       : Ikat k orang jadi 1 objek, lalu kalikan k! internal.\n- 2 orang TIDAK BOLEH berdampingan : Hitung (Semua Susunan Bebas) - (Susunan Keduanya Diikat).',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Saat menyusun bilangan ratusan/ribuan genap dari himpunan angka yang memuat angka 0 (misalnya {0, 1, 2, 3, 4, 5}), WAJIB pecah menjadi dua kasus terpisah: Kasus A (satuan = 0) dan Kasus B (satuan = 2 atau 4), karena syarat "angka ribuan tidak boleh 0" memengaruhi sisa pilihan!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSekolah akan mengirimkan 4 siswa sebagai tim debat tanpa pembedaan jabatan dari 6 kandidat kelas XI dan 4 kandidat kelas XII. Jika disyaratkan paling sedikit harus terdapat 2 siswa kelas XII di dalam tim tersebut, banyak susunan tim berbeda yang dapat dibentuk adalah...\nA. 90\nB. 105\nC. 114\nD. 115\nE. 120\n\nPembahasan:\n1. Karena memilih anggota tim tanpa jabatan (urutan tidak diperhatikan), gunakan Kombinasi.\n2. Syarat "paling sedikit 2 siswa kelas XII" dalam tim 4 orang terbagi menjadi 3 kasus saling lepas:\n   - Kasus 1 (2 kelas XII dan 2 kelas XI): C(4, 2) * C(6, 2) = 6 * 15 = 90 cara.\n   - Kasus 2 (3 kelas XII dan 1 kelas XI): C(4, 3) * C(6, 1) = 4 * 6 = 24 cara.\n   - Kasus 3 (4 kelas XII dan 0 kelas XI): C(4, 4) * C(6, 0) = 1 * 1 = 1 cara.\n3. Jumlahkan seluruh kasus saling lepas: 90 + 24 + 1 = 115 susunan tim.\nJawaban: D',
              },
            ],
          },
          {
            title: 'Prinsip Inklusi-Eksklusi, Distribusi Bola & Ekspansi Binomial Newton',
            slug: 'inklusi-eksklusi-binomial-newton',
            estimatedReadMinutes: 14,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Tiga topik pengayaan kombinatorika yang sering menjadi pembeda skor di Ujian Mandiri PTN dan seleksi awal OSN adalah Prinsip Inklusi-Eksklusi, Metode Sekat-Bintang (Stars and Bars), serta Teorema Binomial Newton. Prinsip Inklusi-Eksklusi memperbaiki penghitungan ganda ketika dua atau tiga himpunan saling beririsan, misalnya menghitung banyaknya bilangan bulat dari 1 sampai 300 yang habis dibagi 3 atau 5: n(A u B) = n(A) + n(B) - n(A n B), di mana irisan A n B adalah bilangan yang habis dibagi KPK(3, 5) = 15.\n\nMetode Stars and Bars menjawab persoalan pembagian n barang IDENTIK ke dalam k wadah BERBEDA (ekuivalen dengan banyaknya solusi bilangan bulat non-negatif x1 + x2 + ... + xk = n), yaitu sebesar C(n + k - 1, k - 1). Jika disyaratkan setiap wadah minimal mendapat 1 barang (solusi bilangan bulat positif xi >= 1), berikan 1 barang terlebih dahulu ke masing-masing wadah sehingga rumus ringkasnya menjadi C(n - 1, k - 1).\n\nPada Teorema Binomial Newton, penjabaran (A + B)^n merupakan jumlahan dari r = 0 hingga n atas suku C(n, r) * A^(n-r) * B^r. Ketika soal menanyakan koefisien x^k tertentu pada ekspansi seperti (2x^2 - 1/x)^6, tuliskan dulu bentuk umum pangkat x dalam variabel r, samakan eksponen x tersebut dengan k untuk mendapatkan nilai r, lalu hitung koefisien angkanya beserta tanda (-1)^r dengan cermat!',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Prinsip Inklusi-Eksklusi:\n   - 2 Himpunan : |A u B| = |A| + |B| - |A n B|\n   - 3 Himpunan : |A u B u C| = |A|+|B|+|C| - (|A n B|+|A n C|+|B n C|) + |A n B n C|\n\n2. Distribusi Objek Identik (x1 + x2 + ... + xk = n):\n   - Bilangan bulat non-negatif (xi >= 0) : C(n + k - 1, k - 1)\n   - Bilangan bulat positif     (xi >= 1) : C(n - 1, k - 1)\n\n3. Teorema Binomial Newton (A + B)^n:\n   - Suku Umum T(r) = C(n, r) * A^(n - r) * B^r    (untuk r = 0, 1, ..., n)\n   - Jumlah Seluruh Koefisien Polinomial P(x) : Substitusikan x = 1 -> P(1)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Jika soal menanyakan "jumlah seluruh koefisien dari ekspansi (3x^2 - 2x + 1)^8", jangan pernah menjabarkannya! Substitusikan langsung x = 1 ke dalam kurung: (3(1) - 2(1) + 1)^8 = 2^8 = 256.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nNilai suku konstan (suku yang tidak memuat variabel x) pada penjabaran bentuk aljabar (2x^2 - 1/x)^6 adalah...\nA. -120\nB. -60\nC. 15\nD. 60\nE. 120\n\nPembahasan:\n1. Tulis suku umum ekspansi (2x^2 + (-x^(-1)))^6 untuk indeks r:\n   T(r) = C(6, r) * (2x^2)^(6 - r) * (-x^(-1))^r\n        = C(6, r) * 2^(6 - r) * (-1)^r * x^(12 - 2r - r)\n        = C(6, r) * 2^(6 - r) * (-1)^r * x^(12 - 3r).\n2. Suku konstan tidak memuat x, artinya pangkat variabel x bernilai 0:\n   12 - 3r = 0 -> 3r = 12 -> r = 4.\n3. Substitusikan r = 4 ke bagian koefisien (jangan lupakan tanda (-1)^4 = +1):\n   Nilai = C(6, 4) * 2^(6 - 4) * (-1)^4 = 15 * 2^2 * 1 = 15 * 4 = 60.\nJawaban: D',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 10: FISIKA SMA (MEKANIKA & LISTRIK ARUS SEARAH)
  // =========================================================================
  {
    title: 'Fisika SMA: Dinamika Newton, Usaha-Energi & Rangkaian Listrik Arus Searah',
    slug: 'fisika-mekanika-listrik-sma',
    description:
      'Pahami mekanika klasik dan listrik arus searah secara fisis dan analitis: diagram benda bebas, gaya gesek bidang miring, kekekalan energi-momentum, jembatan Wheatstone, hingga hukum loop Kirchhoff.',
    category: 'Sains',
    level: 'INTERMEDIATE',
    isFree: true,
    thumbnailUrl: THUMB.sains,
    modules: [
      {
        title: 'Dinamika Partikel, Usaha-Energi & Momentum',
        orderIndex: 1,
        lessons: [
          {
            title: 'Diagram Benda Bebas, Hukum Newton, Gaya Gesek & Sistem Katrol',
            slug: 'dinamika-newton-bidang-miring',
            estimatedReadMinutes: 16,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Kunci utama menyelesaikan soal dinamika Hukum II Newton (Sigma F = m * a) tanpa pernah salah tanda adalah disiplin menggambar Diagram Benda Bebas (Free-Body Diagram). Isolasi satu per satu benda, lalu gambarkan hanya gaya-gaya yang BEKERJA PADA benda tersebut: gaya berat w = m*g selalu vertikal lurus menuju pusat bumi, gaya normal N selalu tegak lurus menjauhi bidang sentuh, gaya tegangan tali T selalu menarik searah tali, dan gaya gesek f selalu sejajar bidang sentuh melawan arah gerak (atau kecenderungan gerak).\n\nPada bidang miring bersudut kemiringan theta terhadap horizontal, putarlah sumbu koordinat sehingga sumbu-X sejajar bidang miring dan sumbu-Y tegak lurus bidang miring. Dengan orientasi ini, gaya berat w terurai menjadi komponen pendorong sejajar bidang w_x = m*g*sin(theta) dan komponen penekan tegak lurus bidang w_y = m*g*cos(theta). Perhatikan bahwa gaya normal N TIDAK selalu sama dengan m*g: pada bidang miring tanpa gaya luar vertikal lain berlaku N = m*g*cos(theta), sedangkan di dalam lift yang dipercepat ke atas berlaku N = m*(g + a).\n\nKetika bidang bersifat kasar (diketahui koefisien gesek statis mu_s dan kinetis mu_k), JANGAN langsung memakai f_k = mu_k * N! Uji dulu apakah gaya penggerak total mampu melampaui batas gesek statis maksimum f_s,maks = mu_s * N. Apabila gaya penggerak lebih kecil atau sama dengan f_s,maks, benda TETAP DIAM (a = 0) dan besar gaya gesek yang bekerja sama persis dengan besar gaya penggerak tersebut (bukan sebesar f_s,maks!).',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.fisikaBendaBebas,
                caption: 'Penguraian vektor gaya berat, gaya normal, dan gaya gesek pada diagram benda bebas bidang miring',
              },
              {
                blockType: LessonBlockType.VIDEO,
                orderIndex: 3,
                mediaUrl: VID.physics,
                caption: 'Penjelasan konsep Hukum I, II, dan III Newton beserta analisis gaya normal dan gesekan',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 4,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Protokol Analisis Gaya Gesek (mu_s > mu_k):\n1. Hitung Gaya Normal N dari Sigma F_tegak_lurus = 0.\n2. Hitung Ambang Statis : f_s,maks = mu_s * N.\n3. Bandingkan Gaya Penggerak F_dorong dengan f_s,maks:\n   - Jika F_dorong <= f_s,maks ==> Benda DIAM (a = 0), gaya gesek aktual f = F_dorong!\n   - Jika F_dorong >  f_s,maks ==> Benda BERGERAK, gunakan f_k = mu_k * N,\n     sehingga a = (F_dorong - f_k) / m.\n\nSudut Istimewa Fisika Wajib Hafal:\n- sin(37 deg) = 3/5 = 0,6   |   cos(37 deg) = 4/5 = 0,8   |   tan(37 deg) = 3/4\n- sin(53 deg) = 4/5 = 0,8   |   cos(53 deg) = 3/5 = 0,6   |   tan(53 deg) = 4/3\n\nSistem Katrol Licin Tak Bermassa (Tali Tak Mulur):\n- a_sistem = (Sigma F_penggerak_searah_gerak - Sigma F_penghambat) / (Sigma m_total)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 5,
                caption: 'PERINGATAN',
                textContent:
                  'Jebakan favorit soal TKA Fisika: balok di lantai kasar memiliki f_s,maks = 25 N lalu ditarik gaya mendatar 18 N, dan soal menanyakan "Berapakah besar gaya gesek yang bekerja pada balok?". Jawabannya adalah 18 N (agar Sigma F = 0 saat diam), BUKAN 25 N!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 6,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebuah balok bermassa 5 kg diletakkan tanpa kecepatan awal di atas bidang miring kasar yang membentuk sudut 37 derajat terhadap bidang mendatar (sin 37 derajat = 0,6; cos 37 derajat = 0,8; g = 10 m/s^2). Jika koefisien gesek statis antara balok dan bidang adalah 0,5 sedangkan koefisien gesek kinetisnya 0,25, berapakah besar percepatan yang dialami balok?\nA. 0 m/s^2 (balok tetap diam)\nB. 2 m/s^2\nC. 3 m/s^2\nD. 4 m/s^2\nE. 6 m/s^2\n\nPembahasan:\n1. Hitung komponen berat dan gaya normal pada balok (m = 5 kg, w = 50 N):\n   - Gaya penggerak menuruni bidang: w_x = w * sin(37) = 50 * 0,6 = 30 N.\n   - Gaya normal tegak lurus bidang: N = w * cos(37) = 50 * 0,8 = 40 N.\n2. Uji syarat gerak dengan gaya gesek statis maksimum: f_s,maks = mu_s * N = 0,5 * 40 = 20 N.\n3. Karena w_x (30 N) > f_s,maks (20 N), balok terbukti meluncur menuruni bidang miring!\n4. Saat bergerak, gaya gesek yang bekerja adalah gesek kinetis: f_k = mu_k * N = 0,25 * 40 = 10 N.\n5. Terapkan Hukum II Newton: a = (w_x - f_k) / m = (30 - 10) / 5 = 20 / 5 = 4 m/s^2.\nJawaban: D',
              },
            ],
          },
          {
            title: 'Teorema Usaha-Energi Kinetik, Kekekalan Energi Mekanik & Tumbukan',
            slug: 'usaha-energi-kekekalan-momentum',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Banyak soal mekanika lintasan melengkung atau pegas yang mustahil diselesaikan dengan kinematika GLBB justru selesai dalam dua baris menggunakan Teorema Usaha-Energi. Teorema Usaha-Energi Kinetik menyatakan bahwa usaha total seluruh gaya (baik konservatif maupun non-konservatif) yang bekerja pada benda sama dengan perubahan energi kinetiknya: W_total = Delta EK = (1/2)m*v2^2 - (1/2)m*v1^2. Apabila tidak ada gaya non-konservatif seperti gesekan atau dorongan mesin (W_non-konservatif = 0), berlakulah Hukum Kekekalan Energi Mekanik: EP1 + EK1 = EP2 + EK2.\n\nNamun, berhati-hatilah pada peristiwa TUMBUKAN atau ledakan! Ketika dua benda bertumbukan dan menempel (tumbukan tidak lenting sama sekali, seperti peluru bersarang di dalam ayunan balistik), sebagian besar energi kinetik berubah menjadi panas dan deformasi, sehingga Energi Mekanik TIDAK KEKAL selama proses tumbukan berlangsung! Besaran yang SELALU KEKAL pada setiap jenis tumbukan (selama resultan gaya luar impulsif nol) adalah Momentum Linear: m1*v1 + m2*v2 = m1*v1\' + m2*v2\'.\n\nOleh karena itu, pada soal gabungan seperti ayunan balistik atau bola meluncur lalu menumbuk balok di dasar lintasan, pisahkan prosesnya menjadi dua babak tegas: Babak 1 (meluncur licin sebelum/sesudah tumbukan) gunakan Kekekalan Energi Mekanik, sedangkan Babak 2 (detik terjadinya kontak tumbukan) gunakan Kekekalan Momentum Linear beserta persamaan koefisien restitusi e = -(v1\' - v2\') / (v1 - v2).',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Usaha & Energi:\n   - Usaha Gaya Konstan  : W = F * s * cos(alpha) = Luas di bawah grafik F terhadap x\n   - Teorema Usaha-Energi: W_total = Delta EK   |   W_gesek + W_luar = EM_akhir - EM_awal\n   - Energi Potensial    : EP_gravitasi = m * g * h   |   EP_pegas = (1/2) * k * (Delta x)^2\n\n2. Impuls & Tumbukan 1 Dimensi (Ingat Momentum adalah VEKTOR, beri tanda + / - arah!):\n   - Impuls : I = F_rata * Delta t = Luas grafik F-t = m * (v_akhir - v_awal)\n   - Kekekalan Momentum : m1*v1 + m2*v2 = m1*v1\' + m2*v2\'  (BERLAKU di semua jenis tumbukan)\n   - Koefisien Restitusi: e = -(v1\' - v2\') / (v1 - v2)\n     * Lenting sempurna (e = 1) | Lenting sebagian (0 < e < 1) | Tidak lenting sama sekali (e = 0, v1\'=v2\'=v\')',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Pada soal bola bergerak ke kanan (+10 m/s) dipukul raket hingga berbalik arah ke kiri (12 m/s), perubahan kecepatannya Delta v adalah (-12) - (+10) = -22 m/s (besarnya 22 m/s), BUKAN 12 - 10 = 2 m/s! Momentum dan kecepatan wajib menyertakan tanda arah.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebuah bola pejal kecil bermassa 0,5 kg dilepaskan tanpa kecepatan awal dari puncak talang melengkung licin pada ketinggian 3,2 m di atas lantai mendatar (g = 10 m/s^2). Tepat di dasar lintasan mendatar, bola menumbuk balok plastisin bermassa 1,5 kg yang sedang diam sehingga keduanya menyatu dan bergerak bersama. Kelajuan gabungan bola dan balok sesaat setelah tumbukan adalah...\nA. 1,5 m/s\nB. 2,0 m/s\nC. 2,5 m/s\nD. 3,2 m/s\nE. 4,0 m/s\n\nPembahasan:\n1. Babak 1 (Meluncur di lintasan licin sebelum tumbukan -> Kekekalan Energi Mekanik):\n   m1 * g * h = (1/2) * m1 * v1^2 -> v1 = sqrt(2 * g * h) = sqrt(2 * 10 * 3,2) = sqrt(64) = 8 m/s.\n2. Babak 2 (Tumbukan tidak lenting sama sekali karena keduanya menyatu -> Kekekalan Momentum Linear):\n   m1 * v1 + m2 * v2 = (m1 + m2) * v\'\n   (0,5)(8) + (1,5)(0) = (0,5 + 1,5) * v\' -> 4 = 2 * v\' -> v\' = 2,0 m/s.\nJawaban: B',
              },
            ],
          },
        ],
      },
      {
        title: 'Rangkaian Listrik Arus Searah (DC) & Hukum Kirchhoff',
        orderIndex: 2,
        lessons: [
          {
            title: 'Hukum Ohm, Rangkaian Seri-Paralel & Jembatan Wheatstone',
            slug: 'rangkaian-hambatan-jembatan-wheatstone',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Dalam rangkaian listrik arus searah (DC), hambatan kawat penghantar memenuhi R = rho * L / A: sebanding dengan panjang kawat L dan berbanding terbalik dengan luas penampang A (atau berbanding terbalik dengan kuadrat diameter kawat d^2). Ketika beberapa resistor dirangkai SERI, arus listrik I yang melaluinya sama besar sedangkan tegangan terbagi sebanding dengan besar hambatannya (pembagi tegangan). Sebaliknya, pada rangkaian PARALEL, beda potensial V di setiap cabang sama besar sedangkan arus terbagi berbanding terbalik dengan besar hambatan cabang (pembagi arus).\n\nApabila Anda menjumpai konfigurasi 5 resistor berbentuk belah ketupat atau huruf H dengan satu resistor melintang di jembatan tengah (R5) yang membuat rangkaian tidak bisa disederhanakan secara seri maupun paralel biasa, periksalah segera syarat kesetimbangan Jembatan Wheatstone! Kalikan silang pasangan hambatan yang berseberangan diagonal: R1 * R4 dibandingkan dengan R2 * R3.\n\nTepat ketika hasil kali silangnya sama (R1 * R4 = R2 * R3), potensial listrik di kedua ujung jembatan tengah bernilai sama persis (Delta V_tengah = 0), sehingga TIDAK ADA arus yang mengalir melewati resistor tengah R5 (I5 = 0)! Akibatnya, resistor tengah R5 dapat dihapus/dicabut dari gambar, dan empat resistor sisanya langsung berubah menjadi rangkaian seri-paralel sederhana.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Hambatan Kawat & Hukum Ohm:\n   - R = rho * L / A    (jika kawat ditarik hingga panjang jadi k*L dengan volume tetap, R\' = k^2 * R!)\n   - V = I * R\n\n2. Pembagi Tegangan (Seri) & Pembagi Arus (2 Cabang Paralel R1 dan R2):\n   - Seri    : V1 = [R1 / (R1 + R2)] * V_total\n   - Paralel : R_p = (R1 * R2) / (R1 + R2)   |   I1 = [R2 / (R1 + R2)] * I_total  (pembilang pakai R lawan!)\n\n3. Jembatan Wheatstone Setimbang (Cabang atas R1-R2, bawah R3-R4, jembatan tengah R5):\n   - Syarat Setimbang : R1 * R4 == R2 * R3\n   - Konsekuensi      : I_tengah = 0 A -> Cabut R5 -> R_total = [(R1+R2)*(R3+R4)] / [(R1+R2)+(R3+R4)]',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Perhatikan kata kunci "seutas kawat ditarik/diregangkan hingga panjangnya menjadi 3 kali semula"! Karena volume kawat V = A * L tetap konstan, saat panjang L naik 3 kali, luas penampang A menyusut jadi 1/3 kali, sehingga hambatannya melonjak menjadi 3 / (1/3) = 9 kali semula!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nLima buah resistor dirangkai membentuk jembatan Wheatstone antara titik A dan B: jalur atas terdiri dari R1 = 3 ohm dan R2 = 6 ohm; jalur bawah terdiri dari R3 = 4 ohm dan R4 = 8 ohm; sedangkan di antara titik tengah jalur atas dan titik tengah jalur bawah terpasang resistor jembatan R5 = 10 ohm. Jika ujung A dan B dihubungkan ke sumber tegangan ideal 36 volt, kuat arus total yang keluar dari sumber tegangan adalah...\nA. 3,6 A\nB. 4,5 A\nC. 6,0 A\nD. 7,0 A\nE. 9,0 A\n\nPembahasan:\n1. Uji syarat kesetimbangan Jembatan Wheatstone (kali silang hambatan berseberangan):\n   R1 * R4 = 3 * 8 = 24, dan R2 * R3 = 6 * 4 = 24.\n2. Karena R1 * R4 = R2 * R3, jembatan dalam keadaan setimbang sehingga arus pada R5 = 0 A dan R5 dapat diabaikan.\n3. Jalur atas menjadi seri: R_atas = 3 + 6 = 9 ohm. Jalur bawah menjadi seri: R_bawah = 4 + 8 = 12 ohm.\n4. Hitung arus tiap cabang paralel langsung dari V = 36 V (lebih cepat daripada menyamakan pecahan Rp): I_atas = 36 / 9 = 4 A dan I_bawah = 36 / 12 = 3 A. Maka arus total I_total = 4 + 3 = 7,0 A.\nJawaban: D',
              },
            ],
          },
          {
            title: 'Hukum I dan II Kirchhoff pada Rangkaian Loop Majemuk & Daya Listrik',
            slug: 'hukum-kirchhoff-daya-listrik',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Ketika rangkaian memiliki lebih dari satu sumber GGL (baterai) pada cabang-cabang berbeda, Hukum I dan II Kirchhoff menjadi alat analisis universal. Hukum I Kirchhoff (kekekalan muatan pada titik cabang) menyatakan Sigma I_masuk = Sigma I_keluar. Hukum II Kirchhoff (kekekalan energi dalam satu lintasan tertutup/loop) menyatakan jumlah aljabar perubahan potensial mengelilingi satu loop penuh sama dengan nol: Sigma E + Sigma(I * R) = 0.\n\nAgar tidak pernah bingung tanda positif-negatif saat berkeliling loop, tetapkan satu konvensi tunggal yang konsisten: pilih arah putaran loop bebas, lalu saat melintasi baterai, tulis (-E) apabila menabrak kutub pendek/negatif terlebih dahulu dan (+E) apabila menabrak kutub panjang/positif terlebih dahulu; saat melintasi resistor (termasuk hambatan dalam baterai r!), tulis (+I * R) jika arah jalan searah arus I dan (-I * R) jika berlawanan arah arus I. Apabila di akhir hitungan nilai I bernilai negatif, besar angkanya sudah 100% benar, tanda minus hanya berarti arah arus sebenarnya berlawanan dengan tebakan awal Anda.\n\nPada perhitungan daya dan energi lampu pijar bertuliskan spesifikasi pabrik (P_spek, V_spek), ingat bahwa besaran fisik kawat filamen lampu yang TETAP KONSTAN saat dipasang pada tegangan berbeda bukanlah dayanya, melainkan HAMBATANNYA: R_lampu = V_spek^2 / P_spek! Jika lampu bertuliskan "40 W / 220 V" dipasang pada tegangan 110 V (setengah tegangan spesifikasi), dayanya turun kuadratik menjadi (1/2)^2 * 40 W = 10 watt!',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Hukum Kirchhoff & Tegangan Jepit:\n   - Hukum I  : Sigma I_masuk = Sigma I_keluar\n   - Hukum II : Sigma E + Sigma (I * (R + r)) = 0\n   - Beda Potensial Antara 2 Titik V_AB = Sigma E_(A->B) + Sigma (I * R)_(A->B)\n\n2. Metode Cepat 2 Loop Paralel (Metode Tegangan Simpul Millman):\n   Misal 3 cabang paralel antara simpul atas A dan simpul bawah B (set V_B = 0):\n   V_A = [ (E1/R1) + (E2/R2) + (E3/R3) ] / [ (1/R1) + (1/R2) + (1/R3) ]\n   (Beri tanda +E jika kutub positif menghadap simpul A; hemat eliminasi 3 persamaan!)\n\n3. Daya & Spesifikasi Alat Listrik:\n   - P = V * I = I^2 * R = V^2 / R       |   Energi W = P * t (joule)\n   - Lampu (P_0, V_0) dipasang pada V_baru ==> P_baru = (V_baru / V_0)^2 * P_0',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Jika dua lampu (60 W / 220 V dan 20 W / 220 V) dirangkai SERI lalu dihubungkan ke sumber 220 V, lampu manakah yang menyala lebih terang? Jawabannya lampu 20 W! Karena pada rangkaian seri arus I sama besar (P = I^2 * R), lampu berdaya label lebih kecil justru memiliki hambatan R = V^2/P tiga kali lebih besar sehingga menyerap daya nyata lebih besar.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebuah rangkaian tertutup tunggal terdiri atas dua sumber tegangan E1 = 18 V (hambatan dalam r1 = 1 ohm) dan E2 = 6 V (hambatan dalam r2 = 1 ohm) yang dipasang saling berlawanan arah dorong GGL-nya, dihubungkan seri dengan dua resistor luar R1 = 4 ohm dan R2 = 6 ohm. Daya listrik yang terdisipasi pada resistor R2 adalah...\nA. 3,0 watt\nB. 4,0 watt\nC. 6,0 watt\nD. 9,0 watt\nE. 12,0 watt\n\nPembahasan:\n1. Karena kedua sumber tegangan dipasang saling berlawanan pada satu loop tunggal dan E1 > E2, arah arus nyata didorong oleh E1 dengan GGL efektif sebesar E_total = E1 - E2 = 18 - 6 = 12 V.\n2. Jumlahkan seluruh hambatan luar maupun hambatan dalam pada loop seri: R_total = r1 + r2 + R1 + R2 = 1 + 1 + 4 + 6 = 12 ohm.\n3. Berdasarkan Hukum II Kirchhoff: I = E_total / R_total = 12 V / 12 ohm = 1,0 A.\n4. Hitung daya disipasi khusus pada resistor R2 = 6 ohm: P2 = I^2 * R2 = (1,0)^2 * 6 = 6,0 watt.\nJawaban: C',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 11: KIMIA SMA (STOIKIOMETRI, BUFFER & KESETIMBANGAN)
  // =========================================================================
  {
    title: 'Kimia SMA: Stoikiometri, Larutan Penyangga (Buffer) & Kesetimbangan',
    slug: 'kimia-stoikiometri-buffer-sma',
    description:
      'Kuasai perhitungan mol dan pereaksi pembatas, pergeseran kesetimbangan Le Chatelier, pembedahan cepat larutan penyangga vs hidrolisis garam lewat tabel MRS, hingga kurva titrasi asam-basa.',
    category: 'Sains',
    level: 'INTERMEDIATE',
    isFree: false,
    thumbnailUrl: THUMB.sains,
    modules: [
      {
        title: 'Stoikiometri Reaksi & Kesetimbangan Kimia',
        orderIndex: 1,
        lessons: [
          {
            title: 'Konsep Mol, Pereaksi Pembatas, Kadar Zat & Rumus Empiris',
            slug: 'konsep-mol-pereaksi-pembatas',
            estimatedReadMinutes: 15,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Mol adalah satuan jembatan pusat di seluruh perhitungan kimia kuantitatif. Baik soal memberikan massa zat dalam gram, volume gas pada keadaan standar STP (0 derajat Celsius, 1 atm), jumlah partikel molekul, maupun molaritas larutan, langkah pertama Anda selalu sama: konversikan data awal menjadi jumlah MOL terlebih dahulu, lalu setarakan koefisien persamaan reaksinya! Ingat bahwa perbandingan koefisien reaksi kimia setara menyatakan perbandingan mol zat yang bereaksi dan terbentuk, BUKAN perbandingan massa dalam gram.\n\nApabila soal memberikan jumlah mol mula-mula untuk DUA atau lebih pereaksi sekaligus, Anda tidak boleh sembarang memilih salah satu pereaksi sebagai patokan produk. Tentukan Pereaksi Pembatas (zat yang habis bereaksi paling dulu) dengan cara membagi mol mula-mula masing-masing pereaksi terhadap koefisien reaksinya (n_mula / koefisien). Zat yang menghasilkan hasil bagi TERKECIL adalah Pereaksi Pembatas, dan seluruh perhitungan mol produk wajib mengacu pada mol Pereaksi Pembatas tersebut.\n\nUntuk menentukan rumus empiris senyawa dari persentase massa unsur penyusunnya (misalnya C, H, dan O), anggap sampel bermassa total 100 gram lalu bagi massa tiap unsur dengan massa atom relatifnya (Ar) untuk mendapatkan rasio mol bilangan bulat paling sederhana.',
              },
              {
                blockType: LessonBlockType.VIDEO,
                orderIndex: 2,
                mediaUrl: VID.chemistry,
                caption: 'Penjelasan konsep dasar stoikiometri, penyetaraan reaksi, dan hubungan mol terhadap massa zat',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Jembatan 4 Arah Konsep Mol (n):\n- Dari Massa (gram)       : n = massa / Mr   (atau Ar)\n- Dari Larutan (M, V)     : n = M * V_liter  (atau mmol = M * V_mL)\n- Dari Gas STP (0 C, 1atm): n = V_gas / 22,4 | Gas Ideal Umum : P * V = n * R * T\n- Dari Jumlah Partikel X  : n = X / (6,02 * 10^23)\n\nAlgoritma Pereaksi Pembatas (Reaksi: a A + b B -> c C):\n1. Hitung rasio uji: (n_A / a) dan (n_B / b).\n2. Pilih nilai TERKECIL sebagai Pereaksi Pembatas (misal A).\n3. Hitung mol produk: n_C = (c / a) * n_A.',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'PERINGATAN',
                textContent:
                  'Hasil bagi (mol / koefisien) HANYA digunakan sementara di kertas coretan untuk menunjuk siapa pereaksi pembatasnya! Saat mengisi baris Bereaksi (R) di tabel MRS, gunakan kembali mol asli pereaksi pembatas lalu kalikan rasio koefisien zat lain.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebanyak 5,4 gram logam aluminium (Ar Al = 27) dimasukkan ke dalam 200 mL larutan asam sulfat H2SO4 2 M hingga reaksi berlangsung sempurna menurut persamaan:\n2 Al(s) + 3 H2SO4(aq) -> Al2(SO4)3(aq) + 3 H2(g)\nVolume gas hidrogen yang dihasilkan apabila diukur pada keadaan standar (STP, Vm = 22,4 L/mol) adalah...\nA. 2,24 liter\nB. 4,48 liter\nC. 6,72 liter\nD. 8,96 liter\nE. 11,20 liter\n\nPembahasan:\n1. Hitung jumlah mol mula-mula kedua pereaksi:\n   - n(Al) = 5,4 / 27 = 0,20 mol.\n   - n(H2SO4) = 0,200 L * 2 M = 0,40 mol.\n2. Tentukan pereaksi pembatas dengan membagi mol terhadap koefisien:\n   - Uji Al : 0,20 / 2 = 0,100 (lebih kecil -> Al adalah pereaksi pembatas!).\n   - Uji H2SO4 : 0,40 / 3 = 0,133 (bersisa).\n3. Hitung mol gas H2 berdasarkan mol Al: n(H2) = (koef H2 / koef Al) * n(Al) = (3 / 2) * 0,20 = 0,30 mol.\n4. Konversi ke volume STP: V(H2) = 0,30 mol * 22,4 L/mol = 6,72 liter.\nJawaban: C',
              },
            ],
          },
          {
            title: 'Tetapan Kesetimbangan Kc-Kp & Pergeseran Asas Le Chatelier',
            slug: 'kesetimbangan-kc-kp-le-chatelier',
            estimatedReadMinutes: 14,
            orderIndex: 2,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Kesetimbangan kimia bersifat dinamis: pada tingkat mikroskopis reaksi maju dan reaksi balik terus berlangsung dengan laju yang tepat sama besar (v_kanan = v_kiri), sehingga konsentrasi makroskopis seluruh spesi tampak tetap. Aturan paling krusial dalam menuliskan rumus tetapan kesetimbangan konsentrasi (Kc) maupun tekanan parsial (Kp) adalah memeriksa FASA ZAT! Dalam persamaan Kc, hanya fasa GAS (g) dan LARUTAN BERAIR (aq) yang dimasukkan; zat padat murni (s) dan cairan murni (l) memiliki aktivitas tetap bernilai 1 sehingga WAJIB DIABAIKAN. Lebih ketat lagi, dalam persamaan Kp hanya fasa GAS (g) yang boleh masuk!\n\nAsas Le Chatelier menyatakan bahwa apabila sistem setimbang diberi aksi gangguan luar, sistem akan bergeser ke arah yang meminimalkan gangguan tersebut. Jika volume wadah diperkecil (tekanan diperbesar), kesetimbangan bergeser ke ruas dengan jumlah koefisien FASA GAS lebih kecil. Jika suhu dinaikkan, kesetimbangan bergeser ke arah reaksi ENDOTERM (Delta H > 0) untuk menyerap tambahan kalor tersebut; sebaliknya jika suhu diturunkan, kesetimbangan bergeser ke arah reaksi EKSOTERM (Delta H < 0).\n\nIngat satu prinsip emas yang sering menjebak di ujian PTN: perubahan konsentrasi, tekanan, maupun volume memang menggeser posisi kesetimbangan, TETAPI sama sekali TIDAK mengubah nilai angka Kc maupun Kp! Satu-satunya faktor yang dapat mengubah nilai angka tetapan kesetimbangan Kc dan Kp adalah perubahan SUHU. Adapun penambahan katalis mempercepat tercapainya kesetimbangan tanpa menggeser arah maupun mengubah nilai Kc.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Reaksi Setimbang Gas: p A(g) + q B(s) <=> r C(g) + s D(g)\n- Kc = ([C]^r * [D]^s) / [A]^p     [Zat padat B(s) DIABAIKAN! Ingat [X] = mol_setimbang / Volume_wadah]\n- Kp = (P_C^r * P_D^s) / P_A^p     [Dengan P_i = (mol_gas_i / mol_total_gas) * P_total]\n- Hubungan Kp dan Kc : Kp = Kc * (R * T)^(Delta n_gas),  Delta n_gas = (r + s) - p\n\nRingkasan Pergeseran Asas Le Chatelier:\n- Konsentrasi zat X ditambah   ==> Geser MENJAUHI ruas X\n- Volume diperkecil (P naik)   ==> Geser ke jumlah koefisien GAS LEBIH KECIL\n- Suhu dinaikkan (T naik)      ==> Geser ke ruas ENDOTERM (nilai Kc ikut berubah!)\n- Katalis ditambahkan          ==> TIDAK menggeser kesetimbangan (hanya lebih cepat tercapai)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Jangan lupa membagi mol keadaan setimbang (baris S) dengan VOLUME WADAH (V liter) sebelum memasukkannya ke rumus Kc! Kesalahan paling sering terjadi saat V = 2 L atau 5 L tetapi siswa langsung memangkatkan angka mol ke rumus Kc.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nKe dalam bejana tertutup bervolume 2 liter dimasukkan 4 mol gas SO3 lalu dipanaskan hingga tercapai kesetimbangan:\n2 SO3(g) <=> 2 SO2(g) + O2(g)\nJika pada keadaan setimbang masih tersisa 2 mol gas SO3, nilai tetapan kesetimbangan konsentrasi (Kc) pada suhu tersebut adalah...\nA. 0,25\nB. 0,50\nC. 1,00\nD. 2,00\nE. 4,00\n\nPembahasan:\n1. Susun tabel MRS dalam satuan mol:\n   - Mula-mula (M) : SO3 = 4 mol, SO2 = 0 mol, O2 = 0 mol.\n   - Setimbang (S) : SO3 tersisa 2 mol -> berarti SO3 yang bereaksi (R) adalah 4 - 2 = 2 mol.\n   - Sesuai rasio koefisien 2 : 2 : 1, terbentuk SO2 = 2 mol dan O2 = 1 mol pada keadaan setimbang.\n2. Ubah mol setimbang menjadi konsentrasi molaritas (bagi dengan V = 2 liter!):\n   [SO3] = 2 mol / 2 L = 1,0 M;  [SO2] = 2 mol / 2 L = 1,0 M;  [O2] = 1 mol / 2 L = 0,5 M.\n3. Hitung nilai Kc: Kc = ([SO2]^2 * [O2]) / [SO3]^2 = (1,0^2 * 0,5) / (1,0^2) = 0,50.\nJawaban: B',
              },
            ],
          },
        ],
      },
      {
        title: 'Kesetimbangan Ion dalam Larutan Asam-Basa',
        orderIndex: 2,
        lessons: [
          {
            title: 'Membedakan Larutan Penyangga (Buffer) vs Hidrolisis Garam via Tabel MRS',
            slug: 'buffer-vs-hidrolisis-garam',
            estimatedReadMinutes: 16,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Kebingungan terbesar siswa SMA ketika mencampurkan larutan asam dan basa (misalnya CH3COOH dengan NaOH, atau NH3 dengan HCl) adalah memutuskan rumus mana yang harus dipakai: rumus asam/basa kuat biasa, rumus Larutan Penyangga (Buffer), atau rumus Hidrolisis Garam? Jawabannya TIDAK PERNAH ditebak dari judul soal, melainkan ditentukan 100 persen oleh apa yang TERSISA pada baris terakhir (baris S) tabel MRS (Mula-mula, Reaksi, Sisa)!\n\nAturan keputusan baris S sangat tegas dan berlaku universal:\n1. Apabila pada baris S masih TERSISA asam lemah (atau basa lemah) BERSAMA garam konjugasinya sementara spesi kuatnya habis (0), maka sistem tersebut adalah LARUTAN PENYANGGA (BUFFER). Gunakan [H+] = Ka * (mol_asam_sisa / mol_basa_konjugasi) tanpa perlu membagi volume campuran karena volumenya saling mencoret!\n2. Apabila pada baris S KEDUA pereaksi asam dan basa sama-sama HABIS (0 dan 0) sehingga hanya tersisa garam hasil reaksi antara lemah dan kuat, maka sistem tersebut mengalami HIDROLISIS GARAM. Di sini Anda WAJIB membagi mol garam dengan VOLUME TOTAL CAMPURAN (V_asam + V_basa) untuk memperoleh konsentrasi molar ion terhidrolisis sebelum masuk ke rumus akar sqrt((Kw / Ka) * M_ion).\n3. Apabila pada baris S yang tersisa justru ASAM KUAT atau BASA KUAT, abaikan kontribusi spesi lemah dan hitung pH langsung dari molaritas sisa spesi kuat dibagi volume total campuran.',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.kimiaMrsBuffer,
                caption: 'Pohon keputusan penentuan pH campuran asam-basa berdasarkan baris Sisa pada tabel MRS',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Keputusan Baris Sisa (S) Tabel MRS (Campuran Lemah + Kuat):\n1. Sisa LEMAH + GARAM (Kuat Habis) ===> BUFFER (Penyangga):\n   - Penyangga Asam : [H+]  = Ka * (n_asam_sisa / n_basa_konjugasi)   [Hati-hati valensi garam (CH3COO)2Ca -> x2!]\n   - Penyangga Basa : [OH-] = Kb * (n_basa_sisa / n_asam_konjugasi)\n\n2. Asam HABIS & Basa HABIS (Hanya Sisa GARAM) ===> HIDROLISIS:\n   - Garam dari Asam Lemah + Basa Kuat (sifat BASA, pH > 7):\n     [OH-] = sqrt( (Kw / Ka) * [Anion_Garam] ),  dengan [Anion] = (valensi * mmol_garam) / V_total_mL\n   - Garam dari Basa Lemah + Asam Kuat (sifat ASAM, pH < 7):\n     [H+]  = sqrt( (Kw / Kb) * [Kation_Garam] )\n\n3. Sisa ASAM KUAT / BASA KUAT ===> Dominasi Spesi Kuat:\n   - [H+] = (a * mmol_asam_kuat_sisa) / V_total_mL',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'PERINGATAN',
                textContent:
                  'Waspadai garam bervalensi dua seperti kalsium asetat Ca(CH3COO)2 atau amonium sulfat (NH4)2SO4! Satu mol Ca(CH3COO)2 mengandung DUA mol ion basa konjugasi CH3COO-, sehingga baik pada rumus Buffer maupun Hidrolisis konsentrasi/mol ion konjugasinya wajib dikalikan 2!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebanyak 100 mL larutan asam asetat CH3COOH 0,3 M (Ka = 1,0 * 10^(-5)) dicampurkan dengan 100 mL larutan natrium hidroksida NaOH 0,1 M. Nilai pH larutan campuran yang terbentuk adalah...\nA. 5 - log 3\nB. 5 - log 2\nC. 5\nD. 5 + log 2\nE. 9\n\nPembahasan:\n1. Hitung jumlah milimol mula-mula (M):\n   - n(CH3COOH) = 100 mL * 0,3 M = 30 mmol.\n   - n(NaOH) = 100 mL * 0,1 M = 10 mmol.\n2. Reaksikan: CH3COOH + NaOH -> CH3COONa + H2O. NaOH (10 mmol) habis sebagai pereaksi pembatas.\n3. Cek baris Sisa (S): tersisa CH3COOH = 30 - 10 = 20 mmol, NaOH = 0 mmol, dan terbentuk CH3COONa = 10 mmol. Karena tersisa asam lemah beserta garam basa konjugasinya, terbentuk LARUTAN PENYANGGA ASAM.\n4. Hitung [H+] = Ka * (n_asam / n_garam) = 10^(-5) * (20 / 10) = 2 * 10^(-5) M.\n5. Maka pH = -log(2 * 10^(-5)) = 5 - log 2.\nJawaban: B',
              },
            ],
          },
          {
            title: 'Kurva Titrasi Asam-Basa, Titik Ekuivalen & Kelarutan Ksp',
            slug: 'titrasi-asam-basa-kelarutan-ksp',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Titrasi asam-basa memadukan seluruh konsep stoikiometri larutan dalam satu kurva perubahan pH. Titik Ekuivalen adalah kondisi stoikiometris saat jumlah mol ekivalen asam tepat sama dengan jumlah mol ekivalen basa (a * Ma * Va = b * Mb * Vb). Jangan anggap titik ekuivalen selalu berada di pH = 7! Titik ekuivalen hanya bernilai pH = 7 pada titrasi Asam Kuat dengan Basa Kuat. Pada titrasi Asam Lemah oleh Basa Kuat, titik ekuivalen terjadi pada pH > 7 (sekitar 8,5 hingga 9) karena garam yang terbentuk terhidrolisis sebagian menghasilkan ion OH-, sehingga indikator yang tepat adalah fenolftalein (trayek pH 8,3 - 10,0). Sebaliknya, titrasi Basa Lemah oleh Asam Kuat mencapai titik ekuivalen pada pH < 7 (sekitar 5 - 6).\n\nSelain titik ekuivalen, perhatikan daerah datar landai di tengah kurva titrasi asam lemah oleh basa kuat (tepat saat volume basa kuat yang ditambahkan baru setengah dari volume titik ekuivalen): pada titik setengah ekuivalen tersebut, mol asam lemah sisa sama persis dengan mol garam yang terbentuk, sehingga berlaku pH = pKa!\n\nPada topik kelarutan (s) dan hasil kali kelarutan (Ksp), garam sukar larut A_x B_y(s) <=> x A^(y+)(aq) + y B^(x-)(aq) memiliki hubungan Ksp = x^x * y^y * s^(x+y). Untuk meramalkan apakah pencampuran dua larutan akan menghasilkan endapan, hitung kuosien reaksi ion Qc dengan konsentrasi setelah pengenceran campuran: endapan mulai terbentuk hanya apabila Qc > Ksp. Kehadiran ion senama di dalam pelarut akan MEMPERKECIL kelarutan garam sukar larut sesuai Asas Le Chatelier.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Rumus Titrasi di Titik Ekuivalen:\n   (valensi_asam * M_a * V_a) = (valensi_basa * M_b * V_b)\n   - Kuat + Kuat         ==> Titik Ekuivalen pH = 7\n   - Asam Lemah + B.Kuat ==> Titik Ekuivalen pH > 7 (hitung pakai rumus HIDROLISIS basa!)\n   - Basa Lemah + A.Kuat ==> Titik Ekuivalen pH < 7 (hitung pakai rumus HIDROLISIS asam!)\n\n2. Hubungan Kelarutan Molar (s) dengan Ksp:\n   - Tipe 1:1 (AgCl, BaSO4)       : Ksp = s^2\n   - Tipe 2:1 / 1:2 (PbCl2, Ag2CrO4): Ksp = 4 * s^3\n   - Tipe 3:1 / 1:3 (Al(OH)3, Ag3PO4): Ksp = 27 * s^4\n   - Syarat Mengendap             : Qc > Ksp  (Qc = Ksp tepat jenuh; Qc < Ksp belum mengendap)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Saat menghitung Qc pencampuran dua larutan sama volume (misalnya 50 mL AgNO3 0,02 M + 50 mL NaCl 0,02 M), konsentrasi masing-masing ion langsung TERBELAH DUA menjadi 0,01 M akibat pengenceran volume ganda 100 mL! Jangan lupa membagi dua sebelum mengalikannya.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebanyak 50 mL larutan asam lemah monoprotik HA 0,2 M (Ka = 1,0 * 10^(-5)) dititrasi menggunakan larutan KOH 0,2 M. Berapakah pH larutan tepat pada saat tercapai titik ekuivalen? (Kw = 1,0 * 10^(-14))\nA. 5,0\nB. 7,0\nC. 8,5\nD. 9,0\nE. 9,5\n\nPembahasan:\n1. Tentukan volume KOH pada titik ekuivalen: M_a * V_a = M_b * V_b -> 0,2 * 50 = 0,2 * V_b -> V_b = 50 mL. Maka volume total larutan di titik ekuivalen adalah V_total = 50 + 50 = 100 mL.\n2. Pada titik ekuivalen, 10 mmol HA dan 10 mmol KOH tepat habis bereaksi membentuk 10 mmol garam KA.\n3. Hitung konsentrasi molar anion A- yang terhidrolisis (wajib bagi V_total = 100 mL!):\n   [A-] = 10 mmol / 100 mL = 0,1 M = 10^(-1) M.\n4. Gunakan rumus hidrolisis garam bersifat basa:\n   [OH-] = sqrt((Kw / Ka) * [A-]) = sqrt((10^(-14) / 10^(-5)) * 10^(-1)) = sqrt(10^(-10)) = 10^(-5) M.\n5. Diperoleh pOH = 5, sehingga pH = 14 - 5 = 9,0.\nJawaban: D',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 12: BIOLOGI SMA (SEL, METABOLISME & GENETIKA)
  // =========================================================================
  {
    title: 'Biologi SMA: Struktur Sel, Metabolisme Energi & Genetika Molekuler',
    slug: 'biologi-sel-metabolisme-genetika-sma',
    description:
      'Pelajari mekanisme biologi sel dan molekuler secara terstruktur mulai dari organel dan osmosis membran, neraca ATP respirasi aerob, reaksi terang-gelap fotosintesis, hingga sintesis protein dan genetika Mendel.',
    category: 'Sains',
    level: 'BEGINNER',
    isFree: true,
    thumbnailUrl: THUMB.sains,
    modules: [
      {
        title: 'Biologi Sel, Transport Membran & Metabolisme Energi',
        orderIndex: 1,
        lessons: [
          {
            title: 'Struktur Organel Sel Eukariotik & Mekanisme Transport Membran',
            slug: 'organel-sel-transport-membran',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Sel eukariotik memiliki sistem endomembran terkoordinasi untuk menyintesis, memodifikasi, dan mengirimkan biomolekul. Jalur sekresi protein ekstraseluler (seperti hormon insulin atau enzim pencernaan) selalu mengikuti urutan baku: ribosom yang menempel pada Retikulum Endoplasma Kasar (REK) menyintesis rantai polipeptida -> vesikula transpor membawanya ke Badan Golgi untuk modifikasi glikosilasi, pemilahan, dan pengemasan -> vesikula sekretori melebur dengan membran plasma secara eksositosis. Adapun RE Halus berperan menyintesis lipid/hormon steroid dan menetralkan racun di sel hati, lisosom mencerna makromolekul intraseluler memakai enzim hidrolitik asam, sedangkan mitokondria dan kloroplas merupakan organel semiautonom bermembran ganda yang memiliki DNA sirkuler dan ribosom sendiri.\n\nMembran plasma tersusun atas fosfolipid bilayer bersifat selektif permeabel (ekor asam lemak hidrofobik di tengah, kepala fosfat hidrofilik di luar). Transpor PASIF tidak membutuhkan energi ATP karena bergerak menuruni gradien konsentrasi: difusi sederhana (untuk molekul kecil nonpolar seperti O2 dan CO2), difusi terfasilitasi (lewat protein kanal/pembawa untuk glukosa dan ion), serta OSMOSIS. Ingat arah osmosis agar tidak pernah terbalik: molekul AIR selalu berpindah dari larutan HIPOTONIK (encer, konsentrasi zat terlarut rendah, potensial air tinggi) menuju larutan HIPERTONIK (pekat, konsentrasi zat terlarut tinggi) melewati membran semipermeabel!\n\nSebaliknya, Transpor AKTIF melawan gradien konsentrasi (dari rendah ke tinggi) sehingga mutlak memerlukan hidrolisis ATP, contohnya pompa ion Na+-K+ (memompa 3 ion Na+ keluar sel dan 2 ion K+ masuk sel) serta transpor makromolekul via endositosis dan eksositosis.',
              },
              {
                blockType: LessonBlockType.VIDEO,
                orderIndex: 2,
                mediaUrl: VID.biology,
                caption: 'Tur visual struktur sel eukariotik, sistem endomembran, dan pembagian kerja antarorganel',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Pembeda Organel Sel Tumbuhan vs Sel Hewan:\n- KHAS TUMBUHAN : Dinding sel selulosa, Kloroplas (plastida), Vakuola sentral besar (tonoplas)\n- KHAS HEWAN    : Sentrosom (sepasang sentriol), Lisosom sejati\n\nNasib Sel dalam Berbagai Tonisitas Larutan Luar (Arah Air Osmosis: Hipotonik -> Hipertonik):\nKondisi Larutan Luar | Sel Hewan (Eritrosit)           | Sel Tumbuhan (Berdinding Sel Kaku)\n---------------------+---------------------------------+------------------------------------\nHIPERTONIK (Pekat)   | Air keluar -> KRENASI (keriput) | Air keluar -> PLASMOLISIS (lepas dinding)\nISOTONIK   (Seimbang)| Bentuk normal bikonkaf          | Flaksid (lembek normal)\nHIPOTONIK  (Encer)   | Air masuk  -> HEMOLISIS (pecah!)| Air masuk  -> TURGID (tegang, tak pecah)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'PERINGATAN',
                textContent:
                  'Jangan tertukar arah difusi zat terlarut dengan arah osmosis pelarut air! Pada osmosis melewati membran semipermeabel yang menahan gula, yang berpindah adalah AIR dari ruang gula encer (hipotonik) ke ruang gula pekat (hipertonik) hingga permukaan larutan pekat naik.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSeorang siswa meneteskan larutan garam NaCl 10% (sangat pekat) pada preparat mikroskopik sayatan epidermis daun Rhoeo discolor berwarna ungu dan pada preparat apusan sel darah merah manusia. Perubahan mikroskopik yang akan teramati setelah beberapa menit pada masing-masing sel adalah...\nA. Sel Rhoeo discolor mengalami turgid, sedangkan sel darah merah mengalami krenasi.\nB. Sel Rhoeo discolor mengalami plasmolisis, sedangkan sel darah merah mengalami hemolisis.\nC. Sel Rhoeo discolor mengalami plasmolisis, sedangkan sel darah merah mengalami krenasi.\nD. Kedua jenis sel sama-sama pecah (lisis) akibat tekanan osmotik larutan garam.\nE. Sel Rhoeo discolor tidak mengalami perubahan apa pun karena dilindungi dinding sel kedap air.\n\nPembahasan:\n1. Larutan NaCl 10% bersifat HIPERTONIK (lebih pekat) dibandingkan cairan sitoplasma sel tumbuhan maupun cairan sel darah merah (~0,9% NaCl).\n2. Akibatnya, air bergerak keluar dari dalam kedua sel menuju larutan luar secara osmosis.\n3. Pada sel tumbuhan Rhoeo discolor, menyusutnya volume protoplasma membuat membran plasma terlepas dari dinding sel yang kaku; peristiwa ini disebut PLASMOLISIS.\n4. Pada sel darah merah (tidak berdinding sel), keluarnya air menyebabkan sel mengerut/keriput; peristiwa ini disebut KRENASI.\nJawaban: C',
              },
            ],
          },
          {
            title: 'Tahapan Respirasi Aerob: Glikolisis, Siklus Krebs & Fosforilasi Oksidatif',
            slug: 'respirasi-aerob-atp',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Respirasi seluler aerob mengoksidasi 1 molekul glukosa (C6H12O6) secara bertahap menjadi 6 CO2 dan 6 H2O untuk memanen energi kimia dalam bentuk ATP. Agar tidak menghafal secara acak, pegang selalu LOKASI, SUBSTRAT MASUK, dan PRODUK KELUAR dari keempat tahapannya!\n\nTahap 1 adalah Glikolisis di SITOSOL (sitoplasma, berlangsung tanpa membutuhkan O2 langsung): 1 glukosa (6C) dipecah menjadi 2 asam piruvat (3C), menghasilkan laba bersih 2 ATP (fosforilasi tingkat substrat) dan 2 NADH, tanpa melepas CO2 sama sekali. Tahap 2 adalah Dekarboksilasi Oksidatif di MATRIKS MITOKONDRIA: 2 asam piruvat (3C) diubah menjadi 2 asetil-KoA (2C), melepaskan 2 molekul CO2 pertama dan menghasilkan 2 NADH (0 ATP).\n\nTahap 3 adalah Siklus Krebs (Siklus Asam Sitrat) yang juga terjadi di MATRIKS MITOKONDRIA: 2 asetil-KoA bergabung dengan oksaloasetat membentuk asam sitrat (6C), lalu melalui serangkaian oksidasi melepaskan 4 CO2, 2 ATP (setara GTP), 6 NADH, dan 2 FADH2. Tahap 4 adalah Rantai Transpor Elektron dan Kemiosmosis (Fosforilasi Oksidatif) pada KRISTA (membran dalam mitokondria): seluruh 10 NADH dan 2 FADH2 menyumbangkan elektronnya untuk memompa proton H+ melintasi membran dalam, menggerakkan enzim ATP sintase, sementara gas OKSIGEN (O2) berperan sebagai akseptor elektron terakhir yang mengikat H+ membentuk molekul air (H2O).',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.biologiRespirasi,
                caption: 'Alur empat tahapan respirasi aerob dari sitosol ke matriks dan krista mitokondria beserta neraca ATP',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Tabel Neraca Lengkap Respirasi Aerob (Per 1 Molekul Glukosa):\nTahap                  | Lokasi               | Input Utama    | Output Langsung\n-----------------------+----------------------+----------------+-----------------------------\n1. Glikolisis          | Sitosol (Sitoplasma) | 1 Glukosa (6C) | 2 Piruvat, 2 ATP, 2 NADH\n2. Dekarboksilasi Oks. | Matriks Mitokondria  | 2 Piruvat (3C) | 2 Asetil-KoA, 2 CO2, 2 NADH\n3. Siklus Krebs        | Matriks Mitokondria  | 2 Asetil-KoA   | 4 CO2, 2 ATP, 6 NADH, 2 FADH2\n4. Transpor Elektron   | Krista (Membran Dlm) | 10 NADH,2 FADH2| ~32-34 ATP + 6 H2O (butuh O2!)\n\nFermentasi (Anaerob di Sitosol, hanya 2 ATP bersih, tujuan: regenerasi NAD+!):\n- Fermentasi Alkohol (Ragi/Saccharomyces): Glukosa -> 2 Etanol + 2 CO2 + 2 ATP\n- Fermentasi Asam Laktat (Sel Otot)      : Glukosa -> 2 Asam Laktat + 2 ATP (TANPA gas CO2!)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'TIP',
                textContent:
                  'Pertanyaan jebakan favorit TKA Biologi: "Pada tahapan manakah gas O2 digunakan secara langsung dan gas CO2 dilepaskan?" Ingat: CO2 sudah habis dilepaskan di Dekarboksilasi Oksidatif (2 CO2) dan Siklus Krebs (4 CO2), sedangkan O2 BARU masuk di tahap paling akhir (Transpor Elektron) untuk membentuk H2O!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nApabila pasokan oksigen ke dalam sel eukariotik tiba-tiba dihentikan, rantai transpor elektron di krista mitokondria berhenti bekerja. Mengapa sel otot rangka manusia tetap mampu menjalankan glikolisis untuk waktu singkat melalui fermentasi asam laktat?\nA. Karena asam laktat dapat langsung masuk ke siklus Krebs menghasilkan 6 FADH2 tanpa oksigen.\nB. Karena perubahan asam piruvat menjadi asam laktat mengoksidasi kembali NADH menjadi NAD+ sehingga glikolisis tidak terhenti.\nC. Karena fermentasi asam laktat melepaskan gas CO2 yang memutar enzim ATP sintase di sitosol.\nD. Karena asam laktat memecah molekul air menjadi oksigen bebas di dalam sitoplasma.\nE. Karena fermentasi asam laktat menghasilkan 36 ATP per glukosa tanpa memerlukan mitokondria.\n\nPembahasan:\n1. Glikolisis membutuhkan pasokan koenzim NAD+ teroksidasi untuk mengubah gliseraldehida-3-fosfat dan menghasilkan 2 ATP bersih.\n2. Saat transpor elektron berhenti akibat ketiadaan O2, NADH menumpuk dan stok NAD+ terancam habis.\n3. Fermentasi asam laktat mereduksi asam piruvat menjadi asam laktat menggunakan elektron dari NADH, sehingga NAD+ terbentuk kembali (diregenerasi) dan glikolisis tetap dapat berjalan menghasilkan 2 ATP darurat (tanpa melepaskan CO2).\nJawaban: B',
              },
            ],
          },
        ],
      },
      {
        title: 'Fotosintesis & Genetika Molekuler',
        orderIndex: 2,
        lessons: [
          {
            title: 'Reaksi Terang Fotofosforilasi, Siklus Calvin & Jalur C3-C4-CAM',
            slug: 'fotosintesis-siklus-calvin-c4',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Fotosintesis merupakan reaksi anabolisme pengubahan energi cahaya menjadi energi ikatan kimia glukosa di dalam kloroplas melalui dua rangkaian reaksi yang saling bergantung: Reaksi Terang di MEMBRAN TILAKOID (grana) dan Siklus Calvin (Reaksi Gelap) di STROMA. Fakta eksperimen isotop O-18 yang wajib Anda ingat: seluruh gas oksigen (O2) yang dilepaskan tumbuhan ke udara berasal dari pemecahan molekul AIR (fotolisis H2O) pada Reaksi Terang, BUKAN berasal dari pemecahan gas CO2!\n\nDalam Reaksi Terang, aliran elektron nonsiklik melibatkan Fotosistem II (P680) dan Fotosistem I (P700): fotolisis H2O menyuplai elektron pengganti bagi P680 sambil membebaskan O2, lalu aliran elektron membentuk ATP dan mereduksi NADP+ menjadi NADPH. Adapun aliran elektron siklik hanya melibatkan Fotosistem I (P700) dan hanya menghasilkan ATP tambahan tanpa NADPH maupun O2. Selanjutnya, ATP dan NADPH tersebut dikirim ke Stroma untuk menggerakkan tiga langkah Siklus Calvin: (1) Fiksasi CO2 oleh molekul RuBP (5C) yang dikatalisis enzim RuBisCO membentuk PGA (3C), (2) Reduksi PGA menjadi PGAL/G3P menggunakan ATP dan NADPH, serta (3) Regenerasi RuBP kembali dari sebagian besar PGAL.\n\nPada cuaca panas-kering saat stomata menutup, enzim RuBisCO pada tumbuhan C3 (padi, gandum) mudah salah mengikat O2 alih-alih CO2 (peristiwa merugikan bernama fotorespirasi). Tumbuhan C4 (jagung, tebu) mengatasinya dengan pemisahan RUANG: mengikat CO2 lebih dulu di sel mesofil memakai enzim PEP karboksilase (yang sangat spesifik terhadap CO2), lalu mengirimkannya ke sel seludang pembuluh untuk menjalani Siklus Calvin. Sementara itu, tumbuhan CAM (kaktus, nanas) melakukan pemisahan WAKTU: membuka stomata dan mengikat CO2 pada MALAM hari menjadi asam malat di vakuola, lalu menjalankan Siklus Calvin pada SIANG hari saat stomata tertutup.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Reaksi Terang (Membran Tilakoid / Grana):\n   - Nonsiklik (PS II P680 + PS I P700) : Input H2O + cahaya  ==> Output O2 + ATP + NADPH\n   - Siklik    (Hanya PS I P700)        : Input cahaya        ==> Output HANYA ATP (tanpa O2/NADPH)\n\n2. Siklus Calvin / Reaksi Gelap (Stroma, butuh ATP & NADPH dari Reaksi Terang):\n   - Tahap 1 Fiksasi    : CO2 + RuBP (5C) --[enzim RuBisCO]--> 2 PGA (3C)\n   - Tahap 2 Reduksi    : PGA + ATP + NADPH                 --> PGAL / G3P (bahan baku glukosa)\n   - Tahap 3 Regenerasi : 5 dari 6 PGAL + ATP               --> membentuk kembali RuBP\n\n3. Adaptasi Fiksasi Karbon:\n   - C3 (Padi, Kedelai) : Langsung RuBisCO di mesofil (rawan fotorespirasi saat terik)\n   - C4 (Jagung, Tebu)  : Pisah RUANG -> PEP karboksilase (mesofil) lalu RuBisCO (seludang pembuluh)\n   - CAM (Kaktus, Nanas): Pisah WAKTU -> Fiksasi CO2 MALAM hari, Siklus Calvin SIANG hari',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Istilah "Reaksi Gelap" untuk Siklus Calvin sering menyesatkan siswa seolah-olah reaksi tersebut hanya terjadi pada malam hari di kegelapan! Faktanya, pada tanaman C3 dan C4, Siklus Calvin berlangsung pada SIANG hari karena terus membutuhkan pasokan segar ATP dan NADPH dari Reaksi Terang.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nMengapa tanaman jagung (Zea mays, tumbuhan C4) mampu mempertahankan laju fotosintesis bersih yang jauh lebih tinggi dibandingkan tanaman padi (Oryza sativa, tumbuhan C3) pada kondisi intensitas cahaya terik dan suhu lingkungan tinggi?\nA. Tanaman jagung membuka stomatanya hanya pada malam hari untuk menyimpan asam malat di vakuola.\nB. Tanaman jagung tidak menggunakan enzim RuBisCO maupun Siklus Calvin dalam pembentukan glukosa.\nC. Enzim PEP karboksilase di sel mesofil jagung memiliki afinitas tinggi terhadap CO2 dan memompa karbon ke sel seludang pembuluh sehingga menekan fotorespirasi.\nD. Kloroplas tanaman jagung mampu memecah gas CO2 secara langsung melalui fotolisis tanpa memerlukan air.\nE. Tanaman jagung hanya menjalankan fotofosforilasi siklik sehingga tidak membutuhkan molekul NADPH.\n\nPembahasan:\n1. Jagung adalah tumbuhan C4 (bukan CAM; membuka stomata malam hari di Opsi A adalah ciri CAM seperti kaktus/nanas).\n2. Tumbuhan C4 tetap menggunakan Siklus Calvin dan RuBisCO, tetapi melokalisasinya di dalam sel seludang pembuluh (anatomi Kranz) yang terlindung dari kadar O2 tinggi.\n3. Di sel mesofil luar, enzim PEP karboksilase menangkap CO2 dengan efisiensi tinggi tanpa terganggu O2, lalu memompanya sebagai senyawa 4-karbon ke seludang pembuluh sehingga fotorespirasi berhasil ditekan.\nJawaban: C',
              },
            ],
          },
          {
            title: 'Replikasi DNA, Sintesis Protein (Transkripsi-Translasi) & Hukum Mendel',
            slug: 'sintesis-protein-hukum-mendel',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Aliran informasi genetik dalam Dogma Sentral Biologi Molekuler mengalir dari DNA menuju RNA melalui TRANSKRIPSI (di dalam nukleus pada sel eukariotik), lalu dari mRNA menuju rantai polipeptida/asam amino melalui TRANSLASI (di ribosom sitoplasma/RE Kasar). Kesalahan nomor satu dalam menjawab soal urutan basa nitrogen sintesis protein adalah tidak memeriksa label untai DNA yang diberikan soal! Untai DNA yang dibaca langsung oleh enzim RNA polimerase dari arah 3\' ke 5\' memiliki empat nama sinonim: untai CETAKAN (template), ANTISENSE, atau NON-CODING. Sebaliknya, untai pasangannya (arah 5\' ke 3\') disebut untai SENSE atau CODING.\n\nAturan pasangan basa komplementer sangat sederhana: pada DNA berlaku A-T dan G-C, sedangkan pada RNA tidak terdapat timin (T) melainkan digantikan oleh urasil (U)! Akibatnya, urutan kodon mRNA (5\' -> 3\') merupakan komplemen dari DNA template (3\' -> 5\'), dan sekaligus SAMA PERSIS dengan urutan DNA coding/sense kecuali setiap huruf T diganti menjadi U! Sementara itu, antikodon pada tRNA adalah komplemen dari kodon mRNA. Ingat selalu bahwa pembacaan tabel kamus asam amino SELALU didasarkan pada triplet KODON mRNA (bukan antikodon tRNA)!\n\nDalam genetika persilangan Hukum I Mendel (segregasi alel) dan Hukum II Mendel (asortasi bebas dua gen tidak terpaut), hindari menggambar papan catur Punnett 16 kotak untuk dihibrid! Pecahlah persilangan dihibrid (misalnya AaBb x AaBb) menjadi perkalian peluang dua monohibrid independen (Aa x Aa dikalikan Bb x Bb). Teknik perkalian peluang ini jauh lebih cepat dan tahan salah hitung, bahkan untuk trihibrid sekalipun.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  'Kunci Cepat Urutan Basa Sintesis Protein:\n- DNA Sense / Coding      (5\' -> 3\') :  5\' - ATG  CCT  GTA  TGA - 3\'\n- DNA Antisense / Template(3\' -> 5\') :  3\' - TAC  GGA  CAT  ACT - 5\'  [Dibaca RNA Polimerase]\n- Kodon mRNA / dRNA       (5\' -> 3\') :  5\' - AUG  CCU  GUA  UGA - 3\'  [ACUAN TABEL ASAM AMINO!]\n- Antikodon tRNA          (3\' -> 5\') :  3\' - UAC  GGA  CAU  ACU - 5\'\n  (Cek kilat: mRNA == DNA Sense dengan T -> U;  Antikodon tRNA == DNA Template dengan T -> U!)\n\nRasio Fenotipe F2 Dihibrid (AaBb x AaBb = 9 : 3 : 3 : 1) & Penyimpangan Semu:\n- Kriptomeri (9:3:4) | Epistasis Dominan (12:3:1) | Komplementer (9:7) | Polimeri (15:1)\n- Jumlah Macam Gamet = 2^n  (n = banyaknya pasangan alel heterozigot, selama gen bebas)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Jika soal menyajikan tabel daftar "Kodon dan Asam Amino" lalu meminta urutan asam amino dari sepotong DNA Template, JANGAN mencocokkan antikodon tRNA ke tabel tersebut! Tabel kamus genetik adalah milik KODON mRNA (dengan kodon start AUG = Metionin).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSepotong untai DNA cetakan (template/antisense) memiliki urutan basa nitrogen: 3\'-TAC GGA CAT-5\'. Diketahui kamus kodon mRNA: AUG = Metionin, UAC = Tirosin, CCU = Prolin, GGA = Glisin, GUA = Valin, CAU = Histidin. Urutan tiga asam amino yang disintesis beserta urutan antikodon tRNA kedua yang terlibat adalah...\nA. Metionin - Prolin - Valin ; antikodon tRNA kedua 3\'-GGA-5\'\nB. Metionin - Glisin - Histidin ; antikodon tRNA kedua 3\'-CCU-5\'\nC. Tirosin - Glisin - Histidin ; antikodon tRNA kedua 3\'-GGA-5\'\nD. Metionin - Prolin - Valin ; antikodon tRNA kedua 5\'-CCU-3\'\nE. Tirosin - Prolin - Valin ; antikodon tRNA kedua 3\'-CAU-5\'\n\nPembahasan:\n1. Transkripsikan DNA template (3\'-TAC GGA CAT-5\') menjadi kodon mRNA komplementer (A->U, T->A, C->G, G->C):\n   mRNA = 5\'-AUG CCU GUA-3\'.\n2. Terjemahkan berdasarkan kamus KODON mRNA:\n   - AUG = Metionin\n   - CCU = Prolin\n   - GUA = Valin\n   Urutan polipeptidanya adalah Metionin - Prolin - Valin.\n3. Kodon kedua pada mRNA adalah 5\'-CCU-3\', sehingga antikodon komplementer pada tRNA kedua adalah 3\'-GGA-5\'.\nJawaban: A',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 13: EKONOMI SMA (PASAR, MAKRO & AKUNTANSI)
  // =========================================================================
  {
    title: 'Ekonomi SMA: Mekanisme Pasar, Kebijakan Makro & Siklus Akuntansi',
    slug: 'ekonomi-pasar-makro-akuntansi-sma',
    description:
      'Pelajari konsep inti ekonomi mikro, makro, dan akuntansi perusahaan jasa-dagang untuk SMA dan seleksi PTN: keseimbangan pasar dan pajak, elastisitas, kebijakan fiskal-moneter, hingga jurnal penyesuaian.',
    category: 'Sosial & Ekonomi',
    level: 'BEGINNER',
    isFree: true,
    thumbnailUrl: THUMB.ekonomi,
    modules: [
      {
        title: 'Ekonomi Mikro: Permintaan, Penawaran & Elastisitas',
        orderIndex: 1,
        lessons: [
          {
            title: 'Pergeseran vs Pergerakan Kurva Permintaan-Penawaran & Keseimbangan Pajak',
            slug: 'pergeseran-kurva-permintaan',
            estimatedReadMinutes: 15,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Fondasi terpenting dalam membaca grafik mekanisme pasar adalah membedakan PERGERAKAN di sepanjang kurva (movement along the curve) dengan PERGESERAN seluruh kurva ke kiri atau ke kanan (shift of the curve). Pergerakan di sepanjang satu kurva permintaan yang tetap HANYA disebabkan oleh satu faktor tunggal: perubahan harga barang itu sendiri (ceteris paribus). Sebaliknya, apabila faktor SELAIN harga barang itu sendiri yang berubah (seperti pendapatan konsumen, selera, jumlah penduduk, harga barang substitusi, atau harga barang komplementer), maka seluruh kurva permintaan BERGESER ke kanan (permintaan meningkat) atau ke kiri (permintaan menurun).\n\nSebagai contoh klasik: ketika harga biji kopi melonjak, di pasar KOPI terjadi pergerakan titik naik ke kiri-atas di sepanjang kurva permintaan kopi. Namun, dampaknya terhadap pasar TEH (barang substitusi yang harganya tidak naik) adalah konsumen beralih membeli teh sehingga kurva permintaan TEH bergeser seluruhnya ke KANAN! Sebaliknya, untuk GULA/KRIMER KOPI (barang komplementer), kurva permintaannya bergeser ke KIRI. Pada sisi penawaran (produsen), kemajuan teknologi mesin dan penurunan biaya bahan baku menggeser kurva penawaran ke kanan-bawah.\n\nSecara matematis, keseimbangan pasar tercapai saat Qd = Qs (atau Pd = Ps). Ketika pemerintah mengenakan pajak spesifik sebesar t rupiah per unit kepada produsen, biaya jual naik sehingga kurva penawaran bergeser ke kiri-atas menjadi Ps\' = Ps + t (atau apabila dinyatakan dalam Q terhadap P, substitusikan P menjadi (P - t) pada persamaan Qs awal: Qs\' = f(P - t)). Sebaliknya, pemberian subsidi s per unit menurunkan harga penawaran menjadi Ps\' = Ps - s (atau Qs\' = f(P + s)).',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.ekonomiPasar,
                caption: 'Perbandingan pergerakan sepanjang kurva akibat harga sendiri vs pergeseran kurva dan titik ekuilibrium baru',
              },
              {
                blockType: LessonBlockType.VIDEO,
                orderIndex: 3,
                mediaUrl: VID.economics,
                caption: 'Penjelasan hukum permintaan, hukum penawaran, dan pembentukan harga keseimbangan pasar',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 4,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Pemicu Pergeseran Kurva Permintaan (D) ke KANAN:\n   - Pendapatan naik (untuk barang normal; untuk barang inferior justru geser ke kiri!)\n   - Harga barang SUBSTITUSI naik   |   Harga barang KOMPLEMENTER turun\n   - Ekspektasi harga masa depan akan naik / jumlah penduduk bertambah\n\n2. Pemicu Pergeseran Kurva Penawaran (S) ke KANAN:\n   - Biaya produksi/input turun, teknologi makin efisien, subsidi pemerintah, jumlah produsen naik\n\n3. Rumus Keseimbangan Setelah Pajak (t/unit) & Subsidi (s/unit):\n   - Jika fungsi berbentuk P = a + bQ :  P_s(pajak) = a + bQ + t   |  P_s(subsidi) = a + bQ - s\n   - Jika fungsi berbentuk Q = c + dP :  Q_s(pajak) = c + d(P - t) |  Q_s(subsidi) = c + d(P + s)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 5,
                caption: 'PERINGATAN',
                textContent:
                  'Hati-hati tanda +/- saat memasukkan pajak pada fungsi berbentuk Qs = -20 + 2P! Banyak siswa keliru menulis Qs\' = -20 + 2P + 4 (itu menambah jumlah barang penawaran!). Pajak membuat penawaran berkurang pada tingkat harga yang sama, jadi wajib ganti P dengan (P - t): Qs\' = -20 + 2(P - 4) = -28 + 2P.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 6,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nDi pasar komoditas lokal, fungsi permintaan suatu barang dinyatakan oleh Qd = 60 - 2P dan fungsi penawarannya Qs = -20 + 2P (P dalam ribuan rupiah, Q dalam unit). Apabila pemerintah menetapkan pajak penjualan sebesar Rp4.000 per unit (t = 4), maka titik keseimbangan pasar setelah pajak (Q\', P\') adalah...\nA. (16 unit, Rp22.000)\nB. (18 unit, Rp21.000)\nC. (20 unit, Rp24.000)\nD. (22 unit, Rp16.000)\nE. (24 unit, Rp18.000)\n\nPembahasan:\n1. Bentuk fungsi penawaran baru setelah pajak t = 4 dengan mengganti P menjadi (P - 4) pada Qs:\n   Qs\' = -20 + 2(P - 4) = -20 + 2P - 8 = -28 + 2P.\n2. Samakan fungsi permintaan tetap Qd dengan fungsi penawaran baru Qs\':\n   60 - 2P = -28 + 2P -> 88 = 4P -> P\' = 22 (Rp22.000).\n3. Substitusikan P\' = 22 ke dalam Qd untuk memperoleh kuantitas keseimbangan baru:\n   Q\' = 60 - 2(22) = 60 - 44 = 16 unit.\n4. Jadi keseimbangan pasar setelah pajak adalah (16 unit, Rp22.000).\nJawaban: A',
              },
            ],
          },
          {
            title: 'Elastisitas Harga, Elastisitas Silang & Struktur Pasar Persaingan',
            slug: 'elastisitas-harga-struktur-pasar',
            estimatedReadMinutes: 14,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Elastisitas harga permintaan (Ed) mengukur seberapa peka persentase perubahan jumlah barang yang diminta terhadap persentase perubahan harganya: Ed = |(% Delta Q) / (% Delta P)| = |(Delta Q / Delta P) * (P1 / Q1)| (atau menggunakan turunan pertama |Q\'(P)| * (P / Q) jika diketahui fungsi kontinu pada satu titik). Barang kebutuhan pokok tanpa substitusi dekat (seperti beras atau garam) bersifat INELASTIS (Ed < 1): kenaikan harga hanya sedikit mengurangi pembelian. Sebaliknya, barang mewah atau barang yang memiliki banyak produk pengganti bersifat ELASTIS (Ed > 1).\n\nPemahaman elastisitas menentukan strategi penerimaan total penjual (Total Revenue, TR = P * Q)! Pada barang berpermintaan ELASTIS (Ed > 1), persentase lonjakan pembeli lebih besar daripada persentase diskon harga, sehingga strategi MENURUNKAN harga (diskon) justru MENAIKKAN penerimaan total TR. Sebaliknya, pada barang INELASTIS (Ed < 1), menaikkan harga justru menaikkan TR.\n\nSelain elastisitas harga sendiri, perhatikan tanda positif/negatif pada Elastisitas Silang (Ec = % Delta Qx / % Delta Py) dan Elastisitas Pendapatan (Ey = % Delta Q / % Delta Y) yang TIDAK dimutlakkan! Ec > 0 (positif) membuktikan X dan Y adalah barang SUBSTITUSI, sedangkan Ec < 0 (negatif) membuktikan X dan Y adalah barang KOMPLEMENTER. Pada struktur pasar, ingat bahwa laba maksimum di SEMUA jenis pasar (baik pasar persaingan sempurna dengan P = MR, monopoli, maupun monopolistik) selalu tercapai pada syarat universal MR = MC (Marginal Revenue sama dengan Marginal Cost).',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Klasifikasi Elastisitas Harga (Nilai Mutlak |Ed|):\n   - |Ed| > 1  : ELASTIS (Barang mewah/banyak substitusi -> Turunkan P agar TR naik!)\n   - |Ed| < 1  : INELASTIS (Kebutuhan pokok -> Naikkan P maka TR naik)\n   - |Ed| = 1  : UNITER (TR sudah maksimum) | |Ed| = 0 : Inelastis Sempurna | |Ed| = inf : Elastis Sempurna\n   - Rumus Titik Fungsi Qd(P): |Ed| = |dQ/dP| * (P / Q)\n\n2. Elastisitas Silang (Ec) & Pendapatan (Ey) [TANDA + / - SANGAT PENTING!]:\n   - Ec > 0 : Barang Substitusi      |   Ec < 0 : Barang Komplementer\n   - Ey < 0 : Barang Inferior        |   0 < Ey < 1 : Barang Normal Pokok | Ey > 1 : Barang Mewah\n\n3. Ciri Struktur Pasar & Laba Maksimum (Syarat Laba Maksimum Universal: MR = MC):\n   - Persaingan Sempurna : Barang homogen, price taker, kurva permintaan perusahaan datar (P = AR = MR)\n   - Monopoli            : 1 penjual, tanpa substitusi dekat, hambatan masuk tinggi, price maker (P > MR)\n   - Persaingan Monopolistik: Banyak penjual, diferensiasi produk/merek (sabun, kafe), mudah keluar-masuk',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Saat menghitung Ed dari dua titik (P1, Q1) ke (P2, Q2), gunakan P1 dan Q1 (harga dan kuantitas AWAL sebelum berubah) sebagai pengali (P1 / Q1)! Jangan tertukar memakai P2 dan Q2 karena nilainya akan meleset jauh.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebuah gerai minuman teh susu mencatat bahwa ketika harga per gelas Rp10.000, penjualan rata-rata mencapai 200 gelas per hari. Ketika manajemen menaikkan harga menjadi Rp12.000 per gelas, penjualan turun menjadi 140 gelas per hari. Berapakah koefisien elastisitas harga permintaannya dan strategi apa yang tepat untuk meningkatkan penerimaan total (TR)?\nA. Ed = 0,67 (inelastis); manajemen sebaiknya terus menaikkan harga jual.\nB. Ed = 1,00 (uniter); perubahan harga tidak memengaruhi penerimaan total.\nC. Ed = 1,50 (elastis); manajemen tidak disarankan menaikkan harga karena TR justru turun dari Rp2.000.000 menjadi Rp1.680.000.\nD. Ed = 1,50 (elastis); menaikkan harga ke Rp12.000 terbukti meningkatkan penerimaan total harian.\nE. Ed = 2,14 (elastis); permintaan minuman tersebut termasuk barang kebutuhan pokok.\n\nPembahasan:\n1. Identifikasi data awal dan perubahan: P1 = 10.000, Q1 = 200; P2 = 12.000, Q2 = 140. Maka Delta P = +2.000 dan Delta Q = -60.\n2. Hitung koefisien elastisitas: |Ed| = |Delta Q / Delta P| * (P1 / Q1) = |-60 / 2.000| * (10.000 / 200) = (60 / 2.000) * 50 = 3.000 / 2.000 = 1,50 (> 1, bersifat ELASTIS).\n3. Cek dampak nyata pada TR: TR_awal = 10.000 * 200 = Rp2.000.000, sedangkan TR_baru = 12.000 * 140 = Rp1.680.000 (turun!). Sesuai teori permintaan elastis, kenaikan harga memangkas TR.\nJawaban: C',
              },
            ],
          },
        ],
      },
      {
        title: 'Ekonomi Makro & Persamaan Dasar Siklus Akuntansi',
        orderIndex: 2,
        lessons: [
          {
            title: 'Pendapatan Nasional (PDB-PNB), Inflasi, Kebijakan Fiskal & Moneter',
            slug: 'pendapatan-nasional-fiskal-moneter',
            estimatedReadMinutes: 14,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Dalam ekonomi makro, Produk Domestik Bruto (PDB / GDP) mengukur nilai barang dan jasa akhir yang dihasilkan di DALAM batas wilayah suatu negara (baik oleh warga negara sendiri maupun perusahaan asing di dalam negeri), sedangkan Produk Nasional Bruto (PNB / GNP) mengukur produksi oleh faktor produksi milik WARGA NEGARA tersebut (di dalam negeri maupun di luar negeri). Oleh sebab itu, pada negara berkembang di mana investasi perusahaan asing di dalam negeri lebih besar daripada pendapatan warga negaranya di luar negeri, nilai PDB lebih besar daripada PNB (Pendapatan Neto Luar Negeri bernilai negatif). Pendapatan nasional sendiri dapat dihitung lewat tiga pendekatan: Pengeluaran (Y = C + I + G + (X - M)), Pendapatan (Y = r + w + i + p), dan Produksi (penjumlahan nilai tambah/value added untuk mencegah penghitungan ganda).\n\nKetika perekonomian menghadapi guncangan siklus bisnis seperti INFLASI TINGGI (kenaikan harga umum terus-menerus) atau RESESI/PENGANGGURAN, terdapat dua otoritas berbeda yang mengambil tindakan dengan instrumen yang TIDAK BOLEH TERTUKAR! Kebijakan MONETER dijalankan oleh BANK SENTRAL (Bank Indonesia) untuk mengatur jumlah uang beredar (JUB) melalui empat instrumen: suku bunga acuan (diskonto/BI-Rate), Operasi Pasar Terbuka (jual-beli SBN/SBI), Giro Wajib Minimum (cadangan kas wajib bank umum), dan imbauan kredit.\n\nSementara itu, Kebijakan FISKAL dijalankan oleh PEMERINTAH (Kementerian Keuangan bersama DPR lewat APBN) melalui dua instrumen saja: Tarif Pajak (T) dan Belanja/Pengeluaran Pemerintah (G). Untuk meredam INFLASI tinggi, diterapkan kebijakan KONTRAKTIF/KETAT: Bank Sentral menaikkan suku bunga, menaikkan GWM, dan MENJUAL surat berharga agar uang tersedot kembali ke bank sentral; sedangkan Pemerintah menaikkan pajak dan mengurangi belanja negara.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Urutan Konsep Pendapatan Nasional:\n   - PDB (GDP) + Pendapatan Neto Luar Negeri (WNI di LN - WNA di DN) = PNB (GNP)\n   - PNB - Penyusutan (Depresiasi)                                   = PNN (NNP)\n   - PNN - Pajak Tidak Langsung + Subsidi                            = PN  (NNI)\n   - Pendekatan Pengeluaran : Y = C + I + G + (X - M)\n\n2. Matriks Instrumen Kebijakan Makroekonomi (Wajib Hafal Arahnya!):\n   Tujuan Situasi            | MONETER (Bank Sentral / BI)          | FISKAL (Pemerintah / APBN)\n   --------------------------+--------------------------------------+-------------------------------\n   Atasi INFLASI (Kontraktif)| Naikkan BI-Rate, Naikkan GWM,        | Naikkan Pajak (T naik),\n   [Kurangi uang beredar]    | JUAL Surat Berharga (OPT Jual)       | Kurangi Belanja Negara (G turun)\n   --------------------------+--------------------------------------+-------------------------------\n   Atasi RESESI (Ekspansif)  | Turunkan BI-Rate, Turunkan GWM,      | Turunkan Pajak (T turun),\n   [Tambah uang beredar]     | BELI Surat Berharga (OPT Beli)       | Tambah Belanja Negara (G naik)',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Jangan terbalik pada Operasi Pasar Terbuka (OPT)! Bayangkan diri Anda adalah Bank Sentral: jika ingin MENGURANGI uang tunai di tangan masyarakat saat inflasi, Bank Sentral harus MENJUAL kertas surat berharga ke pasar sehingga uang masyarakat masuk terserap ke brankas Bank Sentral!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nApabila perekonomian nasional mengalami lonjakan inflasi tarikan permintaan (demand-pull inflation) akibat jumlah uang beredar yang terlalu berlebih di masyarakat, kombinasi kebijakan moneter dan kebijakan fiskal yang paling tepat untuk menstabilkan harga adalah...\nA. Bank Sentral membeli Surat Berharga Negara di pasar terbuka dan Pemerintah menurunkan pajak pertambahan nilai.\nB. Bank Sentral menaikkan Giro Wajib Minimum perbankan dan Pemerintah menahan/mengurangi belanja non-prioritas APBN.\nC. Bank Sentral menurunkan suku bunga acuan dan Pemerintah menaikkan belanja infrastruktur secara agresif.\nD. Bank Sentral menaikkan tarif pajak penghasilan badan dan Pemerintah menjual obligasi ritel.\nE. Bank Sentral menurunkan cadangan kas minimum bank umum dan Pemerintah menambah subsidi konsumsi.\n\nPembahasan:\n1. Untuk mengatasi inflasi akibat kelebihan uang beredar, dibutuhkan kebijakan moneter KONTRAKTIF dan kebijakan fiskal KONTRAKTIF.\n2. Cek kesesuaian wewenang lembaga terlebih dahulu: Opsi D langsung gugur karena pajak adalah wewenang Pemerintah (fiskal), bukan Bank Sentral!\n3. Evaluasi arah instrumen: A, C, dan E semuanya adalah kebijakan ekspansif yang justru menambah jumlah uang beredar dan memperparah inflasi.\n4. Pada Opsi B, Bank Sentral menaikkan Giro Wajib Minimum (mengunci likuiditas bank sehingga penyaluran uang turun = moneter kontraktif) dan Pemerintah mengurangi belanja APBN (fiskal kontraktif). Wewenang dan arahnya sama-sama tepat.\nJawaban: B',
              },
            ],
          },
          {
            title: 'Persamaan Dasar Akuntansi, Mekanisme Debit-Kredit & Jurnal Penyesuaian',
            slug: 'persamaan-akuntansi-jurnal-penyesuaian',
            estimatedReadMinutes: 15,
            orderIndex: 2,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Seluruh pencatatan siklus akuntansi berdiri di atas keseimbangan Persamaan Dasar Akuntansi: Harta (Aset) = Utang (Liabilitas) + Modal (Ekuitas). Ketika diperluas dengan akun operasional selama satu periode berjalan, persamaannya menjadi: Harta + Beban + Prive = Utang + Modal + Pendapatan. Pemisahan tiga akun di ruas kiri dan tiga akun di ruas kanan ini adalah kunci paling ampuh menghafal saldo normal Debit-Kredit tanpa pernah keliru!\n\nTiga kelompok akun di ruas kiri (Harta, Beban, Prive/dividen) memiliki saldo normal DEBIT: artinya ketika bertambah dicatat di Debit dan ketika berkurang dicatat di Kredit. Sebaliknya, tiga kelompok akun di ruas kanan (Utang, Modal, Pendapatan) memiliki saldo normal KREDIT: ketika bertambah dicatat di Kredit dan ketika berkurang dicatat di Debit (jembatan hafalan klasik: Harta-Utang-Modal-Pendapatan-Beban -> hanya Harta, Beban, Prive yang bertambah di Debit).\n\nTopik paling bernilai tinggi di soal Akuntansi seleksi PTN adalah Jurnal Penyesuaian (Adjusting Entries) pada akhir periode (31 Desember), khususnya untuk Perlengkapan dan Beban Dibayar di Muka (seperti Sewa atau Asuransi Dibayar di Muka). Untuk Perlengkapan yang dicatat sebagai harta, nilai rupiah yang ditulis di jurnal penyesuaian (Debit Beban Perlengkapan, Kredit Perlengkapan) adalah nilai yang SUDAH TERPAKAI (Saldo Awal dikurangi Sisa Fisik Akhir). Demikian pula, jika pembayaran sewa 1 tahun pada awal transaksi dicatat sebagai Harta ("Sewa Dibayar di Muka"), maka pada 31 Desember nilai yang disesuaikan adalah porsi bulan yang SUDAH TERLEWATI/TERPAKAI; namun jika pada awal transaksi dicatat sebagai Beban ("Beban Sewa"), nilai yang disesuaikan adalah porsi bulan yang BELUM TERPAKAI!',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Ringkasan Rumus & Pola',
                textContent:
                  '1. Aturan Saldo Normal Debit - Kredit:\n   - Harta (Aset), Beban, Prive  : Bertambah -> DEBIT  |  Berkurang -> KREDIT\n   - Utang, Modal, Pendapatan    : Bertambah -> KREDIT |  Berkurang -> DEBIT\n\n2. Rumus Emas Jurnal Penyesuaian 31 Desember:\n   a) Pemakaian Perlengkapan (Nominal = Saldo Neraca Saldo - Sisa Akhir):\n      (D) Beban Perlengkapan     xxx\n          (K) Perlengkapan           xxx\n\n   b) Beban Dibayar di Muka (Contoh: Sewa 1 Tahun dibayar 1 Sept):\n      - Jika Awal Dicatat HARTA ("Sewa Dibayar di Muka") ==> Hitung yang SUDAH TERPAKAI (Sept-Des = 4 bln):\n        (D) Beban Sewa               xxx\n            (K) Sewa Dibayar di Muka     xxx\n      - Jika Awal Dicatat BEBAN ("Beban Sewa")           ==> Hitung yang BELUM TERPAKAI (Jan-Agu = 8 bln):\n        (D) Sewa Dibayar di Muka     xxx\n            (K) Beban Sewa               xxx',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'TIP',
                textContent:
                  'Trik kilat 5 detik agar tidak pernah tertukar pendekatan Neraca (Harta) vs pendekatan Laba-Rugi (Beban) pada jurnal penyesuaian: lihat nama akun yang tertulis di Neraca Saldo soal! Akun itulah yang harus DIKURANGI (ditaruh di posisi lawan), dan jika awalnya Harta maka angkanya yang SUDAH habis terpakai.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nDalam Neraca Saldo per 31 Desember 2026 milik Biro Desain Kreativa tercatat akun Sewa Dibayar di Muka sebesar Rp24.000.000. Data penyesuaian akhir tahun menyebutkan bahwa sewa studio tersebut dibayar pada tanggal 1 September 2026 untuk masa kontrak 1 tahun (12 bulan). Jurnal penyesuaian yang tepat pada tanggal 31 Desember 2026 adalah...\nA. (D) Beban Sewa Rp8.000.000 ; (K) Sewa Dibayar di Muka Rp8.000.000\nB. (D) Beban Sewa Rp16.000.000 ; (K) Sewa Dibayar di Muka Rp16.000.000\nC. (D) Sewa Dibayar di Muka Rp8.000.000 ; (K) Beban Sewa Rp8.000.000\nD. (D) Sewa Dibayar di Muka Rp16.000.000 ; (K) Beban Sewa Rp16.000.000\nE. (D) Beban Sewa Rp6.000.000 ; (K) Kas Rp6.000.000\n\nPembahasan:\n1. Perhatikan nama akun di Neraca Saldo: "Sewa Dibayar di Muka" -> berarti perusahaan menggunakan pendekatan HARTA (Neraca).\n2. Pada pendekatan Harta, kita harus mengurangi akun Sewa Dibayar di Muka (karena Harta berkurang di KREDIT) dan mengakui Beban Sewa (bertambah di DEBIT) sebesar porsi waktu yang SUDAH TERPAKAI.\n3. Hitung durasi terpakai dari 1 September 2026 sampai dengan 31 Desember 2026: September, Oktober, November, Desember = tepat 4 bulan (jangan hitung dari Oktober!).\n4. Nominal terpakai: (4 / 12) * Rp24.000.000 = Rp8.000.000.\n5. Jurnal penyesuaian: (D) Beban Sewa Rp8.000.000 dan (K) Sewa Dibayar di Muka Rp8.000.000.\nJawaban: A',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // COURSE 14: OSN INFORMATIKA (ALGORITMA KOMPETITIF)
  // =========================================================================
  {
    title: 'OSN Informatika: Kompleksitas Big-O, Binary Search, Graph & Dynamic Programming',
    slug: 'osn-informatika-algoritma-kompetitif',
    description:
      'Persiapan terarah Olimpiade Sains Nasional bidang Informatika mulai dari tingkat Kabupaten/Kota hingga Provinsi: estimasi kompleksitas Big-O, Prefix Sum, Binary Search on Answer, BFS/Dijkstra, dan Dynamic Programming dalam C++17.',
    category: 'OSN',
    level: 'ADVANCED',
    isFree: false,
    thumbnailUrl: THUMB.osn,
    modules: [
      {
        title: 'Analisis Kompleksitas, Prefix Sum & Binary Search',
        orderIndex: 1,
        lessons: [
          {
            title: 'Analisis Kompleksitas Waktu Big-O, Batas Operasi & Teknik Prefix Sum',
            slug: 'analisis-big-o-optimasi',
            estimatedReadMinutes: 16,
            orderIndex: 1,
            isPreviewFree: true,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Dalam pemrograman kompetitif OSN Informatika, Anda tidak perlu menebak apakah algoritma akan mengalami Time Limit Exceeded (TLE): cukup baca batasan nilai N pada deskripsi soal! Server juri modern (seperti TLX TOKI) mampu mengeksekusi sekitar 10^8 operasi dasar C++ per 1 detik. Artinya, apabila batas soal adalah N <= 2.000, algoritma kuadratik O(N^2) masih lolos (4 * 10^6 operasi). Namun apabila N <= 200.000, algoritma O(N^2) melakukan 4 * 10^10 operasi (~400 detik -> TLE!), sehingga Anda WAJIB merancang algoritma berorde O(N log N) atau O(N).\n\nJangan terburu-buru menyimpulkan bahwa setiap dua perulangan bersarang (nested for-loop) selalu berkompleksitas O(N^2)! Perhatikan ukuran lompatan variabel dalamnya: perulangan berbentuk `for (int i = 1; i <= N; i++) for (int j = i; j <= N; j += i)` (pola saringan faktor/kelipatan seperti Sieve of Eratosthenes) hanya mengeksekusi N/1 + N/2 + N/3 + ... + N/N = N * H_N operasi. Berdasarkan sifat deret harmonik, jumlah tersebut bernilai O(N log N), bukan O(N^2)!\n\nTeknik optimasi O(N^2) menjadi O(N) paling fundamental adalah Prefix Sum (jumlahan awalan). Dengan menyimpan `pref[i] = pref[i - 1] + a[i]` dalam waktu pra-komputasi O(N) menggunakan indeks berbasis-1 dan tipe data `long long` 64-bit, sembarang query jumlah elemen dari indeks L hingga R dapat dijawab seketika dalam waktu O(1) lewat satu pengurangan `pref[R] - pref[L - 1]`.',
              },
              {
                blockType: LessonBlockType.VIDEO,
                orderIndex: 2,
                mediaUrl: VID.algorithms,
                caption: 'Ilustrasi efisiensi algoritma dan dampak pertumbuhan kompleksitas seiring membesarnya ukuran masukan N',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Implementasi C++17: Prefix Sum & Panduan Batas N',
                textContent:
                  '// Panduan Batas N terhadap Kompleksitas Maksimum (Time Limit 1 Detik ~ 10^8 ops):\n// N <= 10        -> O(N!)         |  N <= 20        -> O(2^N)\n// N <= 500       -> O(N^3)        |  N <= 5.000     -> O(N^2)\n// N <= 200.000   -> O(N log N)    |  N <= 5.000.000 -> O(N)\n\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n\n    int n, q;\n    cin >> n >> q;\n    vector<long long> pref(n + 1, 0);\n    for (int i = 1; i <= n; i++) {\n        long long x;\n        cin >> x;\n        pref[i] = pref[i - 1] + x; // Pra-komputasi O(N)\n    }\n    while (q--) {\n        int l, r;\n        cin >> l >> r;\n        cout << pref[r] - pref[l - 1] << \'\\n\'; // Setiap query O(1)\n    }\n    return 0;\n}',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'PERINGATAN',
                textContent:
                  'Selalu gunakan tipe data `long long` (64-bit, mampu menampung hingga ~9 * 10^18) saat menyimpan Prefix Sum! Jika N = 200.000 dan setiap elemen bernilai 10^9, jumlah totalnya mencapai 2 * 10^14 yang pasti mengalami integer overflow apabila disimpan dalam `int` 32-bit (batas ~2,1 * 10^9).',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nPerhatikan potongan fungsi C++ berikut ( tipe soal analisis algoritmika OSN-K ):\n```cpp\nlong long hitung(int n) {\n    long long cnt = 0;\n    for (int i = 1; i <= n; i *= 2) {\n        for (int j = 1; j <= i; j++) {\n            cnt++;\n        }\n    }\n    return cnt;\n}\n```\nKompleksitas waktu asimtotik dari pemanggilan `hitung(n)` terhadap masukan `n` positif adalah...\nA. O(log n)\nB. O(n)\nC. O(n log n)\nD. O(n^2)\nE. O(2^n)\n\nPembahasan:\n1. Jangan terjebak menjawab O(n log n) hanya karena melihat `i *= 2` di luar dan loop `j` di dalam! Perhatikan batas loop dalam adalah `j <= i` (BUKAN `j <= n`).\n2. Lacak jumlah penambahan `cnt++` pada setiap iterasi nilai `i`: saat i = 1 dieksekusi 1 kali; saat i = 2 dieksekusi 2 kali; saat i = 4 dieksekusi 4 kali; ... hingga pangkat dua terbesar 2^k <= n.\n3. Jumlah seluruh operasi membentuk deret geometri: 1 + 2 + 4 + 8 + ... + 2^k = 2^(k + 1) - 1.\n4. Karena 2^k <= n, maka 2^(k + 1) - 1 < 2n. Pertumbuhan total operasinya linear sebanding dengan 2n, sehingga kompleksitas waktu eksaknya adalah O(n)!\nJawaban: B',
              },
            ],
          },
          {
            title: 'Binary Search Monotonik & Teknik Binary Search on the Answer',
            slug: 'binary-search-on-answer',
            estimatedReadMinutes: 16,
            orderIndex: 2,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Binary Search tidak hanya berfungsi mencari keberadaan sebuah angka di dalam array terurut! Paradigma yang jauh lebih sakti dan muncul hampir setiap tahun di OSN-K maupun OSN-P adalah Binary Search on the Answer (pencarian biner pada ruang kandidat jawaban). Teknik ini dapat digunakan setiap kali soal menanyakan nilai ekstrem ("Berapakah kapasitas MINIMUM agar..." atau "Berapakah batas MAKSIMUM agar...") DAN fungsi uji kelayakan `bisa(X)` bersifat MONOTONIK!\n\nFungsi predikat `bisa(X)` dikatakan monotonik apabila ruang nilai X terbelah rapi menjadi dua zona tanpa selang-seling: misalnya berbentuk `[Salah, Salah, Salah, Benar, Benar, Benar]` (ketika kita mencari nilai X terkecil yang valid) atau `[Benar, Benar, Benar, Salah, Salah, Salah]` (ketika kita mencari nilai X terbesar yang valid). Begitu Anda mampu menulis fungsi pemeriksa greedy `bisa(X)` dalam waktu O(N), melakukan Binary Search pada rentang jawaban `[lo, hi]` hingga `10^12` sekalipun hanya membutuhkan `log2(10^12) ~ 40` pemanggilan fungsi, menghasilkan kompleksitas total super cepat O(N log(Jawaban_Maks)).\n\nDua detail implementasi C++ yang wajib dijaga agar bebas bug infinite loop dan overflow: selalu hitung titik tengah menggunakan `long long mid = lo + (hi - lo) / 2;` (menghindari overflow `lo + hi`), dan simpan kandidat jawaban valid terakhir ke variabel terpisah `ans = mid;` setiap kali `bisa(mid)` bernilai `true` lalu geser batas `lo = mid + 1` atau `hi = mid - 1` secara tegas.',
              },
              {
                blockType: LessonBlockType.IMAGE,
                orderIndex: 2,
                mediaUrl: DIAGRAM.osnBinarySearch,
                caption: 'Pemisahan zona monotonik Benar-Salah pada ruang pencarian Binary Search on the Answer',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 3,
                caption: 'Implementasi C++17: Template Bebas Infinite-Loop Binary Search on Answer',
                textContent:
                  '#include <bits/stdc++.h>\nusing namespace std;\n\n// Contoh: Mencari ketinggian potong H MAKSIMUM agar total kayu terpotong >= M\nbool bisa(long long H, const vector<long long>& pohon, long long M) {\n    long long terkumpul = 0;\n    for (long long tinggi : pohon) {\n        if (tinggi > H) {\n            terkumpul += (tinggi - H);\n            if (terkumpul >= M) return true; // Cegah overflow & percepat\n        }\n    }\n    return terkumpul >= M;\n}\n\nlong long cariTinggiMaksimum(const vector<long long>& pohon, long long M) {\n    long long lo = 0;\n    long long hi = *max_element(pohon.begin(), pohon.end());\n    long long ans = 0;\n\n    while (lo <= hi) {\n        long long mid = lo + (hi - lo) / 2;\n        if (bisa(mid, pohon, M)) {\n            ans = mid;      // mid valid, simpan lalu coba cari yang LEBIH TINGGI\n            lo = mid + 1;\n        } else {\n            hi = mid - 1;   // mid terlalu tinggi (kayu kurang), turunkan batas atas\n        }\n    }\n    return ans;\n}',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 4,
                caption: 'TIP',
                textContent:
                  'Kalimat sinyal terkuat soal Binary Search on the Answer di OSN adalah frasa minimax: "Minimalkan nilai maksimum dari..." (misalnya bagi array menjadi K sub-segmen sehingga jumlah segmen terbesarnya sekecil mungkin) atau "Maksimalkan jarak minimum antar objek"!',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 5,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nTerdapat 4 batang pohon dengan tinggi berturut-turut `[20, 15, 10, 17]` meter. Sebuah gergaji otomatis disetel pada ketinggian bulat `H` meter dari tanah sehingga setiap pohon yang lebih tinggi dari `H` akan terpotong bagian atasnya sepanjang `(tinggi - H)` meter, sedangkan pohon yang tingginya `<= H` tidak terpotong. Berapakah nilai bulat `H` MAKSIMUM agar total panjang potongan kayu yang diperoleh paling sedikit `M = 7` meter?\nA. 13 meter\nB. 14 meter\nC. 15 meter\nD. 16 meter\nE. 17 meter\n\nPembahasan:\n1. Periksa sifat monotonik fungsi `kayu(H)`: semakin tinggi gergaji `H` dinaikkan, total kayu yang terpotong semakin berkurang atau tetap (`[Benar, Benar, ..., Salah, Salah]`).\n2. Uji kandidat ketinggian `H = 15`:\n   Potongan = max(0, 20 - 15) + max(0, 15 - 15) + max(0, 10 - 15) + max(0, 17 - 15) = 5 + 0 + 0 + 2 = 7 meter. Karena 7 >= 7, maka `H = 15` VALID (`ans = 15`, coba naikkan `lo = 16`).\n3. Uji ketinggian `H = 16`:\n   Potongan = (20 - 16) + 0 + 0 + (17 - 16) = 4 + 1 = 5 meter. Karena 5 < 7, maka `H = 16` GAGAL (begitu pula semua `H > 16`).\n4. Batas ketinggian bulat maksimum yang memenuhi syarat adalah 15 meter.\nJawaban: C',
              },
            ],
          },
        ],
      },
      {
        title: 'Penjelajahan Graf & Pemrograman Dinamis (DP)',
        orderIndex: 2,
        lessons: [
          {
            title: 'Representasi Adjacency List, BFS Lintasan Terpendek & Algoritma Dijkstra',
            slug: 'graf-bfs-dijkstra-osn',
            estimatedReadMinutes: 16,
            orderIndex: 1,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Graf G = (V, E) memodelkan jaringan kota-jalan, ketergantungan tugas, maupun transisi status permainan. Untuk graf jarang (sparse graph, misalnya V, E <= 200.000) yang standar di OSN, selalu gunakan representasi Adjacency List (`vector<vector<pair<int, int>>> adj(V + 1)`) yang hanya memakai memori O(V + E), BUKAN Adjacency Matrix `adj[V][V]` berukuran O(V^2) yang akan menyebabkan Memory Limit Exceeded (MLE).\n\nPemilihan algoritma lintasan terpendek dari satu titik sumber (Single-Source Shortest Path) bergantung penuh pada sifat bobot sisinya! Apabila seluruh sisi TIDAK BERBOBOT (atau seluruh bobotnya bernilai seragam 1, seperti langkah gerak kuda/labirin grid), gunakan Breadth-First Search (BFS) memakai antrean `std::queue` biasa yang berjalan dalam waktu linear O(V + E). Apabila bobot sisi hanya bernilai 0 atau 1, gunakan 0-1 BFS memakai `std::deque` (sisi berbobot 0 didorong ke `push_front`, sisi berbobot 1 ke `push_back`).\n\nApabila sisi memiliki bobot bilangan positif/non-negatif bervariasi (`w >= 0`), BFS biasa tidak lagi menjamin jarak minimum karena jumlah lompatan sedikit bisa saja memiliki bobot besar. Gunakan Algoritma Dijkstra memakai min-heap `priority_queue<pair<long long, int>, vector<...>, greater<...>>` yang memproses simpul berjarak sementara terkecil terlebih dahulu dalam waktu O((V + E) log V). Ingat batasan mutlaknya: Algoritma Dijkstra GAGAL apabila graf memiliki sisi berbobot NEGATIF (untuk bobot negatif gunakan Bellman-Ford O(V * E)).',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Implementasi C++17: Algoritma Dijkstra dengan Min-Heap',
                textContent:
                  '#include <bits/stdc++.h>\nusing namespace std;\n\nconst long long INF = 1e18;\n\nvector<long long> dijkstra(int n, int start, const vector<vector<pair<int, long long>>>& adj) {\n    vector<long long> dist(n + 1, INF);\n    using P = pair<long long, int>; // {jarak_saat_ini, simpul}\n    priority_queue<P, vector<P>, greater<P>> pq;\n\n    dist[start] = 0;\n    pq.push({0, start});\n\n    while (!pq.empty()) {\n        auto [d, u] = pq.top();\n        pq.pop();\n        if (d > dist[u]) continue; // WAJIB: Abaikan entri usang di priority_queue!\n\n        for (auto [v, w] : adj[u]) {\n            if (dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n                pq.push({dist[v], v});\n            }\n        }\n    }\n    return dist;\n}',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Baris penjaga `if (d > dist[u]) continue;` di dalam loop Dijkstra C++ BUKAN sekadar pemanis! Tanpa baris tersebut, simpul yang diperbarui berkali-kali di `priority_queue` dapat memicu relaksasi ulang secara eksponensial pada graf jahat penguji hingga menyebabkan TLE.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nDiberikan graf berarah berbobot dengan 5 kota (simpul 1 sampai 5) dan daftar jalan searah `(asal -> tujuan : waktu_tempuh)` sebagai berikut:\n`1 -> 2 (10)`, `1 -> 3 (3)`, `3 -> 2 (4)`, `3 -> 4 (8)`, `2 -> 4 (2)`, `2 -> 5 (7)`, `4 -> 5 (3)`.\nBerapakah waktu tempuh minimum dari Kota 1 menuju Kota 5?\nA. 11\nB. 12\nC. 14\nD. 15\nE. 17\n\nPembahasan:\n1. Inisialisasi jarak dari Kota 1: `dist = [_, 0, INF, INF, INF, INF]`.\n2. Proses simpul 1 (`d = 0`): perbarui `dist[2] = 10` dan `dist[3] = 3`.\n3. Simpul belum dikunjungi dengan jarak terkecil adalah Kota 3 (`d = 3`):\n   - Lewat `3 -> 2 (4)`: `3 + 4 = 7 < 10`, maka `dist[2]` membaik menjadi `7`!\n   - Lewat `3 -> 4 (8)`: `3 + 8 = 11`, maka `dist[4] = 11`.\n4. Simpul terkecil berikutnya adalah Kota 2 (`d = 7`):\n   - Lewat `2 -> 4 (2)`: `7 + 2 = 9 < 11`, maka `dist[4]` membaik menjadi `9`!\n   - Lewat `2 -> 5 (7)`: `7 + 7 = 14`, maka `dist[5] = 14`.\n5. Simpul terkecil berikutnya adalah Kota 4 (`d = 9`):\n   - Lewat `4 -> 5 (3)`: `9 + 3 = 12 < 14`, maka `dist[5]` membaik menjadi `12` (rute optimal: `1 -> 3 -> 2 -> 4 -> 5`).\nJawaban: B',
              },
            ],
          },
          {
            title: 'Dynamic Programming: State, Transisi, Knapsack 0/1 & Grid Path',
            slug: 'dynamic-programming-knapsack-osn',
            estimatedReadMinutes: 17,
            orderIndex: 2,
            isPreviewFree: false,
            blocks: [
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 1,
                caption: 'Konsep Inti & Penjelasan',
                textContent:
                  'Dynamic Programming (DP) memecahkan persoalan optimasi atau pencacahan kombinatorik yang memiliki dua ciri khas: Overlapping Subproblems (submasalah yang sama ditanyakan berulang kali, tidak seperti rekursi naif eksponensial) dan Optimal Substructure (solusi optimal masalah besar dibangun langsung dari solusi optimal submasalah yang lebih kecil). Merancang solusi DP selalu mengikuti empat tahapan terstruktur: (1) definisikan arti STATE `dp[...]` secara presisi dalam kalimat, (2) tentukan BASE CASE (kondisi dasar terkecil), (3) rumuskan persamaan TRANSISI antar-state, dan (4) pastikan urutan iterasi mengevaluasi submasalah yang dibutuhkan terlebih dahulu.\n\nSalah satu model DP paling terkenal di OSN adalah 0/1 Knapsack: diberikan N barang dengan berat `w[i]` dan nilai `v[i]`, setiap barang maksimal dipilih 1 kali agar total berat tidak melebihi kapasitas tas `W` dengan total nilai sebesar mungkin. Pada optimasi memori array 1 dimensi `dp[kapasitas]`, arah perulangan kapasitas menentukan segalanya! Untuk 0/1 Knapsack (tiap barang maksimal 1 kali), loop kapasitas WAJIB berjalan MUNDUR dari `W` turun ke `w[i]` agar kita membaca nilai `dp[c - w[i]]` dari iterasi barang sebelumnya. Sebaliknya, jika loop kapasitas dijalankan MAJU dari `w[i]` naik ke `W`, barang yang sama dapat diambil berulang kali sehingga algoritmanya berubah menjadi Unbounded Knapsack ( seperti masalah penukaran koin tak terbatas )!\n\nModel klasik kedua adalah Grid Path DP: menghitung banyaknya cara atau biaya minimum berjalan dari sudut kiri-atas `(1, 1)` ke kanan-bawah `(R, C)` hanya dengan langkah ke Kanan atau ke Bawah melewati petak-petak yang tidak terhalang batu. Transisinya sangat bersih: setiap petak `(r, c)` yang aman hanya bisa dimasuki dari petak atasnya `(r - 1, c)` atau petak kirinya `(r, c - 1)`, sehingga `dp[r][c] = dp[r - 1][c] + dp[r][c - 1]`, sedangkan petak berbatu disetel `dp[r][c] = 0`.',
              },
              {
                blockType: LessonBlockType.CODE,
                orderIndex: 2,
                caption: 'Implementasi C++17: 0/1 Knapsack 1D & Grid Path DP',
                textContent:
                  '#include <bits/stdc++.h>\nusing namespace std;\n\n// 1. 0/1 Knapsack Hemat Memori O(N * W) Waktu, O(W) Memori\nlong long knapsack01(int N, int W, const vector<int>& weight, const vector<long long>& val) {\n    vector<long long> dp(W + 1, 0);\n    for (int i = 0; i < N; i++) {\n        // WAJIB MUNDUR agar barang ke-i tidak terpakai dua kali!\n        for (int c = W; c >= weight[i]; c--) {\n            dp[c] = max(dp[c], dp[c - weight[i]] + val[i]);\n        }\n    }\n    return dp[W];\n}\n\n// 2. Banyak Lintasan Grid R x C dengan Rintangan (\'#\' = batu, \'.\' = aman)\nlong long hitungLintasanGrid(const vector<string>& grid) {\n    int R = grid.size(), C = grid[0].size();\n    const long long MOD = 1e9 + 7;\n    vector<vector<long long>> dp(R, vector<long long>(C, 0));\n    if (grid[0][0] == \'.\') dp[0][0] = 1;\n    for (int r = 0; r < R; r++) {\n        for (int c = 0; c < C; c++) {\n            if (grid[r][c] == \'#\') { dp[r][c] = 0; continue; }\n            if (r > 0) dp[r][c] = (dp[r][c] + dp[r - 1][c]) % MOD;\n            if (c > 0) dp[r][c] = (dp[r][c] + dp[r][c - 1]) % MOD;\n        }\n    }\n    return dp[R - 1][C - 1];\n}',
              },
              {
                blockType: LessonBlockType.CALLOUT,
                orderIndex: 3,
                caption: 'PERINGATAN',
                textContent:
                  'Pada soal DP pencacahan banyaknya cara dengan modulo `10^9 + 7`, jangan hanya melakukan `% MOD` satu kali di baris `cout` paling akhir! Penjumlahan `dp` sudah melampaui batas `long long` hanya dalam 70 langkah, jadi lakukan `% MOD` di SETIAP operasi penjumlahan transisi.',
              },
              {
                blockType: LessonBlockType.TEXT,
                orderIndex: 4,
                caption: 'Contoh Soal & Pembahasan Terbimbing',
                textContent:
                  'Soal:\nSebuah robot berada di petak kiri-atas `(1, 1)` pada papan berukuran `4 x 4` (baris 1..4 dari atas ke bawah, kolom 1..4 dari kiri ke kanan) dan ingin mencapai petak kanan-bawah `(4, 4)`. Pada setiap langkah, robot hanya boleh berpindah 1 petak ke KANAN atau 1 petak ke BAWAH. Apabila petak `(2, 3)` tertutup batu penghalang sehingga tidak boleh diinjak, berapa banyak rute berbeda yang dapat ditempuh robot?\nA. 8 rute\nB. 9 rute\nC. 10 rute\nD. 11 rute\nE. 12 rute\n\nPembahasan:\n1. Isi tabel DP `dp[r][c] = dp[r-1][c] + dp[r][c-1]` baris demi baris dengan `dp[2][3] = 0`:\n   - Baris 1 : `[1, 1, 1, 1]`\n   - Baris 2 : `(2,1) = 1`, `(2,2) = 1 + 1 = 2`, `(2,3) = 0 (batu!)`, `(2,4) = 1 + 0 = 1` -> `[1, 2, 0, 1]`\n   - Baris 3 : `(3,1) = 1`, `(3,2) = 1 + 2 = 3`, `(3,3) = 0 + 3 = 3`, `(3,4) = 1 + 3 = 4` -> `[1, 3, 3, 4]`\n   - Baris 4 : `(4,1) = 1`, `(4,2) = 1 + 3 = 4`, `(4,3) = 3 + 4 = 7`, `(4,4) = 4 + 7 = 11` -> `[1, 4, 7, 11]`\n2. Uji silang dengan kombinatorika komplemen: total rute bebas tanpa batu (3 Kanan, 3 Bawah) = C(6, 3) = 20. Rute yang menginjak batu `(2, 3)` = [rute `(1,1)->(2,3)` = C(3, 1) = 3] dikali [rute `(2,3)->(4,4)` = C(3, 1) = 3] = 9. Maka rute aman = 20 - 9 = 11 rute.\nJawaban: D',
              },
            ],
          },
        ],
      },
    ],
  },
];
