import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';
import {
  CoinTransactionType,
  DiscussionCategory,
  MembershipPlanType,
  NotificationType,
  PaymentStatus,
  QuestionType,
  Role,
  TryoutAttemptStatus,
} from '../src/generated/prisma/enums.js';
import { COURSES_SEED } from './seed-data/courses.js';
import { LEARNING_PROGRAMS_SEED, TRYOUT_PACKAGES_SEED } from './seed-data/tryouts.js';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('[Seed] Memulai sinkronisasi penuh database BelajarKita...');

  const passwordHash = await bcrypt.hash('password123', 10);

  // =========================================================================
  // 0. CLEAN CURRICULUM SYNC (HAPUS DATA LAMA / OFF-TOPIC SEBELUM SEED BARU)
  // =========================================================================
  await prisma.discussionVote.deleteMany({});
  await prisma.discussionReply.updateMany({ data: { parentReplyId: null } });
  await prisma.discussionThread.updateMany({ data: { bestReplyId: null } });
  await prisma.discussionReply.deleteMany({});
  await prisma.discussionThread.deleteMany({});

  await prisma.globalChatMessage.updateMany({ data: { replyToId: null } });
  await prisma.globalChatMessage.deleteMany({});

  await prisma.userNotification.deleteMany({});

  await prisma.userTryoutAnswer.deleteMany({});
  await prisma.userTryoutAttempt.deleteMany({});
  await prisma.tryoutOption.deleteMany({});
  await prisma.tryoutQuestion.deleteMany({});
  await prisma.tryoutSubtest.deleteMany({});
  await prisma.tryoutPackage.deleteMany({});
  await prisma.learningProgram.deleteMany({});

  await prisma.userLessonProgress.deleteMany({});
  await prisma.lessonContentBlock.deleteMany({});
  await prisma.lessonMaterial.deleteMany({});
  await prisma.courseModule.deleteMany({});
  await prisma.course.deleteMany({
    where: { slug: { notIn: COURSES_SEED.map((c) => c.slug) } },
  });

  await prisma.topUpPayment.deleteMany({});
  await prisma.coinTransaction.deleteMany({});

  console.log('[Seed] Pembersihan data lama selesai.');

  // =========================================================================
  // 1. USERS, PROFILES & WALLETS (12 AKUN SISWA SMA & MENTOR)
  // =========================================================================
  const usersSpec = [
    {
      username: 'admin',
      email: 'admin@belajarkita.id',
      role: Role.ADMIN,
      profile: {
        fullName: 'Tim Akademik BelajarKita',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=admin&backgroundColor=b6e3f4',
        noHandphone: '081100000001',
        bio: 'Kurator materi SMA, penyusun bank soal simulasi UTBK-SNBT dan OSN, serta moderator diskusi akademik BelajarKita.',
        gradeLevel: 'Mentor',
        schoolName: 'BelajarKita Academy',
        reputationPoints: 1850,
      },
      balance: 9999,
      lockedBalance: 0,
    },
    {
      username: 'budi_santoso',
      email: 'budi@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Budi Santoso',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=budi_santoso&backgroundColor=b6e3f4',
        noHandphone: '081234567890',
        bio: 'Target STEI-K ITB jalur UTBK-SNBT dan SM ITB. Fokus latihan Penalaran Umum, Pengetahuan Kuantitatif, dan Kalkulus.',
        gradeLevel: '12 SMA',
        schoolName: 'SMAN 8 Jakarta',
        reputationPoints: 420,
      },
      balance: 475,
      lockedBalance: 25,
    },
    {
      username: 'siti_rahma',
      email: 'siti@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Siti Rahmawati',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=siti_rahma&backgroundColor=d1fae5',
        noHandphone: '081298765432',
        bio: 'Persiapan Pendidikan Dokter FK UI lewat UTBK-SNBT dan SIMAK UI. Senang berbagi rangkuman konsep Biologi dan Kimia di forum.',
        gradeLevel: '12 SMA',
        schoolName: 'SMAN 3 Bandung',
        reputationPoints: 890,
      },
      balance: 780,
      lockedBalance: 0,
    },
    {
      username: 'dimas_pratama',
      email: 'dimas@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Dimas Pratama',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=dimas_pratama&backgroundColor=e9d5ff',
        noHandphone: '081355667788',
        bio: 'Gap year fokus mengejar Ilmu Komputer UGM melalui UTBK-SNBT dan UTUL UGM. Rutin membedah pembahasan tryout setiap akhir pekan.',
        gradeLevel: 'Gap Year PTN',
        schoolName: 'Alumni SMAN 1 Yogyakarta',
        reputationPoints: 515,
      },
      balance: 340,
      lockedBalance: 20,
    },
    {
      username: 'nadia_putri',
      email: 'nadia@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Nadia Putri Lestari',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=nadia_putri&backgroundColor=fde68a',
        noHandphone: '081511223344',
        bio: 'Target Psikologi Unair dan UGM di UTBK-SNBT 2026. Fokus mempertajam Literasi Bahasa Indonesia, PPU, dan PBM setiap pagi.',
        gradeLevel: '12 SMA',
        schoolName: 'SMAN 2 Surabaya',
        reputationPoints: 380,
      },
      balance: 560,
      lockedBalance: 0,
    },
    {
      username: 'fajar_nugroho',
      email: 'fajar@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Fajar Nugroho',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=fajar_nugroho&backgroundColor=b6e3f4',
        noHandphone: '081788990011',
        bio: 'Anggota tim olimpiade Fisika dan Informatika sekolah. Suka membedah soal mekanika klasik dan kombinatorika tingkat provinsi.',
        gradeLevel: '11 SMA',
        schoolName: 'SMAN 5 Surabaya',
        reputationPoints: 640,
      },
      balance: 410,
      lockedBalance: 15,
    },
    {
      username: 'aulia_zahra',
      email: 'aulia@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Aulia Zahra',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=aulia_zahra&backgroundColor=e9d5ff',
        noHandphone: '081922334455',
        bio: 'Persiapan Hubungan Internasional UI jalur SNBT dan SIMAK UI. Menyukai analisis wacana Literasi Bahasa Inggris dan penyusunan jadwal belajar.',
        gradeLevel: '12 SMA',
        schoolName: 'MAN Insan Cendekia Serpong',
        reputationPoints: 530,
      },
      balance: 295,
      lockedBalance: 15,
    },
    {
      username: 'reza_mahendra',
      email: 'reza@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Reza Mahendra',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=reza_mahendra&backgroundColor=fde68a',
        noHandphone: '082144556677',
        bio: 'Target Statistika dan Sains Data IPB lewat UTBK-SNBT. Gemar latihan soal peluang kontekstual dan analisis laju pertumbuhan data.',
        gradeLevel: '12 SMA',
        schoolName: 'SMAN 1 Medan',
        reputationPoints: 310,
      },
      balance: 240,
      lockedBalance: 0,
    },
    {
      username: 'putri_amelia',
      email: 'putri@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Putri Amelia Dewi',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=putri_amelia&backgroundColor=d1fae5',
        noHandphone: '085277889900',
        bio: 'Fokus masuk Ilmu Ekonomi FEB UI jalur SNBT dan SIMAK UI. Aktif berdiskusi materi keseimbangan pasar, kebijakan moneter, dan akuntansi.',
        gradeLevel: '12 SMA',
        schoolName: 'SMAN 1 Denpasar',
        reputationPoints: 275,
      },
      balance: 310,
      lockedBalance: 0,
    },
    {
      username: 'kevin_wijaya',
      email: 'kevin@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Kevin Wijaya',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=kevin_wijaya&backgroundColor=b6e3f4',
        noHandphone: '081833445566',
        bio: 'Peserta pembinaan OSN Informatika sejak kelas 10. Fokus berlatih algoritma graf, pencarian biner, dan pemrograman dinamis.',
        gradeLevel: '10 SMA',
        schoolName: 'SMA Kolese Kanisius Jakarta',
        reputationPoints: 720,
      },
      balance: 620,
      lockedBalance: 40,
    },
    {
      username: 'hana_kusuma',
      email: 'hana@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Hana Kusuma Ningrum',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=hana_kusuma&backgroundColor=d1fae5',
        noHandphone: '085611224433',
        bio: 'Target Farmasi UGM 2026. Sedang mendalami stoikiometri larutan penyangga, hidrolisis garam, dan biologi molekuler sel.',
        gradeLevel: '12 SMA',
        schoolName: 'SMAN 3 Semarang',
        reputationPoints: 355,
      },
      balance: 185,
      lockedBalance: 0,
    },
    {
      username: 'rafi_akbar',
      email: 'rafi@belajarkita.id',
      role: Role.USER,
      profile: {
        fullName: 'Rafi Akbar Pratama',
        avatarUrl:
          'https://api.dicebear.com/9.x/notionists/svg?seed=rafi_akbar&backgroundColor=fde68a',
        noHandphone: '082299887766',
        bio: 'Gap year mengejar Teknik Elektro ITS dan ITB. Fokus memperkuat Fisika rangkaian listrik arus searah dan Matematika Tingkat Lanjut.',
        gradeLevel: 'Gap Year PTN',
        schoolName: 'Alumni SMAN 1 Makassar',
        reputationPoints: 230,
      },
      balance: 150,
      lockedBalance: 0,
    },
  ];

  const users: Record<string, { id: number; walletId: number }> = {};
  for (const spec of usersSpec) {
    const user = await prisma.user.upsert({
      where: { username: spec.username },
      update: { email: spec.email, role: spec.role, status: true, deletedAt: null },
      create: {
        username: spec.username,
        email: spec.email,
        passwordHash,
        role: spec.role,
        status: true,
      },
    });

    await prisma.userProfile.upsert({
      where: { userId: user.id },
      update: spec.profile,
      create: { userId: user.id, ...spec.profile },
    });

    const wallet = await prisma.coinWallet.upsert({
      where: { userId: user.id },
      update: { balance: spec.balance, lockedBalance: spec.lockedBalance },
      create: { userId: user.id, balance: spec.balance, lockedBalance: spec.lockedBalance },
    });

    users[spec.username] = { id: user.id, walletId: wallet.id };
  }
  console.log(`[Seed] Users, Profiles & Wallets: ${Object.keys(users).length} akun siap.`);

  // =========================================================================
  // 2. COIN PACKAGES (6), MEMBERSHIP PLANS (5), TRANSACTIONS & PAYMENTS
  // =========================================================================
  const coinPackagesSpec = [
    { packageName: 'Mini Pack 25 Koin', coinAmount: 25, priceIdr: 9000, isActive: true },
    { packageName: 'Starter Pack 50 Koin', coinAmount: 50, priceIdr: 15000, isActive: true },
    { packageName: 'Reguler Pack 150 Koin', coinAmount: 150, priceIdr: 39000, isActive: true },
    { packageName: 'Pejuang Pack 500 Koin', coinAmount: 500, priceIdr: 115000, isActive: true },
    { packageName: 'Sultan Pack 1200 Koin', coinAmount: 1200, priceIdr: 249000, isActive: true },
    { packageName: 'Intensif Pack 2500 Koin', coinAmount: 2500, priceIdr: 479000, isActive: true },
  ];

  await prisma.coinPackage.deleteMany({
    where: { packageName: { notIn: coinPackagesSpec.map((p) => p.packageName) } },
  });

  const coinPackages: Record<string, number> = {};
  for (const cp of coinPackagesSpec) {
    const existing = await prisma.coinPackage.findFirst({
      where: { packageName: cp.packageName, deletedAt: null },
    });
    const rec = existing
      ? await prisma.coinPackage.update({ where: { id: existing.id }, data: cp })
      : await prisma.coinPackage.create({ data: cp });
    coinPackages[cp.packageName] = rec.id;
  }

  const membershipPlansSpec = [
    {
      planName: 'Sprint Mingguan UTBK',
      planType: MembershipPlanType.INDIVIDUAL,
      maxMembers: 1,
      durationDays: 7,
      priceIdr: 19000,
      bonusCoinPerMember: 20,
      isActive: true,
    },
    {
      planName: 'Mandiri Bulanan SNBT',
      planType: MembershipPlanType.INDIVIDUAL,
      maxMembers: 1,
      durationDays: 30,
      priceIdr: 49000,
      bonusCoinPerMember: 50,
      isActive: true,
    },
    {
      planName: 'Pejuang PTN Semester',
      planType: MembershipPlanType.INDIVIDUAL,
      maxMembers: 1,
      durationDays: 180,
      priceIdr: 229000,
      bonusCoinPerMember: 300,
      isActive: true,
    },
    {
      planName: 'Kelompok Belajar Bertiga (3 Siswa)',
      planType: MembershipPlanType.GROUP,
      maxMembers: 3,
      durationDays: 60,
      priceIdr: 249000,
      bonusCoinPerMember: 100,
      isActive: true,
    },
    {
      planName: 'Rombel Belajar Berlima (5 Siswa)',
      planType: MembershipPlanType.GROUP,
      maxMembers: 5,
      durationDays: 90,
      priceIdr: 399000,
      bonusCoinPerMember: 150,
      isActive: true,
    },
  ];

  await prisma.membershipPlan.deleteMany({
    where: { planName: { notIn: membershipPlansSpec.map((m) => m.planName) } },
  });

  for (const mp of membershipPlansSpec) {
    const existing = await prisma.membershipPlan.findFirst({
      where: { planName: mp.planName, deletedAt: null },
    });
    if (existing) {
      await prisma.membershipPlan.update({ where: { id: existing.id }, data: mp });
    } else {
      await prisma.membershipPlan.create({ data: mp });
    }
  }

  const now = new Date();
  const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000);
  const minutesAgo = (m: number) => new Date(now.getTime() - m * 60 * 1000);

  const txSpecs = [
    {
      user: 'admin',
      amount: 5000,
      type: CoinTransactionType.TOPUP,
      desc: 'Saldo operasional Tim Akademik BelajarKita',
    },
    {
      user: 'admin',
      amount: 1200,
      type: CoinTransactionType.REWARD,
      desc: 'Alokasi dana penghargaan Leaderboard Tryout Nasional SNBT',
    },
    {
      user: 'admin',
      amount: -100,
      type: CoinTransactionType.PURCHASE,
      desc: 'Verifikasi sistem pembukaan paket tryout berbayar',
    },
    {
      user: 'budi_santoso',
      amount: 500,
      type: CoinTransactionType.TOPUP,
      desc: 'Top-up Pejuang Pack 500 Koin via QRIS',
    },
    {
      user: 'budi_santoso',
      amount: -50,
      type: CoinTransactionType.TRYOUT_FEE,
      desc: 'Pendaftaran Tryout Intensif UTBK-SNBT #2: Literasi',
    },
    {
      user: 'budi_santoso',
      amount: -25,
      type: CoinTransactionType.DEDUCTION,
      desc: 'Escrow bounty diskusi: Kontraposisi vs Invers di Penalaran Umum',
    },
    {
      user: 'budi_santoso',
      amount: 50,
      type: CoinTransactionType.REWARD,
      desc: 'Bonus menyelesaikan modul Penalaran Umum dan Kalkulus minggu ini',
    },
    {
      user: 'siti_rahma',
      amount: 500,
      type: CoinTransactionType.TOPUP,
      desc: 'Top-up Pejuang Pack 500 Koin via GoPay',
    },
    {
      user: 'siti_rahma',
      amount: 130,
      type: CoinTransactionType.REWARD,
      desc: 'Bonus konsistensi belajar 14 hari berturut-turut',
    },
    {
      user: 'siti_rahma',
      amount: 50,
      type: CoinTransactionType.REWARD,
      desc: 'Akumulasi hadiah Best Answer di Forum Diskusi UTBK & Sains',
    },
    {
      user: 'siti_rahma',
      amount: 100,
      type: CoinTransactionType.REWARD,
      desc: 'Peringkat 1 Tryout Akbar UTBK-SNBT 2026 #1',
    },
    {
      user: 'dimas_pratama',
      amount: 150,
      type: CoinTransactionType.TOPUP,
      desc: 'Top-up Reguler Pack 150 Koin via OVO',
    },
    {
      user: 'dimas_pratama',
      amount: -30,
      type: CoinTransactionType.DEDUCTION,
      desc: 'Pencairan bounty Best Answer SPLDV ke Siti Rahmawati',
    },
    {
      user: 'dimas_pratama',
      amount: 25,
      type: CoinTransactionType.REFUND,
      desc: 'Pengembalian koin pendaftaran sesi simulasi terjadwal ulang',
    },
    {
      user: 'kevin_wijaya',
      amount: 1200,
      type: CoinTransactionType.TOPUP,
      desc: 'Top-up Sultan Pack 1200 Koin via BCA Virtual Account',
    },
    {
      user: 'kevin_wijaya',
      amount: -40,
      type: CoinTransactionType.DEDUCTION,
      desc: 'Escrow bounty diskusi Binary Search on the Answer OSN Informatika',
    },
    {
      user: 'nadia_putri',
      amount: 500,
      type: CoinTransactionType.TOPUP,
      desc: 'Top-up Pejuang Pack 500 Koin via ShopeePay',
    },
    {
      user: 'nadia_putri',
      amount: -45,
      type: CoinTransactionType.TRYOUT_FEE,
      desc: 'Pendaftaran Simulasi TKA SMA: Kimia, Biologi & Ekonomi Pasar',
    },
  ];

  for (const tx of txSpecs) {
    await prisma.coinTransaction.create({
      data: {
        walletId: users[tx.user].walletId,
        amount: tx.amount,
        transactionType: tx.type,
        description: tx.desc,
      },
    });
  }

  const paymentSpecs = [
    {
      user: 'budi_santoso',
      pkg: 'Pejuang Pack 500 Koin',
      ref: 'BK-PAY-20261118-001',
      method: 'QRIS',
      price: 115000,
      status: PaymentStatus.SUCCESS,
      paidAt: daysAgo(4),
    },
    {
      user: 'siti_rahma',
      pkg: 'Pejuang Pack 500 Koin',
      ref: 'BK-PAY-20261119-002',
      method: 'GOPAY',
      price: 115000,
      status: PaymentStatus.SUCCESS,
      paidAt: daysAgo(3),
    },
    {
      user: 'dimas_pratama',
      pkg: 'Reguler Pack 150 Koin',
      ref: 'BK-PAY-20261119-003',
      method: 'OVO',
      price: 39000,
      status: PaymentStatus.SUCCESS,
      paidAt: daysAgo(3),
    },
    {
      user: 'kevin_wijaya',
      pkg: 'Sultan Pack 1200 Koin',
      ref: 'BK-PAY-20261120-004',
      method: 'BCA_VA',
      price: 249000,
      status: PaymentStatus.SUCCESS,
      paidAt: daysAgo(2),
    },
    {
      user: 'nadia_putri',
      pkg: 'Pejuang Pack 500 Koin',
      ref: 'BK-PAY-20261120-005',
      method: 'SHOPEEPAY',
      price: 115000,
      status: PaymentStatus.SUCCESS,
      paidAt: daysAgo(2),
    },
    {
      user: 'fajar_nugroho',
      pkg: 'Starter Pack 50 Koin',
      ref: 'BK-PAY-20261121-006',
      method: 'QRIS',
      price: 15000,
      status: PaymentStatus.PENDING,
      paidAt: null,
    },
    {
      user: 'budi_santoso',
      pkg: 'Starter Pack 50 Koin',
      ref: 'BK-PAY-20261121-007',
      method: 'DANA',
      price: 15000,
      status: PaymentStatus.EXPIRED,
      paidAt: null,
    },
    {
      user: 'putri_amelia',
      pkg: 'Reguler Pack 150 Koin',
      ref: 'BK-PAY-20261121-008',
      method: 'MANDIRI_VA',
      price: 39000,
      status: PaymentStatus.SUCCESS,
      paidAt: daysAgo(1),
    },
    {
      user: 'admin',
      pkg: 'Intensif Pack 2500 Koin',
      ref: 'BK-PAY-20261121-009',
      method: 'BCA_VA',
      price: 479000,
      status: PaymentStatus.SUCCESS,
      paidAt: daysAgo(1),
    },
  ];

  for (const pay of paymentSpecs) {
    await prisma.topUpPayment.create({
      data: {
        walletId: users[pay.user].walletId,
        packageId: coinPackages[pay.pkg],
        paymentGatewayRef: pay.ref,
        paymentMethod: pay.method,
        totalPrice: pay.price,
        paymentUrl: `https://pay.belajarkita.id/invoice/${pay.ref}`,
        status: pay.status,
        paidAt: pay.paidAt,
      },
    });
  }
  console.log('[Seed] Coin Packages (6), Membership Plans (5), Transactions & TopUp Payments siap.');

  // =========================================================================
  // 3. COURSES (14), MODULES (28), LESSONS (56), CONTENT BLOCKS & PROGRESS
  // =========================================================================
  const seededLessons: Record<string, number> = {};
  let totalModules = 0;
  let totalLessons = 0;
  let totalBlocks = 0;

  for (const c of COURSES_SEED) {
    const course = await prisma.course.upsert({
      where: { slug: c.slug },
      update: {
        title: c.title,
        description: c.description,
        category: c.category,
        level: c.level,
        isFree: c.isFree,
        thumbnailUrl: c.thumbnailUrl,
        deletedAt: null,
      },
      create: {
        title: c.title,
        slug: c.slug,
        description: c.description,
        category: c.category,
        level: c.level,
        isFree: c.isFree,
        thumbnailUrl: c.thumbnailUrl,
      },
    });

    for (const m of c.modules) {
      totalModules++;
      const mod = await prisma.courseModule.create({
        data: {
          courseId: course.id,
          title: m.title,
          orderIndex: m.orderIndex,
        },
      });

      for (const l of m.lessons) {
        totalLessons++;
        const lesson = await prisma.lessonMaterial.create({
          data: {
            moduleId: mod.id,
            title: l.title,
            slug: l.slug,
            estimatedReadMinutes: l.estimatedReadMinutes,
            orderIndex: l.orderIndex,
            isPreviewFree: l.isPreviewFree,
          },
        });

        await prisma.lessonContentBlock.createMany({
          data: l.blocks.map((b) => ({
            lessonId: lesson.id,
            blockType: b.blockType,
            textContent: b.textContent ?? null,
            mediaUrl: b.mediaUrl ?? null,
            caption: b.caption ?? null,
            orderIndex: b.orderIndex,
          })),
        });
        totalBlocks += l.blocks.length;
        seededLessons[l.slug] = lesson.id;
      }
    }
  }

  const progressSpecs = [
    // Budi: selesai penuh di Penalaran Umum & progres aktif di PK, Kalkulus, Aljabar, Fisika
    { user: 'budi_santoso', slug: 'implikasi-kontraposisi', done: true, sec: 840 },
    { user: 'budi_santoso', slug: 'silogisme-diagram-venn', done: true, sec: 860 },
    { user: 'budi_santoso', slug: 'modus-ponens-tollens', done: true, sec: 780 },
    { user: 'budi_santoso', slug: 'pola-deret-bertingkat', done: true, sec: 720 },
    { user: 'budi_santoso', slug: 'identitas-aljabar-eksponen-pk', done: true, sec: 780 },
    { user: 'budi_santoso', slug: 'geometri-datar-kesebangunan', done: true, sec: 900 },
    { user: 'budi_santoso', slug: 'kecukupan-data-perbandingan-pq', done: false, sec: 420 },
    { user: 'budi_santoso', slug: 'limit-aljabar-lhopital', done: true, sec: 960 },
    { user: 'budi_santoso', slug: 'turunan-garis-singgung-optimasi', done: true, sec: 1020 },
    { user: 'budi_santoso', slug: 'permutasi-vs-kombinasi', done: true, sec: 780 },
    // Siti: rajin di UTBK, Biologi, Kimia, dan Literasi Bahasa Inggris
    { user: 'siti_rahma', slug: 'implikasi-kontraposisi', done: true, sec: 840 },
    { user: 'siti_rahma', slug: 'silogisme-diagram-venn', done: true, sec: 860 },
    { user: 'siti_rahma', slug: 'gagasan-utama-simpulan-tersirat', done: true, sec: 780 },
    { user: 'siti_rahma', slug: 'evaluasi-struktur-argumen-ilmiah', done: true, sec: 840 },
    { user: 'siti_rahma', slug: 'main-idea-vs-supporting-detail', done: true, sec: 720 },
    { user: 'siti_rahma', slug: 'vocabulary-context-clues', done: true, sec: 780 },
    { user: 'siti_rahma', slug: 'author-attitude-tone-inference', done: true, sec: 840 },
    { user: 'siti_rahma', slug: 'buffer-vs-hidrolisis-garam', done: true, sec: 960 },
    { user: 'siti_rahma', slug: 'organel-sel-transport-membran', done: true, sec: 780 },
    { user: 'siti_rahma', slug: 'respirasi-aerob-atp', done: true, sec: 960 },
    // Admin: beberapa materi selesai untuk tampilan progres akun kurator
    { user: 'admin', slug: 'implikasi-kontraposisi', done: true, sec: 840 },
    { user: 'admin', slug: 'evaluasi-struktur-argumen-ilmiah', done: true, sec: 840 },
    { user: 'admin', slug: 'turunan-garis-singgung-optimasi', done: true, sec: 960 },
    { user: 'admin', slug: 'binary-search-on-answer', done: true, sec: 1080 },
    // Dimas, Nadia, Fajar, Kevin, Putri, Hana, Rafi
    { user: 'dimas_pratama', slug: 'identitas-aljabar-eksponen-pk', done: true, sec: 780 },
    { user: 'dimas_pratama', slug: 'fungsi-komposisi-pertidaksamaan-pk', done: true, sec: 840 },
    { user: 'dimas_pratama', slug: 'bahasa-panda-kriptografi-ppu', done: true, sec: 900 },
    { user: 'nadia_putri', slug: 'relasi-makna-semantik-ppu', done: true, sec: 780 },
    { user: 'nadia_putri', slug: 'kapital-miring-kata-gabung-eyd', done: true, sec: 780 },
    { user: 'nadia_putri', slug: 'syarat-kalimat-efektif-pbm', done: true, sec: 840 },
    { user: 'fajar_nugroho', slug: 'dinamika-newton-bidang-miring', done: true, sec: 960 },
    { user: 'fajar_nugroho', slug: 'rangkaian-hambatan-jembatan-wheatstone', done: true, sec: 900 },
    { user: 'kevin_wijaya', slug: 'analisis-big-o-optimasi', done: true, sec: 960 },
    { user: 'kevin_wijaya', slug: 'binary-search-on-answer', done: true, sec: 1200 },
    { user: 'kevin_wijaya', slug: 'dynamic-programming-knapsack-osn', done: true, sec: 1140 },
    { user: 'putri_amelia', slug: 'pergeseran-kurva-permintaan', done: true, sec: 840 },
    { user: 'hana_kusuma', slug: 'buffer-vs-hidrolisis-garam', done: true, sec: 960 },
    { user: 'rafi_akbar', slug: 'limit-aljabar-lhopital', done: true, sec: 900 },
  ];

  for (const p of progressSpecs) {
    const lessonId = seededLessons[p.slug];
    if (!lessonId) continue;
    await prisma.userLessonProgress.upsert({
      where: { userId_lessonId: { userId: users[p.user].id, lessonId } },
      update: { isCompleted: p.done, lastWatchedSecond: p.sec, completedAt: p.done ? now : null },
      create: {
        userId: users[p.user].id,
        lessonId,
        isCompleted: p.done,
        lastWatchedSecond: p.sec,
        completedAt: p.done ? now : null,
      },
    });
  }
  console.log(
    `[Seed] Courses: ${COURSES_SEED.length} kursus, ${totalModules} modul, ${totalLessons} materi, ${totalBlocks} blok konten.`,
  );

  // =========================================================================
  // 4. LEARNING PROGRAMS (3), TRYOUT PACKAGES (6), 60 QUESTIONS & LEADERBOARDS
  // =========================================================================
  const programs: Record<string, number> = {};
  for (const prog of LEARNING_PROGRAMS_SEED) {
    const rec = await prisma.learningProgram.create({ data: prog });
    programs[prog.slug] = rec.id;
  }

  const oneWeekAgo = daysAgo(7);
  const threeMonthsLater = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);

  const seededPackages: Array<{
    id: number;
    title: string;
    questions: Array<{
      id: number;
      weight: number;
      correctOptionId: number;
      wrongOptionId: number;
    }>;
  }> = [];

  let totalQuestions = 0;

  for (const tp of TRYOUT_PACKAGES_SEED) {
    const pkg = await prisma.tryoutPackage.create({
      data: {
        programId: programs[tp.programSlug],
        title: tp.title,
        description: tp.description,
        totalDurationMinutes: tp.totalDurationMinutes,
        isFree: tp.isFree,
        startTime: oneWeekAgo,
        endTime: threeMonthsLater,
        isActive: true,
      },
    });

    const pkgQuestions: Array<{
      id: number;
      weight: number;
      correctOptionId: number;
      wrongOptionId: number;
    }> = [];

    for (const st of tp.subtests) {
      const subtest = await prisma.tryoutSubtest.create({
        data: {
          packageId: pkg.id,
          subtestName: st.subtestName,
          durationMinutes: st.durationMinutes,
          questionCount: st.questions.length,
          orderIndex: st.orderIndex,
        },
      });

      for (const q of st.questions) {
        totalQuestions++;
        const question = await prisma.tryoutQuestion.create({
          data: {
            subtestId: subtest.id,
            questionText: q.questionText,
            imageUrl: q.imageUrl ?? null,
            questionType: QuestionType.MULTIPLE_CHOICE,
            explanationText: q.explanationText,
            difficultyWeight: q.difficultyWeight,
            orderIndex: q.orderIndex,
            options: {
              create: q.options.map((opt) => ({
                optionLabel: opt.label,
                optionText: opt.text,
                isCorrect: opt.isCorrect,
              })),
            },
          },
          include: { options: true },
        });

        const correctOpt = question.options.find((o) => o.isCorrect)!;
        const wrongOpt = question.options.find((o) => !o.isCorrect)!;
        pkgQuestions.push({
          id: question.id,
          weight: question.difficultyWeight,
          correctOptionId: correctOpt.id,
          wrongOptionId: wrongOpt.id,
        });
      }
    }

    seededPackages.push({ id: pkg.id, title: pkg.title, questions: pkgQuestions });
  }

  const participantsByRank = [
    { user: 'siti_rahma', ratio: 1.0, mins: 26 },
    { user: 'kevin_wijaya', ratio: 0.9, mins: 29 },
    { user: 'fajar_nugroho', ratio: 0.9, mins: 31 },
    { user: 'budi_santoso', ratio: 0.8, mins: 34 },
    { user: 'aulia_zahra', ratio: 0.8, mins: 37 },
    { user: 'dimas_pratama', ratio: 0.7, mins: 39 },
    { user: 'nadia_putri', ratio: 0.7, mins: 41 },
    { user: 'reza_mahendra', ratio: 0.6, mins: 43 },
    { user: 'putri_amelia', ratio: 0.6, mins: 45 },
    { user: 'hana_kusuma', ratio: 0.5, mins: 47 },
    { user: 'rafi_akbar', ratio: 0.7, mins: 42 },
    { user: 'admin', ratio: 0.8, mins: 28 },
  ];

  let seededAttemptsCount = 0;
  for (let pIdx = 0; pIdx < seededPackages.length; pIdx++) {
    const pkg = seededPackages[pIdx];
    const slice = participantsByRank.filter((_, idx) => (idx + pIdx) % 3 !== 2 || idx < 4);

    for (let uIdx = 0; uIdx < slice.length; uIdx++) {
      const entry = slice[uIdx];
      const userId = users[entry.user].id;

      const numCorrect = Math.max(
        1,
        Math.min(pkg.questions.length, Math.round(pkg.questions.length * entry.ratio)),
      );
      let totalScore = 0;
      let totalCorrect = 0;
      let totalWrong = 0;

      const answersData = pkg.questions.map((q, qIdx) => {
        const isCorrect = (qIdx + uIdx) % pkg.questions.length < numCorrect;
        if (isCorrect) {
          totalScore += q.weight;
          totalCorrect += 1;
        } else {
          totalWrong += 1;
        }
        return {
          questionId: q.id,
          selectedOptionId: isCorrect ? q.correctOptionId : q.wrongOptionId,
          isDoubtful: !isCorrect && qIdx === pkg.questions.length - 1,
          isCorrect,
        };
      });

      const finishedAt = new Date(now.getTime() - (entry.mins + pIdx * 15) * 60 * 1000);
      const startedAt = new Date(finishedAt.getTime() - entry.mins * 60 * 1000);

      await prisma.userTryoutAttempt.create({
        data: {
          userId,
          packageId: pkg.id,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: Math.round(totalScore * 1000) / 1000,
          totalCorrect,
          totalWrong,
          startedAt,
          finishedAt,
          answers: { create: answersData },
        },
      });
      seededAttemptsCount++;
    }
  }

  console.log(
    `[Seed] Tryouts: ${LEARNING_PROGRAMS_SEED.length} program, ${seededPackages.length} paket, ${totalQuestions} soal, ${seededAttemptsCount} attempt leaderboard.`,
  );

  // =========================================================================
  // 5. DISCUSSION THREADS (12 THREAD SISWA SMA, UTBK-SNBT & OSN)
  // =========================================================================
  // Exact question indices (5 questions per subtest, 2 subtests per package):
  // Package 0 (UTBK #1): q[5] = SPLDV 2x + 3y = 19 dan x - y = 2
  // Package 1 (UTBK #2): q[5] = Urban rooftop gardens Author Attitude
  // Package 3 (Mandiri Saintek): q[0] = Limit trigonometri (cos(2x) - cos(6x)) / (x * sin(4x))
  // Package 5 (OSN-K Informatika): q[0] = Binary search 1.000.000 elemen
  const qPkSpldvId = seededPackages[0]?.questions[5]?.id ?? null;
  const qEngToneId = seededPackages[1]?.questions[5]?.id ?? null;
  const qMathLimitId = seededPackages[3]?.questions[0]?.id ?? null;
  const qOsnBinaryId = seededPackages[5]?.questions[0]?.id ?? null;

  const threadsSpec = [
    {
      author: 'budi_santoso',
      title: 'Cara cepat bedakan kontraposisi dan invers saat waktu subtes PU mepet?',
      content:
        'Teman-teman, aku masih suka tertukar antara kontraposisi (~Q -> ~P) dan invers (~P -> ~Q) kalau kalimat implikasinya panjang dan memuat konjungsi "dan". Ada pola hafalan atau langkah singkat supaya tidak terjebak di Penalaran Umum? Aku pasang bounty 25 koin untuk penjelasan paling rapi.',
      category: DiscussionCategory.COURSE_LESSON,
      lessonId: seededLessons['implikasi-kontraposisi'] ?? null,
      tryoutQuestionId: null,
      bountyCoins: 25,
      isResolved: false,
      viewCount: 184,
      replies: [
        {
          author: 'siti_rahma',
          content:
            'Paling aman ingat huruf K pada Kontraposisi: posisi dibalik SEKALIGUS dinegasikan (~Q -> ~P). Kalau Invers hanya dinegasikan tanpa dibalik, sehingga nilainya tidak setara dengan kalimat awal. Jangan lupa kalau antesedennya berbentuk (A ^ B) -> C, saat dikontraposisikan pakai Hukum De Morgan menjadi ~C -> (~A v ~B), kata "dan" wajib berubah jadi "atau".',
          isBestAnswer: false,
          voters: ['budi_santoso', 'dimas_pratama', 'aulia_zahra', 'fajar_nugroho', 'kevin_wijaya'],
          children: [
            {
              author: 'budi_santoso',
              content:
                'Bagian perubahan "dan" menjadi "atau" lewat De Morgan itu yang paling sering bikin aku salah pilih opsi. Terima kasih banyak Siti!',
              voters: ['siti_rahma', 'aulia_zahra'],
            },
          ],
        },
        {
          author: 'fajar_nugroho',
          content:
            'Tambahan satu lagi: kalau di pilihan ganda tidak ada kalimat yang memakai kata "Jika...", segera ubah P -> Q ke bentuk disjungsi setara ~P v Q ("Tidak P atau Q"). Itu sering sekali keluar di paket SNBT.',
          isBestAnswer: false,
          voters: ['budi_santoso', 'siti_rahma', 'reza_mahendra'],
          children: [],
        },
      ],
    },
    {
      author: 'nadia_putri',
      title: 'Membedakan pernyataan yang memperkuat vs sekadar relevan di Literasi Bahasa Indonesia',
      content:
        'Waktu latihan evaluasi struktur argumen ilmiah, kadang ada dua opsi yang sama-sama terdengar positif terhadap simpulan peneliti. Bagaimana cara memastikan opsi mana yang benar-benar paling memperkuat argumen kausalitas penulis?',
      category: DiscussionCategory.COURSE_LESSON,
      lessonId: seededLessons['evaluasi-struktur-argumen-ilmiah'] ?? null,
      tryoutQuestionId: null,
      bountyCoins: 0,
      isResolved: true,
      viewCount: 162,
      replies: [
        {
          author: 'aulia_zahra',
          content:
            'Kuncinya cek hubungan sebab-akibat di kalimat simpulan peneliti. Opsi yang paling memperkuat selalu melakukan salah satu dari dua hal ini: membuktikan mekanisme sebabnya benar-benar bekerja melalui data terukur, atau menutup kemungkinan variabel pengganggu (menunjukkan kelompok kontrol dan eksperimen diuji pada kondisi lingkungan yang identik).',
          isBestAnswer: true,
          voters: ['nadia_putri', 'siti_rahma', 'admin', 'putri_amelia'],
          children: [
            {
              author: 'nadia_putri',
              content:
                'Jelas sekali bedanya sekarang! Berarti kalau opsinya cuma membahas harga alat atau sejarah metode, itu hanya informasi sampingan yang tidak menguji kausalitasnya.',
              voters: ['aulia_zahra'],
            },
          ],
        },
      ],
    },
    {
      author: 'dimas_pratama',
      title: 'Tryout UTBK #1 PK: Strategi tercepat menghitung x^2 + y^2 dari SPLDV tanpa salah tanda',
      content:
        'Pada soal 2x + 3y = 19 dan x - y = 2 di subtes Pengetahuan Kuantitatif nomor 1, aku sempat buang waktu karena mengeliminasi dua kali untuk mencari x dan y terpisah. Apakah substitusi langsung jauh lebih aman untuk tipe koefisien 1 seperti ini?',
      category: DiscussionCategory.TRYOUT_QUESTION,
      tryoutQuestionId: qPkSpldvId,
      lessonId: null,
      bountyCoins: 30,
      isResolved: true,
      viewCount: 245,
      replies: [
        {
          author: 'siti_rahma',
          content:
            'Betul Dimas, begitu melihat salah satu variabel berkoefisien 1 atau -1 seperti x - y = 2, langsung pindah ruas jadi x = y + 2 agar semua tanda positif! Substitusi ke persamaan pertama: 2(y + 2) + 3y = 19 menghasilkan 5y + 4 = 19, maka y = 3 dan x = 5. Tinggal kuadratkan: 25 + 9 = 34 dalam waktu kurang dari 20 detik.',
          isBestAnswer: true,
          voters: ['dimas_pratama', 'budi_santoso', 'nadia_putri', 'fajar_nugroho', 'reza_mahendra'],
          children: [
            {
              author: 'dimas_pratama',
              content:
                'Mengubah bentuknya supaya positif semua (`x = y + 2`) memang bikin bebas salah tanda minus. Aku tandai Best Answer ya!',
              voters: ['siti_rahma'],
            },
          ],
        },
      ],
    },
    {
      author: 'reza_mahendra',
      title: 'Jebakan uji angka pada soal perbandingan P-Q dan Kecukupan Data di PK SNBT',
      content:
        'Sering banget di soal perbandingan kuantitas P dan Q dengan syarat interval seperti -1 < a < 0, aku cuma menguji a = -1/2 lalu langsung pilih P < Q, eh ternyata kuncinya E (tidak dapat ditentukan). Angka uji apa saja yang wajib dicek supaya tidak kecolongan?',
      category: DiscussionCategory.COURSE_LESSON,
      lessonId: seededLessons['kecukupan-data-perbandingan-pq'] ?? null,
      tryoutQuestionId: null,
      bountyCoins: 20,
      isResolved: false,
      viewCount: 198,
      replies: [
        {
          author: 'budi_santoso',
          content:
            'Untuk interval pecahan seperti (-1, 0) atau (0, 1), jangan pernah menguji titik tengahnya saja! Uji minimal dua titik ekstrem di dekat batas kiri dan batas kanan, misalnya a = -0,1 (dekat 0) dan a = -0,9 (dekat -1). Kalau tanda lebih besar/lebih kecilnya berubah di antara dua titik itu, langsung yakin jawab E.',
          isBestAnswer: false,
          voters: ['reza_mahendra', 'dimas_pratama', 'kevin_wijaya'],
          children: [],
        },
        {
          author: 'admin',
          content:
            'Tips tambahan untuk tipe Kecukupan Data (1) dan (2): jangan gabungkan kedua pernyataan sejak awal! Tutup pernyataan (2) dulu saat menguji (1), lalu tutup pernyataan (1) saat menguji (2). Ingat bahwa pertanyaan "Apakah x > 0?" sudah dianggap CUKUP apabila pernyataan menghasilkan jawaban pasti "Tidak, x selalu negatif".',
          isBestAnswer: false,
          voters: ['reza_mahendra', 'budi_santoso', 'siti_rahma', 'nadia_putri'],
          children: [],
        },
      ],
    },
    {
      author: 'aulia_zahra',
      title: 'Cara membedakan "balanced and supportive" vs "skeptical" di soal Author Attitude',
      content:
        'Di Tryout Intensif UTBK #2 bagian Literasi Bahasa Inggris soal pertama tentang urban rooftop gardens, kalimat pembuka "While urban rooftop gardens cannot completely replace..." sempat bikin aku ragu memilih skeptical. Bagaimana cara cepat membaca nada penulis?',
      category: DiscussionCategory.TRYOUT_QUESTION,
      tryoutQuestionId: qEngToneId,
      lessonId: null,
      bountyCoins: 15,
      isResolved: false,
      viewCount: 154,
      replies: [
        {
          author: 'siti_rahma',
          content:
            'Perhatikan posisi klausa utama setelah tanda koma! Kalimat yang diawali "While...", "Although...", atau "Despite..." menempatkan pengakuan keterbatasan di anak kalimat (concession clause), sedangkan sikap asli penulis selalu ditekankan di induk kalimatnya: "empirical monitoring indicates that vegetated roofs measurably mitigate...". Kata kerja positif dan berbasis bukti itu menandakan sikap objektif sekaligus mendukung (balanced and supportive).',
          isBestAnswer: false,
          voters: ['aulia_zahra', 'putri_amelia', 'hana_kusuma', 'nadia_putri'],
          children: [],
        },
      ],
    },
    {
      author: 'aulia_zahra',
      title: 'Pembagian jadwal belajar 12 minggu terakhir menuju UTBK-SNBT 2026',
      content:
        'Buat teman-teman kelas 12 maupun gap year yang sedang menyusun ulang ritme belajar semester ini, aku mau berbagi pola 12 minggu yang kupakai: Minggu 1 sampai 4 fokus menuntaskan konsep inti dan catatan rumus per subtes, Minggu 5 sampai 8 latihan soal berwaktu per subtes, dan Minggu 9 sampai 12 rutin simulasi tryout penuh setiap akhir pekan diikuti bedah salah konsep di hari Minggu. Kalau kalian pembagian porsinya bagaimana?',
      category: DiscussionCategory.GENERAL,
      tryoutQuestionId: null,
      lessonId: null,
      bountyCoins: 0,
      isResolved: false,
      viewCount: 389,
      replies: [
        {
          author: 'admin',
          content:
            'Pola bertahap yang sangat terukur Aulia. Pastikan setiap selesai mengerjakan paket tryout, catat tiga topik dengan rasio salah tertinggi di buku evaluasi khusus, lalu baca kembali modul materinya sebelum lanjut ke paket tryout berikutnya.',
          isBestAnswer: false,
          voters: ['aulia_zahra', 'budi_santoso', 'siti_rahma', 'dimas_pratama', 'hana_kusuma'],
          children: [],
        },
        {
          author: 'dimas_pratama',
          content:
            'Setuju banget bagian bedah salah konsep di hari Minggu! Sebagai pejuang gap year, tahun lalu kesalahanku terlalu banyak ikut tryout tanpa meluangkan waktu mengulas ulang soal-soal yang salah.',
          isBestAnswer: false,
          voters: ['aulia_zahra', 'budi_santoso', 'rafi_akbar'],
          children: [],
        },
      ],
    },
    {
      author: 'rafi_akbar',
      title: 'Simulasi Mandiri Saintek: Trik selisih kosinus pada limit trigonometri tanpa LHopital berulang',
      content:
        'Di paket Simulasi Ujian Mandiri PTN Saintek nomor 1 ada soal lim_{x->0} (cos(2x) - cos(6x)) / (x * sin(4x)). Kalau diturunkan pakai aturan LHopital dua kali lumayan rawan salah tanda. Bagaimana langkah mengubah cos A - cos B yang paling ringkas?',
      category: DiscussionCategory.TRYOUT_QUESTION,
      tryoutQuestionId: qMathLimitId,
      lessonId: null,
      bountyCoins: 0,
      isResolved: true,
      viewCount: 176,
      replies: [
        {
          author: 'fajar_nugroho',
          content:
            'Pakai identitas cos A - cos B = -2 * sin((A + B)/2) * sin((A - B)/2) jauh lebih cepat Rafi! Untuk cos(2x) - cos(6x), diperoleh -2 * sin(4x) * sin(-2x) = 2 * sin(4x) * sin(2x). Begitu dibagi penyebut x * sin(4x), faktor sin(4x) langsung habis dicoret, tersisa lim_{x->0} (2 * sin(2x)) / x = 2 * 2 = 4. Cuma dua baris selesai!',
          isBestAnswer: true,
          voters: ['rafi_akbar', 'budi_santoso', 'kevin_wijaya', 'admin'],
          children: [
            {
              author: 'rafi_akbar',
              content:
                'Wah faktor sin(4x)-nya langsung saling meniadakan! Jauh lebih bersih daripada menurunkan hasil kali di penyebut. Terima kasih Fajar!',
              voters: ['fajar_nugroho'],
            },
          ],
        },
      ],
    },
    {
      author: 'hana_kusuma',
      title: 'Cara pasti membedakan kapan pakai rumus Buffer vs Hidrolisis Garam saat asam-basa dicampur',
      content:
        'Setiap bertemu soal pencampuran larutan asam lemah dengan basa kuat atau basa lemah dengan asam kuat, aku sering ragu apakah harus memakai rumus penyangga Ka * (mol asam / mol basa konjugasi) atau rumus hidrolisis akar((Kw / Ka) * M). Bagaimana langkah pengecekan paling aman?',
      category: DiscussionCategory.COURSE_LESSON,
      lessonId: seededLessons['buffer-vs-hidrolisis-garam'] ?? null,
      tryoutQuestionId: null,
      bountyCoins: 20,
      isResolved: true,
      viewCount: 215,
      replies: [
        {
          author: 'siti_rahma',
          content:
            'Wajib tulis tabel MRS (Mula-mula, Reaksi, Sisa) dalam satuan milimol dulu Hana, lalu lihat baris Sisa:\n1. Jika spesi LEMAH masih bersisa bersama garam/konjugasinya (dan spesi kuat habis), itu pasti LARUTAN PENYANGGA (Buffer).\n2. Jika asam maupun basa HABIS bereaksi tepat di titik ekuivalen sehingga hanya tersisa garamnya saja, barulah pakai rumus HIDROLISIS GARAM (jangan lupa bagi mol garam dengan volume total campuran!).\n3. Jika spesi KUAT yang bersisa, pH langsung ditentukan oleh konsentrasi sisa asam/basa kuat tersebut.',
          isBestAnswer: true,
          voters: ['hana_kusuma', 'budi_santoso', 'aulia_zahra', 'putri_amelia'],
          children: [
            {
              author: 'hana_kusuma',
              content:
                'Catatan untuk membagi mol garam dengan volume total campuran saat hidrolisis itu penyelamat banget! Langsung kutandai Best Answer ya kak Siti.',
              voters: ['siti_rahma'],
            },
          ],
        },
      ],
    },
    {
      author: 'rafi_akbar',
      title: 'Mengapa gaya normal pada bidang miring tidak sama dengan m * g saat menguraikan gaya gesek?',
      content:
        'Sewaktu mengulang materi dinamika Hukum Newton pada sistem dua balok di bidang miring dan katrol, beberapa temanku masih sering menulis f_gesek = mu * m * g. Bagaimana cara menjelaskan proyeksi sudut teta pada diagram benda bebas supaya tidak terbalik antara sin teta dan cos teta?',
      category: DiscussionCategory.COURSE_LESSON,
      lessonId: seededLessons['dinamika-newton-bidang-miring'] ?? null,
      tryoutQuestionId: null,
      bountyCoins: 0,
      isResolved: true,
      viewCount: 149,
      replies: [
        {
          author: 'fajar_nugroho',
          content:
            'Uji batas ekstrem sudutnya saja! Bayangkan ketika sudut kemiringan bidang teta = 0 derajat (bidang mendatar): balok tidak meluncur sendiri (komponen sejajar bidang harus 0, padahal sin 0 = 0, maka komponen sejajar pasti m * g * sin teta) dan gaya tekan ke lantai penuh sebesar m * g (cos 0 = 1, maka gaya normal tegak lurus bidang pasti N = m * g * cos teta). Uji sudut 0 derajat ini anti lupa saat ujian!',
          isBestAnswer: true,
          voters: ['rafi_akbar', 'budi_santoso', 'dimas_pratama', 'kevin_wijaya'],
          children: [],
        },
      ],
    },
    {
      author: 'hana_kusuma',
      title: 'Rincian konversi NADH dan FADH2 pada perhitungan 30-32 ATP bersih di respirasi aerob',
      content:
        'Di buku lama sering tertulis 1 glukosa menghasilkan 36 atau 38 ATP, sedangkan di modul Biologi BelajarKita dan soal TKA terbaru menggunakan standar biokimia modern 2,5 ATP per NADH dan 1,5 ATP per FADH2. Boleh bantu rincikan asal angka 32 ATP untuk sel jantung/hati?',
      category: DiscussionCategory.COURSE_LESSON,
      lessonId: seededLessons['respirasi-aerob-atp'] ?? null,
      tryoutQuestionId: null,
      bountyCoins: 0,
      isResolved: true,
      viewCount: 183,
      replies: [
        {
          author: 'siti_rahma',
          content:
            'Mari kita hitung per tahapan untuk 1 molekul glukosa:\n- Glikolisis (sitosol): 2 ATP langsung + 2 NADH\n- Dekarboksilasi oksidatif: 2 NADH\n- Siklus Krebs (2 putaran): 2 ATP (setara GTP) + 6 NADH + 2 FADH2\nTotal koenzim tereduksi = 10 NADH dan 2 FADH2, ditambah 4 ATP tingkat substrat. Dengan rasio kemiosmosis modern, 10 * 2,5 = 25 ATP dan 2 * 1,5 = 3 ATP, sehingga total maksimumnya 4 + 25 + 3 = 32 ATP (pada sel dengan ulang-alik malat-aspartat) atau 30 ATP (jika 2 NADH glikolisis lewat ulang-alik gliserol-fosfat).',
          isBestAnswer: true,
          voters: ['hana_kusuma', 'admin', 'aulia_zahra'],
          children: [],
        },
      ],
    },
    {
      author: 'putri_amelia',
      title: 'Membedakan pergeseran kurva permintaan vs pergerakan di sepanjang kurva saat harga barang substitusi naik',
      content:
        'Dalam soal Ekonomi mikro sering ditanyakan: apabila harga biji kopi naik tajam sehingga konsumen beralih membeli daun teh, apa yang terjadi pada kurva pasar kopi dan kurva pasar teh secara terpisah?',
      category: DiscussionCategory.COURSE_LESSON,
      lessonId: seededLessons['pergeseran-kurva-permintaan'] ?? null,
      tryoutQuestionId: null,
      bountyCoins: 0,
      isResolved: true,
      viewCount: 141,
      replies: [
        {
          author: 'admin',
          content:
            'Pisahkan analisisnya berdasarkan komoditas pada sumbu grafik:\n1. Pada grafik pasar KOPI, faktor yang berubah adalah harga barang itu sendiri (P kopi naik), sehingga terjadi PERGERAKAN DI SEPANJANG kurva permintaan kopi ke kiri atas (jumlah kopi yang diminta turun).\n2. Pada grafik pasar TEH, harga teh mula-mula belum berubah tetapi minat beli meningkat akibat faktor non-harga (kenaikan harga barang substitusi), sehingga seluruh kurva permintaan teh BERGESER KE KANAN yang mendorong harga dan kuantitas keseimbangan teh naik.',
          isBestAnswer: true,
          voters: ['putri_amelia', 'nadia_putri', 'reza_mahendra', 'budi_santoso'],
          children: [],
        },
      ],
    },
    {
      author: 'kevin_wijaya',
      title: 'Ciri-ciri soal OSN Informatika yang bisa diselesaikan dengan Binary Search on the Answer',
      content:
        'Pada Tryout Seleksi OSN-K Informatika nomor 1 kita menghitung batas maksimum 20 perbandingan untuk Binary Search pada 1 juta data terurut. Aku ingin berdiskusi lebih lanjut: pola kalimat soal optimasi seperti apa di OSN yang menandakan kita harus melakukan Binary Search pada ruang nilai jawabannya? Ada bounty 40 koin untuk penjelasan beserta contoh predikat monotoniknya.',
      category: DiscussionCategory.TRYOUT_QUESTION,
      tryoutQuestionId: qOsnBinaryId,
      lessonId: null,
      bountyCoins: 40,
      isResolved: false,
      viewCount: 207,
      replies: [
        {
          author: 'fajar_nugroho',
          content:
            'Sinyal paling khas adalah frasa minimax: "Carilah nilai MINIMUM dari beban maksimum..." atau "Carilah jarak terdekat yang SEBESAR-BESARNYA...". Syarat wajibnya adalah fungsi keputusan `cek(X)` bersifat monotonik: misalnya kita menguji apakah N buku bisa dibagi ke K siswa dengan batas halaman maksimum X. Jika batas X saja BISA, maka untuk semua batas X + 1, X + 2 pasti juga BISA (berpola False, False, ..., True, True). Kita tinggal Binary Search titik True paling kiri dalam kompleksitas O(N log(TotalHalaman)).',
          isBestAnswer: false,
          voters: ['kevin_wijaya', 'dimas_pratama', 'budi_santoso', 'admin'],
          children: [
            {
              author: 'kevin_wijaya',
              content:
                'Visualisasi transisi False...False ke True...True itu bikin penulisan batas `lo` dan `hi` jadi jauh lebih bebas bug off-by-one!',
              voters: ['fajar_nugroho'],
            },
          ],
        },
      ],
    },
  ];

  for (const t of threadsSpec) {
    const thread = await prisma.discussionThread.create({
      data: {
        authorId: users[t.author].id,
        title: t.title,
        content: t.content,
        category: t.category,
        tryoutQuestionId: t.tryoutQuestionId,
        lessonId: t.lessonId,
        bountyCoins: t.bountyCoins,
        isResolved: t.isResolved,
        viewCount: t.viewCount,
      },
    });

    let bestReplyId: number | null = null;
    for (const r of t.replies) {
      const reply = await prisma.discussionReply.create({
        data: {
          threadId: thread.id,
          authorId: users[r.author].id,
          content: r.content,
          isBestAnswer: r.isBestAnswer,
          upvoteCount: r.voters.length,
        },
      });
      if (r.isBestAnswer) bestReplyId = reply.id;

      for (const voter of r.voters) {
        await prisma.discussionVote.create({
          data: { replyId: reply.id, userId: users[voter].id },
        });
      }

      for (const child of r.children) {
        const childReply = await prisma.discussionReply.create({
          data: {
            threadId: thread.id,
            authorId: users[child.author].id,
            parentReplyId: reply.id,
            content: child.content,
            upvoteCount: child.voters.length,
          },
        });
        for (const voter of child.voters) {
          await prisma.discussionVote.create({
            data: { replyId: childReply.id, userId: users[voter].id },
          });
        }
      }
    }

    if (bestReplyId) {
      await prisma.discussionThread.update({
        where: { id: thread.id },
        data: { bestReplyId },
      });
    }
  }
  console.log(`[Seed] Forum Discussions: ${threadsSpec.length} thread siswa SMA/UTBK/OSN siap.`);

  // =========================================================================
  // 6. GLOBAL CHAT MESSAGES ACROSS 4 PRESET ROOMS
  //    (GLOBAL, UTBK-SNBT, MATEMATIKA-SAINS, OSN-OLIMPIADE)
  // =========================================================================
  const chatRoomsSpec: Array<{
    room: string;
    messages: Array<{ user: string; text: string; minsAgo: number }>;
  }> = [
    {
      room: 'GLOBAL',
      messages: [
        {
          user: 'admin',
          text: 'Selamat datang di ruang obrolan BelajarKita! Gunakan kanal topik di sebelah atas untuk berdiskusi seputar UTBK-SNBT, Matematika & Sains SMA, atau persiapan OSN.',
          minsAgo: 95,
        },
        {
          user: 'budi_santoso',
          text: 'Malam semuanya! Baru selesai mengulas pembahasan Tryout Akbar UTBK-SNBT #1, diagram kesebangunan di subtes PK sangat membantu memperjelas rasio luas.',
          minsAgo: 82,
        },
        {
          user: 'siti_rahma',
          text: 'Semangat Budi! Jangan lupa nanti akhir pekan kita latihan bareng paket Tryout Fokus #3 bagian PBM dan Penalaran Matematika ya.',
          minsAgo: 76,
        },
        {
          user: 'putri_amelia',
          text: 'Aku ikut gabung sesi akhir pekan juga ya! Siang tadi baru merampungkan modul keseimbangan pasar dan kebijakan moneter di kursus Ekonomi SMA.',
          minsAgo: 68,
        },
        {
          user: 'dimas_pratama',
          text: 'Mantap teman-teman, melihat progres belajar kalian di leaderboard bikin makin termotivasi buat konsisten latihan setiap hari.',
          minsAgo: 54,
        },
      ],
    },
    {
      room: 'UTBK-SNBT',
      messages: [
        {
          user: 'nadia_putri',
          text: 'Teman-teman di ruang UTBK-SNBT, untuk soal bahasa buatan (bahasa panda) di PPU biasanya kalian alokasikan waktu maksimal berapa menit per butir?',
          minsAgo: 88,
        },
        {
          user: 'aulia_zahra',
          text: 'Kalau aku patok maksimal 90 detik Nadia. Cari dulu satu kata yang berulang di dua kalimat contoh, lalu cek urutan Subjek-Objek-Predikatnya.',
          minsAgo: 81,
        },
        {
          user: 'reza_mahendra',
          text: 'Setuju sama Aulia. Sama halnya di Penalaran Matematika: kalau soal tarif progresif atau diagram pertumbuhan panjang, langsung baca kalimat tanya paling bawah dulu baru ambil angkanya.',
          minsAgo: 73,
        },
        {
          user: 'budi_santoso',
          text: 'Trik baca kalimat pertanyaan terlebih dahulu itu juga efektif banget waktu menghadapi teks ganda di Literasi Bahasa Indonesia.',
          minsAgo: 61,
        },
        {
          user: 'admin',
          text: 'Strategi manajemen waktu yang tepat! Ingat juga bahwa di sistem penilaian SNBT tidak ada pengurangan nilai untuk jawaban salah, jadi pastikan tidak ada nomor yang dikosongkan.',
          minsAgo: 47,
        },
      ],
    },
    {
      room: 'MATEMATIKA-SAINS',
      messages: [
        {
          user: 'hana_kusuma',
          text: 'Akhirnya selesai membaca modul Larutan Penyangga vs Hidrolisis Garam lengkap dengan diagram tabel MRS-nya. Sekarang jauh lebih paham bedanya kondisi titik setengah ekuivalen dan titik ekuivalen.',
          minsAgo: 90,
        },
        {
          user: 'siti_rahma',
          text: 'Senang dengarnya Hana! Habis Kimia lanjut ke modul Biologi Respirasi Aerob yuk, pertanyaan lokasi matriks mitokondria vs krista sering muncul di ujian mandiri.',
          minsAgo: 79,
        },
        {
          user: 'rafi_akbar',
          text: 'Ada yang sedang mengerjakan Simulasi Ujian Mandiri PTN Saintek? Soal integral fungsi ganjil-genap pada batas simetris [-2, 2] tadi rapi sekali konsepnya.',
          minsAgo: 65,
        },
        {
          user: 'fajar_nugroho',
          text: 'Iya Rafi, suku x^5 * cos(x) langsung bernilai nol karena fungsi ganjil pada interval simetris, jadi tinggal mengintegralkan polinomial genapnya saja!',
          minsAgo: 52,
        },
      ],
    },
    {
      room: 'OSN-OLIMPIADE',
      messages: [
        {
          user: 'kevin_wijaya',
          text: 'Halo pejuang OSN! Malam ini ada yang mau latihan bareng Tryout Seleksi OSN-K Informatika & Matematika Diskrit?',
          minsAgo: 84,
        },
        {
          user: 'fajar_nugroho',
          text: 'Gas Kevin! Soal nomor 5 tentang penukaran koin {1, 6, 9, 12} untuk target 18 itu contoh klasik kenapa algoritma Greedy bisa kalah dari Dynamic Programming.',
          minsAgo: 74,
        },
        {
          user: 'kevin_wijaya',
          text: 'Betul banget! Greedy mengambil 12 + 6 = 2 koin sih kebetulan optimal untuk 18, atau tunggu: untuk target 15 atau kombinasi tertentu Greedy bisa mengambil 12 + 1 + 1 + 1 (4 koin) padahal 9 + 6 cuma 2 koin!',
          minsAgo: 66,
        },
        {
          user: 'budi_santoso',
          text: 'Subtes Kombinatorika & Teori Bilangannya juga menantang, terutama soal prinsip inklusi-eksklusi dan sisa pembagian 2^100 mod 7 pakai pola siklus pangkat.',
          minsAgo: 49,
        },
      ],
    },
  ];

  let totalChatMessages = 0;
  for (const r of chatRoomsSpec) {
    for (const m of r.messages) {
      await prisma.globalChatMessage.create({
        data: {
          senderId: users[m.user].id,
          room: r.room,
          message: m.text,
          createdAt: minutesAgo(m.minsAgo),
        },
      });
      totalChatMessages++;
    }
  }
  console.log(
    `[Seed] Global Chat Rooms (GLOBAL, UTBK-SNBT, MATEMATIKA-SAINS, OSN-OLIMPIADE): ${totalChatMessages} pesan siap.`,
  );

  // =========================================================================
  // 7. USER NOTIFICATIONS (SELURUH URL VALID KE ROUTE FRONTEND)
  // =========================================================================
  const notifSpecs = [
    // Admin notifications
    {
      user: 'admin',
      title: '14 Kursus SMA/UTBK & 6 Paket Tryout Aktif',
      message:
        'Seluruh katalog materi SMA, simulasi UTBK-SNBT, Ujian Mandiri PTN, OSN, dan papan peringkat telah tersinkronisasi.',
      type: NotificationType.SYSTEM,
      url: '/admin',
      isRead: false,
    },
    {
      user: 'admin',
      title: 'Top-Up Baru: Sultan Pack 1200 Koin',
      message:
        'Kevin Wijaya telah menyelesaikan pembayaran Rp 249.000 melalui BCA Virtual Account.',
      type: NotificationType.TRANSACTION,
      url: '/admin',
      isRead: false,
    },
    {
      user: 'admin',
      title: 'Diskusi Bounty 40 Koin di Forum OSN',
      message:
        'Kevin Wijaya membuka diskusi baru mengenai karakteristik soal Binary Search on the Answer.',
      type: NotificationType.DISCUSSION,
      url: '/community',
      isRead: false,
    },
    {
      user: 'admin',
      title: 'Partisipasi Tryout Akbar UTBK-SNBT #1 Meningkat',
      message:
        'Sebanyak 10 peserta telah menyelesaikan evaluasi pada paket Tryout Akbar UTBK-SNBT 2026 #1 minggu ini.',
      type: NotificationType.ANNOUNCEMENT,
      url: '/learn?tab=leaderboard',
      isRead: true,
    },
    // Budi notifications
    {
      user: 'budi_santoso',
      title: 'Balasan Baru di Diskusi Penalaran Umum',
      message:
        'Siti Rahmawati membalas pertanyaanmu tentang perbedaan kontraposisi, invers, dan Hukum De Morgan.',
      type: NotificationType.DISCUSSION,
      url: '/community',
      isRead: false,
    },
    {
      user: 'budi_santoso',
      title: 'Evaluasi Tryout Akbar UTBK-SNBT #1 Tersedia',
      message:
        'Skor dan pembahasan lengkap per butir soal sudah dapat ditinjau. Cek posisimu di papan peringkat nasional.',
      type: NotificationType.TRYOUT,
      url: '/learn?tab=leaderboard',
      isRead: false,
    },
    {
      user: 'budi_santoso',
      title: 'Materi Baru: Matematika Tingkat Lanjut Kalkulus',
      message:
        'Pelajari limit fungsi, garis singgung turunan, optimasi nilai ekstrem, dan volume benda putar untuk Ujian Mandiri PTN.',
      type: NotificationType.COURSE,
      url: '/courses/matematika-lanjut-kalkulus-ptn',
      isRead: false,
    },
    {
      user: 'budi_santoso',
      title: 'Paket Tryout Fokus UTBK-SNBT #3 Dibuka Gratis',
      message:
        'Uji kesiapan kaidah EYD V, kriptografi bahasa panda PPU, dan Penalaran Matematika kontekstual sekarang.',
      type: NotificationType.ANNOUNCEMENT,
      url: '/learn?tab=tryouts',
      isRead: false,
    },
    {
      user: 'budi_santoso',
      title: 'Top-Up 500 Koin Berhasil Dikonfirmasi',
      message:
        'Pembayaran Pejuang Pack 500 Koin via QRIS telah berhasil dan saldo dompetmu sudah diperbarui.',
      type: NotificationType.TRANSACTION,
      url: '/wallet',
      isRead: true,
    },
    // Siti notifications
    {
      user: 'siti_rahma',
      title: 'Jawabanmu Terpilih Sebagai Best Answer',
      message:
        'Hana Kusuma menandai penjelasan tabel MRS Larutan Penyangga vs Hidrolisis milikmu sebagai Best Answer (+20 Koin).',
      type: NotificationType.DISCUSSION,
      url: '/community',
      isRead: false,
    },
    {
      user: 'siti_rahma',
      title: 'Peringkat #1 Leaderboard Tryout Akbar UTBK-SNBT #1',
      message:
        'Selamat! Kamu menempati peringkat pertama pada papan peringkat Tryout Akbar UTBK-SNBT 2026 #1.',
      type: NotificationType.TRYOUT,
      url: '/learn?tab=leaderboard',
      isRead: false,
    },
    {
      user: 'siti_rahma',
      title: 'Modul Biologi Respirasi Aerob & Genetika Siap Dipelajari',
      message:
        'Dilengkapi diagram alur glikolisis hingga kemiosmosis mitokondria untuk persiapan SIMAK UI dan TKA.',
      type: NotificationType.COURSE,
      url: '/courses/biologi-sel-metabolisme-genetika-sma',
      isRead: true,
    },
    // Kevin & Dimas notifications
    {
      user: 'kevin_wijaya',
      title: 'Modul OSN Informatika: Algoritma & Struktur Data',
      message:
        'Pelajari analisis kompleksitas Big-O, Binary Search on the Answer, Dijkstra, dan Dynamic Programming.',
      type: NotificationType.COURSE,
      url: '/courses/osn-informatika-algoritma-kompetitif',
      isRead: false,
    },
    {
      user: 'dimas_pratama',
      title: 'Simulasi Ujian Mandiri PTN Saintek Telah Dibuka',
      message:
        'Kerjakan latihan Matematika Tingkat Lanjut dan Fisika Mekanika-Listrik untuk persiapan UTUL UGM.',
      type: NotificationType.TRYOUT,
      url: '/learn?tab=tryouts',
      isRead: false,
    },
  ];

  for (const n of notifSpecs) {
    await prisma.userNotification.create({
      data: {
        recipientId: users[n.user].id,
        title: n.title,
        message: n.message,
        notificationType: n.type,
        targetUrl: n.url,
        isRead: n.isRead,
        readAt: n.isRead ? daysAgo(1) : null,
      },
    });
  }

  // Print final database row summary
  const summary = await Promise.all([
    prisma.user.count(),
    prisma.course.count(),
    prisma.courseModule.count(),
    prisma.lessonMaterial.count(),
    prisma.lessonContentBlock.count(),
    prisma.learningProgram.count(),
    prisma.tryoutPackage.count(),
    prisma.tryoutSubtest.count(),
    prisma.tryoutQuestion.count(),
    prisma.userTryoutAttempt.count(),
    prisma.discussionThread.count(),
    prisma.discussionReply.count(),
    prisma.globalChatMessage.count(),
    prisma.coinPackage.count(),
    prisma.membershipPlan.count(),
    prisma.coinTransaction.count(),
    prisma.topUpPayment.count(),
    prisma.userNotification.count(),
  ]);

  console.log('\nSINKRONISASI SEED DATABASE BELAJARKITA SELESAI');
  console.log('====================================================');
  console.log(`Users                : ${summary[0]}`);
  console.log(`Courses              : ${summary[1]}`);
  console.log(`Course Modules       : ${summary[2]}`);
  console.log(`Lesson Materials     : ${summary[3]}`);
  console.log(`Lesson Blocks        : ${summary[4]}`);
  console.log(`Learning Programs    : ${summary[5]}`);
  console.log(`Tryout Packages      : ${summary[6]}`);
  console.log(`Tryout Subtests      : ${summary[7]}`);
  console.log(`Tryout Questions     : ${summary[8]}`);
  console.log(`Tryout Attempts      : ${summary[9]}`);
  console.log(`Discussion Threads   : ${summary[10]}`);
  console.log(`Discussion Replies   : ${summary[11]}`);
  console.log(`Global Chat Messages : ${summary[12]}`);
  console.log(`Coin Packages        : ${summary[13]}`);
  console.log(`Membership Plans     : ${summary[14]}`);
  console.log(`Coin Transactions    : ${summary[15]}`);
  console.log(`Top-Up Payments      : ${summary[16]}`);
  console.log(`User Notifications   : ${summary[17]}`);
  console.log('====================================================');
}

main()
  .catch((err) => {
    console.error('[Seed] Gagal menjalankan seeding database:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
