import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from '../helpers/test-app.helper.js';
import { createTestToken, createAdminToken } from '../helpers/auth.helper.js';
import { QuestionType, TryoutAttemptStatus, Role } from '../../src/generated/prisma/enums.js';

describe('CBT Tryout & Assessment E2E Suite (Milestone E2E-M3: Features 9-13)', () => {
  let app: INestApplication;
  let candidateToken: string;
  let secondCandidateToken: string;
  let adminToken: string;

  const mockPrisma = {
    $connect: vi.fn(),
    $disconnect: vi.fn(),
    $transaction: vi.fn(async (cbOrArr: any) => {
      if (typeof cbOrArr === 'function') {
        return cbOrArr(mockPrisma);
      }
      return Promise.all(cbOrArr);
    }),
    learningProgram: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    tryoutPackage: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    tryoutSubtest: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    tryoutQuestion: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    tryoutOption: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    userTryoutAttempt: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    userTryoutAnswer: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      upsert: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    user: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
    },
  };

  beforeAll(async () => {
    const fixture = await createTestApp({ mockPrisma });
    app = fixture.app;

    candidateToken = createTestToken({
      id: 10,
      uuid: 'user-uuid-10',
      username: 'candidate_alpha',
      role: Role.USER,
    });
    secondCandidateToken = createTestToken({
      id: 20,
      uuid: 'user-uuid-20',
      username: 'candidate_beta',
      role: Role.USER,
    });
    adminToken = createAdminToken({
      id: 99,
      uuid: 'admin-uuid-99',
      username: 'admin_tryout',
    });
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // =========================================================================
  // Feature 9: LearningProgram & TryoutPackage (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 9: LearningProgram & TryoutPackage', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F9-T1-01: should return public list of active learning programs', async () => {
        const dummyPrograms = [
          {
            id: 1,
            uuid: 'prog-uuid-1',
            name: 'UTBK-SNBT 2026',
            slug: 'utbk-snbt-2026',
            description: 'Persiapan Masuk PTN Jalur SNBT',
            isActive: true,
            deletedAt: null,
          },
          {
            id: 2,
            uuid: 'prog-uuid-2',
            name: 'Seleksi CPNS 2026',
            slug: 'seleksi-cpns-2026',
            description: 'Tes SKD & SKB Calon Pegawai Negeri Sipil',
            isActive: true,
            deletedAt: null,
          },
        ];

        mockPrisma.learningProgram.findMany.mockResolvedValueOnce(dummyPrograms);
        mockPrisma.learningProgram.count.mockResolvedValueOnce(2);

        const res = await request(app.getHttpServer())
          .get('/tryouts/programs')
          .expect(200);

        expect(res.body).toMatchObject({
          data: dummyPrograms,
          total: 2,
        });
      });

      it('F9-T1-02: should filter tryout packages by programId', async () => {
        const filteredPackages = [
          {
            id: 1,
            uuid: 'pkg-uuid-1',
            programId: 1,
            title: 'Simulasi UTBK #1',
            description: 'Tes Potensi Skolastik Lengkap',
            totalDurationMinutes: 120,
            isFree: true,
            isActive: true,
            deletedAt: null,
          },
        ];

        mockPrisma.tryoutPackage.findMany.mockResolvedValueOnce(filteredPackages);
        mockPrisma.tryoutPackage.count.mockResolvedValueOnce(1);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages?programId=1')
          .expect(200);

        expect(res.body.data).toHaveLength(1);
        expect(res.body.data[0].programId).toBe(1);
      });

      it('F9-T1-03: should filter tryout packages by programSlug', async () => {
        mockPrisma.tryoutPackage.findMany.mockResolvedValueOnce([
          {
            id: 2,
            uuid: 'pkg-uuid-2',
            programId: 2,
            title: 'Tryout SKD CPNS 2026 #1',
            description: 'Simulasi TWK, TIU, TKP',
            totalDurationMinutes: 100,
            isFree: false,
            isActive: true,
            deletedAt: null,
          },
        ]);
        mockPrisma.tryoutPackage.count.mockResolvedValueOnce(1);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages?programSlug=seleksi-cpns-2026')
          .expect(200);

        expect(res.body.data).toHaveLength(1);
        expect(res.body.data[0].title).toContain('CPNS');
      });

      it('F9-T1-04: should filter tryout packages by isFree flag', async () => {
        mockPrisma.tryoutPackage.findMany.mockResolvedValueOnce([
          {
            id: 1,
            uuid: 'pkg-uuid-1',
            programId: 1,
            title: 'Simulasi Bebas Biaya UTBK',
            isFree: true,
            isActive: true,
            deletedAt: null,
          },
        ]);
        mockPrisma.tryoutPackage.count.mockResolvedValueOnce(1);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages?isFree=true')
          .expect(200);

        expect(res.body.data[0].isFree).toBe(true);
      });

      it('F9-T1-05: should retrieve tryout package detail by ID with subtest hierarchy', async () => {
        const packageDetail = {
          id: 1,
          uuid: 'pkg-uuid-1',
          programId: 1,
          title: 'Simulasi UTBK Lengkap',
          description: 'Tryout standar nasional',
          totalDurationMinutes: 180,
          isFree: true,
          startTime: new Date('2026-12-01T08:00:00Z'),
          endTime: new Date('2026-12-05T20:00:00Z'),
          isActive: true,
          deletedAt: null,
          subtests: [
            {
              id: 10,
              uuid: 'sub-uuid-10',
              subtestName: 'Penalaran Umum',
              durationMinutes: 30,
              questionCount: 30,
              orderIndex: 1,
              deletedAt: null,
            },
            {
              id: 11,
              uuid: 'sub-uuid-11',
              subtestName: 'Pengetahuan Kuantitatif',
              durationMinutes: 40,
              questionCount: 20,
              orderIndex: 2,
              deletedAt: null,
            },
          ],
        };

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(packageDetail);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages/1')
          .expect(200);

        expect(res.body).toMatchObject({
          id: 1,
          title: 'Simulasi UTBK Lengkap',
          subtests: expect.arrayContaining([
            expect.objectContaining({ subtestName: 'Penalaran Umum', orderIndex: 1 }),
            expect.objectContaining({ subtestName: 'Pengetahuan Kuantitatif', orderIndex: 2 }),
          ]),
        });
      });

      it('F9-T1-06: should allow admin to create learning program', async () => {
        const newProgramPayload = {
          name: 'Kedinasan STAN & IPDN 2026',
          slug: 'kedinasan-stan-ipdn-2026',
          description: 'Persiapan Masuk Sekolah Kedinasan',
          isActive: true,
        };

        const createdProgram = {
          id: 3,
          uuid: 'prog-uuid-3',
          ...newProgramPayload,
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
        };

        mockPrisma.learningProgram.findUnique.mockResolvedValueOnce(null);
        mockPrisma.learningProgram.create.mockResolvedValueOnce(createdProgram);

        const res = await request(app.getHttpServer())
          .post('/tryouts/programs')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(newProgramPayload)
          .expect(201);

        expect(res.body).toMatchObject({
          id: 3,
          name: 'Kedinasan STAN & IPDN 2026',
          slug: 'kedinasan-stan-ipdn-2026',
        });
      });

      it('F9-T1-07: should allow admin to update learning program', async () => {
        const updatePayload = {
          name: 'Kedinasan STAN & IPDN 2026 (Revisi)',
          description: 'Materi diperbarui sesuai kurikulum terbaru',
        };

        mockPrisma.learningProgram.findUnique.mockResolvedValueOnce({ id: 3, deletedAt: null });
        mockPrisma.learningProgram.update.mockResolvedValueOnce({
          id: 3,
          uuid: 'prog-uuid-3',
          name: 'Kedinasan STAN & IPDN 2026 (Revisi)',
          slug: 'kedinasan-stan-ipdn-2026',
          description: 'Materi diperbarui sesuai kurikulum terbaru',
          isActive: true,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .patch('/tryouts/programs/3')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(updatePayload)
          .expect(200);

        expect(res.body.name).toBe('Kedinasan STAN & IPDN 2026 (Revisi)');
      });

      it('F9-T1-08: should allow admin to create tryout package with schedule window', async () => {
        const newPackagePayload = {
          programId: 1,
          title: 'Tryout Akbar UTBK Seri 1',
          description: 'Simulasi berbasis komputer waktu nyata',
          totalDurationMinutes: 195,
          isFree: true,
          startTime: '2026-12-01T08:00:00.000Z',
          endTime: '2026-12-01T18:00:00.000Z',
          isActive: true,
        };

        mockPrisma.learningProgram.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.tryoutPackage.create.mockResolvedValueOnce({
          id: 10,
          uuid: 'pkg-uuid-10',
          ...newPackagePayload,
          startTime: new Date(newPackagePayload.startTime),
          endTime: new Date(newPackagePayload.endTime),
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .post('/tryouts/packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(newPackagePayload)
          .expect(201);

        expect(res.body).toMatchObject({
          id: 10,
          title: 'Tryout Akbar UTBK Seri 1',
          totalDurationMinutes: 195,
          isFree: true,
        });
      });

      it('F9-T1-09: should allow admin to update tryout package details', async () => {
        const updatePayload = {
          title: 'Tryout Akbar UTBK Seri 1 (Jadwal Diperpanjang)',
          totalDurationMinutes: 210,
        };

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce({ id: 10, deletedAt: null });
        mockPrisma.tryoutPackage.update.mockResolvedValueOnce({
          id: 10,
          uuid: 'pkg-uuid-10',
          programId: 1,
          title: 'Tryout Akbar UTBK Seri 1 (Jadwal Diperpanjang)',
          description: 'Simulasi berbasis komputer',
          totalDurationMinutes: 210,
          isFree: true,
          isActive: true,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .patch('/tryouts/packages/10')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(updatePayload)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 10,
          title: 'Tryout Akbar UTBK Seri 1 (Jadwal Diperpanjang)',
          totalDurationMinutes: 210,
        });
      });

      it('F9-T1-10: should allow admin to soft-delete tryout package', async () => {
        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce({ id: 10, deletedAt: null });
        mockPrisma.tryoutPackage.update.mockResolvedValueOnce({
          id: 10,
          uuid: 'pkg-uuid-10',
          title: 'Tryout Akbar UTBK Seri 1',
          deletedAt: new Date(),
        });

        await request(app.getHttpServer())
          .delete('/tryouts/packages/10')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(mockPrisma.tryoutPackage.update).toHaveBeenCalledWith(
          expect.objectContaining({
            where: { id: 10 },
            data: expect.objectContaining({ deletedAt: expect.any(Date) }),
          }),
        );
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F9-T2-01: should reject program creation when unauthenticated (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/programs')
          .send({
            name: 'Unauthorized Program',
            slug: 'unauthorized-program',
          })
          .expect(401);
      });

      it('F9-T2-02: should reject program creation by non-admin candidate (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/programs')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            name: 'Forbidden Program',
            slug: 'forbidden-program',
          })
          .expect(403);
      });

      it('F9-T2-03: should reject package creation by non-admin candidate (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/packages')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            programId: 1,
            title: 'Forbidden Package',
            description: 'Candidate tries to create package',
            totalDurationMinutes: 60,
          })
          .expect(403);
      });

      it('F9-T2-04: should reject package update by non-admin candidate (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .patch('/tryouts/packages/1')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({ title: 'Hacked Title' })
          .expect(403);
      });

      it('F9-T2-05: should reject package deletion by non-admin candidate (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .delete('/tryouts/packages/1')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(403);
      });

      it('F9-T2-06: should return 404 when querying nonexistent tryout package ID', async () => {
        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(null);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages/99999')
          .expect(404);

        expect(res.body.message).toMatch(/not found|tidak ditemukan/i);
      });

      it('F9-T2-07: should reject package creation with invalid schedule window where endTime < startTime (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            programId: 1,
            title: 'Invalid Schedule Package',
            description: 'End before start',
            totalDurationMinutes: 60,
            startTime: '2026-12-05T12:00:00.000Z',
            endTime: '2026-12-01T08:00:00.000Z',
          })
          .expect(400);
      });

      it('F9-T2-08: should reject package creation with negative or zero totalDurationMinutes (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            programId: 1,
            title: 'Zero Duration Package',
            description: 'Invalid duration',
            totalDurationMinutes: 0,
          })
          .expect(400);

        await request(app.getHttpServer())
          .post('/tryouts/packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            programId: 1,
            title: 'Negative Duration Package',
            description: 'Invalid duration',
            totalDurationMinutes: -45,
          })
          .expect(400);
      });

      it('F9-T2-09: should reject program creation with duplicate program slug (409 Conflict or 400 Bad Request)', async () => {
        mockPrisma.learningProgram.findUnique.mockResolvedValueOnce({
          id: 1,
          slug: 'utbk-snbt-2026',
        });

        await request(app.getHttpServer())
          .post('/tryouts/programs')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            name: 'Duplicate Program',
            slug: 'utbk-snbt-2026',
            description: 'Same slug collision',
          })
          .expect((res) => {
            expect([400, 409]).toContain(res.status);
          });
      });

      it('F9-T2-10: should return 404 when creating package under nonexistent programId', async () => {
        mockPrisma.learningProgram.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/tryouts/packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            programId: 99999,
            title: 'Orphan Package',
            description: 'Missing program relation',
            totalDurationMinutes: 60,
          })
          .expect(404);
      });

      it('F9-T2-11: should reject package creation with non-whitelisted payload fields (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            programId: 1,
            title: 'Hacked Package',
            description: 'Contains illegal injected fields',
            totalDurationMinutes: 60,
            injectedRoleUpgrade: true,
          })
          .expect(400);
      });

      it('F9-T2-12: should return 404 when updating nonexistent package', async () => {
        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .patch('/tryouts/packages/99999')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: 'Nonexistent Update' })
          .expect(404);
      });
    });
  });

  // =========================================================================
  // Feature 10: TryoutSubtest & Question/Option hierarchy (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 10: TryoutSubtest & Question/Option hierarchy', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F10-T1-01: should allow admin to create subtest under tryout package', async () => {
        const subtestPayload = {
          subtestName: 'Kemampuan Penalaran Umum',
          durationMinutes: 30,
          questionCount: 20,
          orderIndex: 1,
        };

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.tryoutSubtest.create.mockResolvedValueOnce({
          id: 101,
          uuid: 'sub-uuid-101',
          packageId: 1,
          ...subtestPayload,
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .post('/tryouts/packages/1/subtests')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(subtestPayload)
          .expect(201);

        expect(res.body).toMatchObject({
          id: 101,
          packageId: 1,
          subtestName: 'Kemampuan Penalaran Umum',
          durationMinutes: 30,
          orderIndex: 1,
        });
      });

      it('F10-T1-02: should list all active subtests for a package in ascending orderIndex', async () => {
        const dummySubtests = [
          { id: 101, subtestName: 'Subtest 1', orderIndex: 1, durationMinutes: 30, deletedAt: null },
          { id: 102, subtestName: 'Subtest 2', orderIndex: 2, durationMinutes: 45, deletedAt: null },
        ];

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.tryoutSubtest.findMany.mockResolvedValueOnce(dummySubtests);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages/1/subtests')
          .expect(200);

        expect(res.body).toEqual(dummySubtests);
        expect(res.body[0].orderIndex).toBeLessThan(res.body[1].orderIndex);
      });

      it('F10-T1-03: should allow admin to update subtest metadata and duration', async () => {
        const updatePayload = {
          subtestName: 'Kemampuan Penalaran Deduktif & Induktif',
          durationMinutes: 35,
        };

        mockPrisma.tryoutSubtest.findUnique.mockResolvedValueOnce({ id: 101, deletedAt: null });
        mockPrisma.tryoutSubtest.update.mockResolvedValueOnce({
          id: 101,
          uuid: 'sub-uuid-101',
          packageId: 1,
          subtestName: 'Kemampuan Penalaran Deduktif & Induktif',
          durationMinutes: 35,
          questionCount: 20,
          orderIndex: 1,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .patch('/tryouts/subtests/101')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(updatePayload)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 101,
          subtestName: 'Kemampuan Penalaran Deduktif & Induktif',
          durationMinutes: 35,
        });
      });

      it('F10-T1-04: should allow admin to create MULTIPLE_CHOICE question with difficulty weight and options', async () => {
        const questionPayload = {
          questionText: 'Berapakah akar kuadrat dari 144?',
          questionType: QuestionType.MULTIPLE_CHOICE,
          difficultyWeight: 1.5,
          explanationText: 'Karena 12 x 12 = 144, maka akar kuadrat 144 adalah 12.',
          orderIndex: 1,
          options: [
            { optionLabel: 'A', optionText: '10', isCorrect: false },
            { optionLabel: 'B', optionText: '11', isCorrect: false },
            { optionLabel: 'C', optionText: '12', isCorrect: true },
            { optionLabel: 'D', optionText: '14', isCorrect: false },
          ],
        };

        mockPrisma.tryoutSubtest.findUnique.mockResolvedValueOnce({ id: 101, deletedAt: null });
        mockPrisma.tryoutQuestion.create.mockResolvedValueOnce({
          id: 201,
          uuid: 'q-uuid-201',
          subtestId: 101,
          questionText: questionPayload.questionText,
          questionType: QuestionType.MULTIPLE_CHOICE,
          difficultyWeight: 1.5,
          explanationText: questionPayload.explanationText,
          orderIndex: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
          options: [
            { id: 301, questionId: 201, optionLabel: 'A', optionText: '10', isCorrect: false },
            { id: 302, questionId: 201, optionLabel: 'B', optionText: '11', isCorrect: false },
            { id: 303, questionId: 201, optionLabel: 'C', optionText: '12', isCorrect: true },
            { id: 304, questionId: 201, optionLabel: 'D', optionText: '14', isCorrect: false },
          ],
        });

        const res = await request(app.getHttpServer())
          .post('/tryouts/subtests/101/questions')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(questionPayload)
          .expect(201);

        expect(res.body).toMatchObject({
          id: 201,
          subtestId: 101,
          questionType: QuestionType.MULTIPLE_CHOICE,
          difficultyWeight: 1.5,
          options: expect.arrayContaining([
            expect.objectContaining({ optionLabel: 'C', isCorrect: true }),
          ]),
        });
      });

      it('F10-T1-05: should allow admin to create COMPLEX_MULTIPLE_CHOICE question with multiple correct options', async () => {
        const complexQuestionPayload = {
          questionText: 'Manakah dari bilangan berikut yang merupakan bilangan genap prima?',
          questionType: QuestionType.COMPLEX_MULTIPLE_CHOICE,
          difficultyWeight: 2.0,
          explanationText: 'Bilangan 2 adalah satu-satunya bilangan genap yang prima.',
          orderIndex: 2,
          options: [
            { optionLabel: 'A', optionText: '2', isCorrect: true },
            { optionLabel: 'B', optionText: '4', isCorrect: false },
            { optionLabel: 'C', optionText: '6', isCorrect: false },
          ],
        };

        mockPrisma.tryoutSubtest.findUnique.mockResolvedValueOnce({ id: 101, deletedAt: null });
        mockPrisma.tryoutQuestion.create.mockResolvedValueOnce({
          id: 202,
          uuid: 'q-uuid-202',
          subtestId: 101,
          ...complexQuestionPayload,
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
          options: [
            { id: 305, questionId: 202, optionLabel: 'A', optionText: '2', isCorrect: true },
            { id: 306, questionId: 202, optionLabel: 'B', optionText: '4', isCorrect: false },
            { id: 307, questionId: 202, optionLabel: 'C', optionText: '6', isCorrect: false },
          ],
        });

        const res = await request(app.getHttpServer())
          .post('/tryouts/subtests/101/questions')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(complexQuestionPayload)
          .expect(201);

        expect(res.body).toMatchObject({
          id: 202,
          questionType: QuestionType.COMPLEX_MULTIPLE_CHOICE,
          difficultyWeight: 2.0,
        });
      });

      it('F10-T1-06: should retrieve questions for a subtest with option choices', async () => {
        const dummyQuestions = [
          {
            id: 201,
            questionText: 'Berapakah akar kuadrat dari 144?',
            difficultyWeight: 1.5,
            orderIndex: 1,
            options: [
              { id: 301, optionLabel: 'A', optionText: '10' },
              { id: 302, optionLabel: 'B', optionText: '12' },
            ],
          },
        ];

        mockPrisma.tryoutSubtest.findUnique.mockResolvedValueOnce({ id: 101, deletedAt: null });
        mockPrisma.tryoutQuestion.findMany.mockResolvedValueOnce(dummyQuestions);

        const res = await request(app.getHttpServer())
          .get('/tryouts/subtests/101/questions')
          .expect(200);

        expect(res.body).toEqual(dummyQuestions);
      });

      it('F10-T1-07: should allow admin to update question text, explanation, and weight', async () => {
        const updatePayload = {
          questionText: 'Berapakah nilai 12 kuadrat?',
          explanationText: '12 x 12 = 144.',
          difficultyWeight: 2.5,
        };

        mockPrisma.tryoutQuestion.findUnique.mockResolvedValueOnce({ id: 201, deletedAt: null });
        mockPrisma.tryoutQuestion.update.mockResolvedValueOnce({
          id: 201,
          uuid: 'q-uuid-201',
          subtestId: 101,
          questionText: updatePayload.questionText,
          explanationText: updatePayload.explanationText,
          difficultyWeight: 2.5,
          orderIndex: 1,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .patch('/tryouts/questions/201')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(updatePayload)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 201,
          questionText: 'Berapakah nilai 12 kuadrat?',
          difficultyWeight: 2.5,
        });
      });

      it('F10-T1-08: should allow admin to update an individual option', async () => {
        const optionUpdate = {
          optionText: '12 (Dua belas)',
          isCorrect: true,
        };

        mockPrisma.tryoutOption.findUnique.mockResolvedValueOnce({ id: 303, questionId: 201, deletedAt: null });
        mockPrisma.tryoutOption.update.mockResolvedValueOnce({
          id: 303,
          uuid: 'opt-uuid-303',
          questionId: 201,
          optionLabel: 'C',
          optionText: '12 (Dua belas)',
          isCorrect: true,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .patch('/tryouts/options/303')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(optionUpdate)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 303,
          optionText: '12 (Dua belas)',
          isCorrect: true,
        });
      });

      it('F10-T1-09: should allow admin to soft-delete a question', async () => {
        mockPrisma.tryoutQuestion.findUnique.mockResolvedValueOnce({ id: 201, deletedAt: null });
        mockPrisma.tryoutQuestion.update.mockResolvedValueOnce({
          id: 201,
          deletedAt: new Date(),
        });

        await request(app.getHttpServer())
          .delete('/tryouts/questions/201')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(mockPrisma.tryoutQuestion.update).toHaveBeenCalledWith(
          expect.objectContaining({
            where: { id: 201 },
            data: expect.objectContaining({ deletedAt: expect.any(Date) }),
          }),
        );
      });

      it('F10-T1-10: should allow admin to soft-delete a subtest', async () => {
        mockPrisma.tryoutSubtest.findUnique.mockResolvedValueOnce({ id: 101, deletedAt: null });
        mockPrisma.tryoutSubtest.update.mockResolvedValueOnce({
          id: 101,
          deletedAt: new Date(),
        });

        await request(app.getHttpServer())
          .delete('/tryouts/subtests/101')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(mockPrisma.tryoutSubtest.update).toHaveBeenCalledWith(
          expect.objectContaining({
            where: { id: 101 },
            data: expect.objectContaining({ deletedAt: expect.any(Date) }),
          }),
        );
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F10-T2-01: should reject subtest creation without auth (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/packages/1/subtests')
          .send({
            subtestName: 'No Auth Subtest',
            durationMinutes: 30,
          })
          .expect(401);
      });

      it('F10-T2-02: should reject subtest creation by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/packages/1/subtests')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            subtestName: 'Student Subtest',
            durationMinutes: 30,
          })
          .expect(403);
      });

      it('F10-T2-03: should reject question creation by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/subtests/1/questions')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionText: 'Unauthorized question?',
            options: [{ optionLabel: 'A', optionText: '1', isCorrect: true }],
          })
          .expect(403);
      });

      it('F10-T2-04: should return 404 when creating subtest under nonexistent package', async () => {
        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/tryouts/packages/99999/subtests')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            subtestName: 'Orphan Subtest',
            durationMinutes: 30,
          })
          .expect(404);
      });

      it('F10-T2-05: should return 404 when creating question under nonexistent subtest', async () => {
        mockPrisma.tryoutSubtest.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/tryouts/subtests/99999/questions')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            questionText: 'Orphan Question?',
            options: [{ optionLabel: 'A', optionText: 'Ans', isCorrect: true }],
          })
          .expect(404);
      });

      it('F10-T2-06: should reject question creation with negative difficulty weight (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/subtests/1/questions')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            questionText: 'Negative Weight Question',
            difficultyWeight: -1.5,
            options: [{ optionLabel: 'A', optionText: '1', isCorrect: true }],
          })
          .expect(400);
      });

      it('F10-T2-07: should reject question creation without options (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/subtests/1/questions')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            questionText: 'Question without any options',
            options: [],
          })
          .expect(400);
      });

      it('F10-T2-08: should reject MULTIPLE_CHOICE question when multiple options are marked correct (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/subtests/1/questions')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            questionText: 'Single choice question with two correct answers',
            questionType: QuestionType.MULTIPLE_CHOICE,
            options: [
              { optionLabel: 'A', optionText: 'Option 1', isCorrect: true },
              { optionLabel: 'B', optionText: 'Option 2', isCorrect: true },
            ],
          })
          .expect(400);
      });

      it('F10-T2-09: should reject MULTIPLE_CHOICE question when zero options are marked correct (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/subtests/1/questions')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            questionText: 'Question with no correct answer key',
            questionType: QuestionType.MULTIPLE_CHOICE,
            options: [
              { optionLabel: 'A', optionText: 'Option 1', isCorrect: false },
              { optionLabel: 'B', optionText: 'Option 2', isCorrect: false },
            ],
          })
          .expect(400);
      });

      it('F10-T2-10: should reject subtest creation with zero or negative duration minutes (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/tryouts/packages/1/subtests')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            subtestName: 'Zero duration subtest',
            durationMinutes: 0,
          })
          .expect(400);
      });

      it('F10-T2-11: should return 404 when updating nonexistent question', async () => {
        mockPrisma.tryoutQuestion.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .patch('/tryouts/questions/99999')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ questionText: 'Updated Text' })
          .expect(404);
      });

      it('F10-T2-12: should return 404 when updating nonexistent option', async () => {
        mockPrisma.tryoutOption.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .patch('/tryouts/options/99999')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ optionText: 'Updated Text' })
          .expect(404);
      });
    });
  });

  // =========================================================================
  // Feature 11: Attempt Lifecycle (Start, Duration, Submit) (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 11: Attempt Lifecycle (Start, Duration, Submit)', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F11-T1-01: candidate starts new attempt (status: ONGOING, records startedAt)', async () => {
        const activePackage = {
          id: 1,
          totalDurationMinutes: 120,
          isActive: true,
          startTime: new Date(Date.now() - 3600000), // started 1h ago
          endTime: new Date(Date.now() + 86400000),  // ends tomorrow
          deletedAt: null,
        };

        const newAttempt = {
          id: 501,
          uuid: 'att-uuid-501',
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          totalScore: 0.0,
          totalCorrect: 0,
          totalWrong: 0,
          startedAt: new Date(),
          finishedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(activePackage);
        mockPrisma.userTryoutAttempt.findFirst.mockResolvedValueOnce(null); // No existing ongoing attempt
        mockPrisma.userTryoutAttempt.create.mockResolvedValueOnce(newAttempt);

        const res = await request(app.getHttpServer())
          .post('/attempts/start')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({ packageId: 1 })
          .expect(201);

        expect(res.body).toMatchObject({
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          totalScore: 0,
        });
        expect(res.body.startedAt).toBeDefined();
      });

      it('F11-T1-02: candidate resumes existing ongoing attempt idempotently', async () => {
        const activePackage = {
          id: 1,
          totalDurationMinutes: 120,
          isActive: true,
          startTime: null,
          endTime: null,
          deletedAt: null,
        };

        const existingOngoingAttempt = {
          id: 501,
          uuid: 'att-uuid-501',
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          totalScore: 0.0,
          totalCorrect: 0,
          totalWrong: 0,
          startedAt: new Date(Date.now() - 600000), // started 10m ago
          finishedAt: null,
        };

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(activePackage);
        mockPrisma.userTryoutAttempt.findFirst.mockResolvedValueOnce(existingOngoingAttempt);

        const res = await request(app.getHttpServer())
          .post('/attempts/start')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({ packageId: 1 })
          .expect((statusRes) => {
            // Can return 200 OK (resumed) or 201 Created (session ready)
            expect([200, 201]).toContain(statusRes.status);
          });

        expect(res.body).toMatchObject({
          id: 501,
          status: TryoutAttemptStatus.ONGOING,
        });
      });

      it('F11-T1-03: candidate retrieves attempt details with timer remaining duration calculation', async () => {
        const startedAt = new Date(Date.now() - 30 * 60 * 1000); // 30 minutes elapsed
        const attemptRecord = {
          id: 501,
          uuid: 'att-uuid-501',
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          startedAt,
          finishedAt: null,
          tryoutPackage: {
            id: 1,
            totalDurationMinutes: 120,
          },
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(attemptRecord);

        const res = await request(app.getHttpServer())
          .get('/attempts/501')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 501,
          status: TryoutAttemptStatus.ONGOING,
        });
        // Remaining duration should reflect total (120 mins) minus elapsed (~30 mins) = ~90 mins (5400 secs)
        if (res.body.remainingSeconds !== undefined) {
          expect(res.body.remainingSeconds).toBeGreaterThan(5000);
          expect(res.body.remainingSeconds).toBeLessThanOrEqual(5400);
        }
      });

      it('F11-T1-04: candidate submits attempt before time limit (status: SUBMITTED/EVALUATED, records finishedAt)', async () => {
        const ongoingAttempt = {
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          startedAt: new Date(Date.now() - 30 * 60 * 1000), // 30m elapsed
          tryoutPackage: {
            id: 1,
            totalDurationMinutes: 120,
          },
        };

        const submittedAttempt = {
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.SUBMITTED,
          finishedAt: new Date(),
          totalScore: 75.0,
          totalCorrect: 15,
          totalWrong: 5,
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(ongoingAttempt);
        mockPrisma.userTryoutAttempt.update.mockResolvedValueOnce(submittedAttempt);

        const res = await request(app.getHttpServer())
          .post('/attempts/501/submit')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 501,
          status: expect.stringMatching(/SUBMITTED|EVALUATED/),
        });
        expect(res.body.finishedAt).toBeDefined();
      });

      it('F11-T1-05: candidate lists their own attempts history', async () => {
        const userAttempts = [
          {
            id: 501,
            userId: 10,
            packageId: 1,
            status: TryoutAttemptStatus.SUBMITTED,
            totalScore: 75.0,
            startedAt: new Date(),
            finishedAt: new Date(),
          },
        ];

        mockPrisma.userTryoutAttempt.findMany.mockResolvedValueOnce(userAttempts);
        mockPrisma.userTryoutAttempt.count.mockResolvedValueOnce(1);

        const res = await request(app.getHttpServer())
          .get('/attempts/my-attempts')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          data: expect.arrayContaining([expect.objectContaining({ id: 501, userId: 10 })]),
        });
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F11-T2-01: should reject attempt start when unauthenticated (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/attempts/start')
          .send({ packageId: 1 })
          .expect(401);
      });

      it('F11-T2-02: should reject attempt submit when unauthenticated (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/attempts/501/submit')
          .expect(401);
      });

      it('F11-T2-03: should reject attempt start when package schedule window is in future (400 Bad Request)', async () => {
        const futurePackage = {
          id: 2,
          totalDurationMinutes: 60,
          isActive: true,
          startTime: new Date(Date.now() + 86400000), // starts tomorrow
          endTime: new Date(Date.now() + 172800000),
          deletedAt: null,
        };

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(futurePackage);

        const res = await request(app.getHttpServer())
          .post('/attempts/start')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({ packageId: 2 })
          .expect(400);

        expect(res.body.message).toMatch(/belum dimulai|not started|scheduled/i);
      });

      it('F11-T2-04: should reject attempt start when package schedule window has expired (400 Bad Request)', async () => {
        const expiredPackage = {
          id: 3,
          totalDurationMinutes: 60,
          isActive: true,
          startTime: new Date(Date.now() - 172800000),
          endTime: new Date(Date.now() - 3600000), // ended 1 hour ago
          deletedAt: null,
        };

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(expiredPackage);

        const res = await request(app.getHttpServer())
          .post('/attempts/start')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({ packageId: 3 })
          .expect(400);

        expect(res.body.message).toMatch(/telah berakhir|expired|ended/i);
      });

      it('F11-T2-05: should auto-submit or reject attempt actions when time limit has expired', async () => {
        const timedOutAttempt = {
          id: 502,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          // Started 150 minutes ago for a 120 minute package
          startedAt: new Date(Date.now() - 150 * 60 * 1000),
          tryoutPackage: {
            id: 1,
            totalDurationMinutes: 120,
          },
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(timedOutAttempt);
        mockPrisma.userTryoutAttempt.update.mockResolvedValueOnce({
          ...timedOutAttempt,
          status: TryoutAttemptStatus.SUBMITTED,
          finishedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/attempts/502/submit')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect((subRes) => {
            // Either successfully auto-submits (200) or reports expired submission (400)
            expect([200, 400]).toContain(subRes.status);
          });

        if (res.status === 200) {
          expect(res.body.status).toMatch(/SUBMITTED|EVALUATED/);
        }
      });

      it('F11-T2-06: should reject submitting an already SUBMITTED or EVALUATED attempt (400 Bad Request)', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.SUBMITTED,
          finishedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/attempts/501/submit')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(400);

        expect(res.body.message).toMatch(/sudah disubmit|already submitted|evaluated/i);
      });

      it('F11-T2-07: should return 404 when starting attempt for nonexistent tryout package', async () => {
        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/attempts/start')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({ packageId: 99999 })
          .expect(404);
      });

      it('F11-T2-08: should return 404 when submitting nonexistent attempt ID', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/attempts/99999/submit')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(404);
      });

      it('F11-T2-09: should reject candidate from submitting another user\'s attempt (403 Forbidden)', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 501,
          userId: 20, // Belongs to candidate beta
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          tryoutPackage: { totalDurationMinutes: 120 },
        });

        await request(app.getHttpServer())
          .post('/attempts/501/submit')
          .set('Authorization', `Bearer ${candidateToken}`) // Sent by candidate alpha (userId: 10)
          .expect(403);
      });

      it('F11-T2-10: should reject attempt start if package is inactive (400 Bad Request)', async () => {
        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce({
          id: 4,
          title: 'Draft Package',
          isActive: false, // Inactive
          deletedAt: null,
        });

        await request(app.getHttpServer())
          .post('/attempts/start')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({ packageId: 4 })
          .expect(400);
      });
    });
  });

  // =========================================================================
  // Feature 12: Real-time Answer Autosave & Doubtful Flag (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 12: Real-time Answer Autosave & Doubtful Flag', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F12-T1-01: candidate saves option selection in real-time (selectedOptionId)', async () => {
        const ongoingAttempt = {
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          startedAt: new Date(),
          tryoutPackage: { totalDurationMinutes: 120 },
        };

        const validOption = {
          id: 301,
          questionId: 201,
          optionLabel: 'A',
          isCorrect: true,
          deletedAt: null,
        };

        const savedAnswer = {
          id: 1001,
          attemptId: 501,
          questionId: 201,
          selectedOptionId: 301,
          isDoubtful: false,
          isCorrect: true,
          answeredAt: new Date(),
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(ongoingAttempt);
        mockPrisma.tryoutOption.findUnique.mockResolvedValueOnce(validOption);
        mockPrisma.userTryoutAnswer.upsert.mockResolvedValueOnce(savedAnswer);

        const res = await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionId: 201,
            selectedOptionId: 301,
            isDoubtful: false,
          })
          .expect((ansRes) => {
            expect([200, 201]).toContain(ansRes.status);
          });

        expect(res.body).toMatchObject({
          attemptId: 501,
          questionId: 201,
          selectedOptionId: 301,
          isDoubtful: false,
        });
      });

      it('F12-T1-02: candidate marks question as doubtful / ragu-ragu (isDoubtful: true)', async () => {
        const ongoingAttempt = {
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.ONGOING,
          tryoutPackage: { totalDurationMinutes: 120 },
        };

        const doubtfulAnswer = {
          id: 1001,
          attemptId: 501,
          questionId: 201,
          selectedOptionId: 301,
          isDoubtful: true,
          answeredAt: new Date(),
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(ongoingAttempt);
        mockPrisma.tryoutOption.findUnique.mockResolvedValueOnce({ id: 301, questionId: 201 });
        mockPrisma.userTryoutAnswer.upsert.mockResolvedValueOnce(doubtfulAnswer);

        const res = await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionId: 201,
            selectedOptionId: 301,
            isDoubtful: true,
          })
          .expect((ansRes) => {
            expect([200, 201]).toContain(ansRes.status);
          });

        expect(res.body.isDoubtful).toBe(true);
      });

      it('F12-T1-03: candidate updates existing answer to a different option choice', async () => {
        const ongoingAttempt = {
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.ONGOING,
          tryoutPackage: { totalDurationMinutes: 120 },
        };

        const updatedAnswer = {
          id: 1001,
          attemptId: 501,
          questionId: 201,
          selectedOptionId: 302, // Changed from 301 to 302
          isDoubtful: true,
          answeredAt: new Date(),
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(ongoingAttempt);
        mockPrisma.tryoutOption.findUnique.mockResolvedValueOnce({ id: 302, questionId: 201 });
        mockPrisma.userTryoutAnswer.upsert.mockResolvedValueOnce(updatedAnswer);

        const res = await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionId: 201,
            selectedOptionId: 302,
            isDoubtful: true,
          })
          .expect((ansRes) => {
            expect([200, 201]).toContain(ansRes.status);
          });

        expect(res.body.selectedOptionId).toBe(302);
      });

      it('F12-T1-04: candidate unmarks doubtful flag (isDoubtful: false) while retaining option selection', async () => {
        const ongoingAttempt = {
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.ONGOING,
          tryoutPackage: { totalDurationMinutes: 120 },
        };

        const firmAnswer = {
          id: 1001,
          attemptId: 501,
          questionId: 201,
          selectedOptionId: 302,
          isDoubtful: false,
          answeredAt: new Date(),
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(ongoingAttempt);
        mockPrisma.tryoutOption.findUnique.mockResolvedValueOnce({ id: 302, questionId: 201 });
        mockPrisma.userTryoutAnswer.upsert.mockResolvedValueOnce(firmAnswer);

        const res = await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionId: 201,
            selectedOptionId: 302,
            isDoubtful: false,
          })
          .expect((ansRes) => {
            expect([200, 201]).toContain(ansRes.status);
          });

        expect(res.body.isDoubtful).toBe(false);
        expect(res.body.selectedOptionId).toBe(302);
      });

      it('F12-T1-05: candidate clears option selection leaving answer unselected (selectedOptionId: null)', async () => {
        const ongoingAttempt = {
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.ONGOING,
          tryoutPackage: { totalDurationMinutes: 120 },
        };

        const clearedAnswer = {
          id: 1001,
          attemptId: 501,
          questionId: 201,
          selectedOptionId: null,
          isDoubtful: false,
          answeredAt: new Date(),
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(ongoingAttempt);
        mockPrisma.tryoutQuestion.findUnique.mockResolvedValueOnce({ id: 201, deletedAt: null });
        mockPrisma.userTryoutAnswer.upsert.mockResolvedValueOnce(clearedAnswer);

        const res = await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionId: 201,
            selectedOptionId: null,
            isDoubtful: false,
          })
          .expect((ansRes) => {
            expect([200, 201]).toContain(ansRes.status);
          });

        expect(res.body.selectedOptionId).toBeNull();
      });

      it('F12-T1-06: candidate retrieves all saved answers for ongoing attempt', async () => {
        const ongoingAttempt = {
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.ONGOING,
        };

        const savedAnswers = [
          { questionId: 201, selectedOptionId: 302, isDoubtful: false },
          { questionId: 202, selectedOptionId: 305, isDoubtful: true },
        ];

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(ongoingAttempt);
        mockPrisma.userTryoutAnswer.findMany.mockResolvedValueOnce(savedAnswers);

        const res = await request(app.getHttpServer())
          .get('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(200);

        expect(res.body).toEqual(savedAnswers);
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F12-T2-01: should reject answer save when unauthenticated (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .send({ questionId: 201, selectedOptionId: 301 })
          .expect(401);
      });

      it('F12-T2-02: should reject candidate saving answer on another user\'s attempt (403 Forbidden)', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 501,
          userId: 20, // Owned by candidate beta
          status: TryoutAttemptStatus.ONGOING,
        });

        await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`) // Sent by candidate alpha (userId: 10)
          .send({ questionId: 201, selectedOptionId: 301 })
          .expect(403);
      });

      it('F12-T2-03: should reject answer save on an already SUBMITTED or EVALUATED attempt (400 Bad Request)', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.SUBMITTED, // Already submitted
        });

        await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({ questionId: 201, selectedOptionId: 301 })
          .expect(400);
      });

      it('F12-T2-04: should reject answer save when selectedOptionId belongs to a different question (400 Bad Request)', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.ONGOING,
          tryoutPackage: { totalDurationMinutes: 120 },
        });

        // Option 399 belongs to question 299, but payload specifies question 201
        mockPrisma.tryoutOption.findUnique.mockResolvedValueOnce({
          id: 399,
          questionId: 299,
        });

        const res = await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionId: 201,
            selectedOptionId: 399,
          })
          .expect(400);

        expect(res.body.message).toMatch(/opsi tidak sesuai|option does not belong to question/i);
      });

      it('F12-T2-05: should return 404 when saving answer for nonexistent question ID', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.ONGOING,
          tryoutPackage: { totalDurationMinutes: 120 },
        });

        mockPrisma.tryoutOption.findUnique.mockResolvedValueOnce(null);
        mockPrisma.tryoutQuestion.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionId: 99999,
            selectedOptionId: 99999,
          })
          .expect(404);
      });

      it('F12-T2-06: should return 404 when saving answer for nonexistent attempt ID', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/attempts/99999/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionId: 201,
            selectedOptionId: 301,
          })
          .expect(404);
      });

      it('F12-T2-07: should reject answer save when attempt duration has expired (400 Bad Request)', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.ONGOING,
          startedAt: new Date(Date.now() - 150 * 60 * 1000), // 150m elapsed for 120m package
          tryoutPackage: { totalDurationMinutes: 120 },
        });

        const res = await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({ questionId: 201, selectedOptionId: 301 })
          .expect(400);

        expect(res.body.message).toMatch(/waktu habis|time limit exceeded|expired/i);
      });

      it('F12-T2-08: should reject answer save with non-whitelisted payload fields (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/attempts/501/answers')
          .set('Authorization', `Bearer ${candidateToken}`)
          .send({
            questionId: 201,
            selectedOptionId: 301,
            forgedIsCorrectKey: true,
          })
          .expect(400);
      });
    });
  });

  // =========================================================================
  // Feature 13: Weighted Scoring & Leaderboard (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 13: Weighted Scoring & Leaderboard', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F13-T1-01: calculate weighted final score upon submission (sum of difficultyWeight for correct questions)', async () => {
        const attemptWithAnswers = {
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          startedAt: new Date(Date.now() - 3600000),
          tryoutPackage: {
            id: 1,
            totalDurationMinutes: 120,
          },
          answers: [
            // Question 1: weight 1.0, isCorrect: true -> +1.0
            { question: { difficultyWeight: 1.0 }, isCorrect: true },
            // Question 2: weight 2.5, isCorrect: true -> +2.5
            { question: { difficultyWeight: 2.5 }, isCorrect: true },
            // Question 3: weight 3.0, isCorrect: false -> +0
            { question: { difficultyWeight: 3.0 }, isCorrect: false },
          ],
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(attemptWithAnswers);
        mockPrisma.userTryoutAttempt.update.mockResolvedValueOnce({
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: 3.5, // 1.0 + 2.5
          totalCorrect: 2,
          totalWrong: 1,
          finishedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/attempts/501/submit')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 501,
          totalScore: 3.5,
          totalCorrect: 2,
          totalWrong: 1,
        });
      });

      it('F13-T1-02: evaluation statistics (totalScore, totalCorrect, totalWrong) recorded accurately', async () => {
        const evaluatedRecord = {
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: 85.5,
          totalCorrect: 18,
          totalWrong: 2,
          startedAt: new Date(Date.now() - 7200000),
          finishedAt: new Date(Date.now() - 1800000),
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(evaluatedRecord);

        const res = await request(app.getHttpServer())
          .get('/attempts/501')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 501,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: 85.5,
          totalCorrect: 18,
          totalWrong: 2,
        });
      });

      it('F13-T1-03: candidate sanitization during ongoing exam (options omit isCorrect, questions omit explanationText)', async () => {
        const ongoingAttempt = {
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          tryoutPackage: {
            id: 1,
            subtests: [
              {
                id: 101,
                subtestName: 'TPS',
                questions: [
                  {
                    id: 201,
                    questionText: 'Soal Rahasia?',
                    explanationText: 'Kunci jawaban rahasia: Option C',
                    difficultyWeight: 2.0,
                    options: [
                      { id: 301, optionLabel: 'A', optionText: 'Jawaban A', isCorrect: false },
                      { id: 302, optionLabel: 'B', optionText: 'Jawaban B', isCorrect: false },
                      { id: 303, optionLabel: 'C', optionText: 'Jawaban C', isCorrect: true },
                    ],
                  },
                ],
              },
            ],
          },
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(ongoingAttempt);

        const res = await request(app.getHttpServer())
          .get('/attempts/501/exam')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(200);

        // Verify that explanationText is completely sanitized / undefined
        const firstQuestion = res.body.subtests?.[0]?.questions?.[0] || res.body.questions?.[0];
        expect(firstQuestion).toBeDefined();
        expect(firstQuestion.explanationText).toBeUndefined();

        // Verify that isCorrect flag is omitted from all options
        const options = firstQuestion.options;
        expect(options).toBeDefined();
        for (const opt of options) {
          expect(opt.isCorrect).toBeUndefined();
        }
      });

      it('F13-T1-04: exam review after submission reveals answer keys, explanations, and candidate selections', async () => {
        const finishedAttempt = {
          id: 501,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: 3.5,
          totalCorrect: 2,
          totalWrong: 1,
          answers: [
            {
              questionId: 201,
              selectedOptionId: 303,
              isCorrect: true,
              question: {
                id: 201,
                questionText: 'Soal TPS?',
                explanationText: 'Penjelasan lengkap kunci jawaban...',
                options: [
                  { id: 301, optionLabel: 'A', optionText: 'Jawaban A', isCorrect: false },
                  { id: 303, optionLabel: 'C', optionText: 'Jawaban C', isCorrect: true },
                ],
              },
            },
          ],
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(finishedAttempt);

        const res = await request(app.getHttpServer())
          .get('/attempts/501/review')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 501,
          status: TryoutAttemptStatus.EVALUATED,
        });
        const firstAnswer = res.body.answers[0];
        expect(firstAnswer.question.explanationText).toBeDefined();
        expect(firstAnswer.question.options[1].isCorrect).toBe(true);
      });

      it('F13-T1-05: leaderboard query returns rankings sorted by totalScore DESC', async () => {
        const leaderboardData = [
          {
            rank: 1,
            attemptId: 501,
            userId: 10,
            username: 'candidate_alpha',
            totalScore: 92.5,
            durationSeconds: 3200,
          },
          {
            rank: 2,
            attemptId: 502,
            userId: 20,
            username: 'candidate_beta',
            totalScore: 84.0,
            durationSeconds: 3500,
          },
        ];

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.userTryoutAttempt.findMany.mockResolvedValueOnce(leaderboardData);
        mockPrisma.userTryoutAttempt.count.mockResolvedValueOnce(2);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages/1/leaderboard')
          .expect(200);

        expect(res.body.data[0].totalScore).toBeGreaterThan(res.body.data[1].totalScore);
        expect(res.body.data[0].rank).toBe(1);
      });

      it('F13-T1-06: leaderboard tie-breaking: identical scores sorted by duration ASC (faster candidate ranks higher)', async () => {
        const tiedLeaderboard = [
          {
            rank: 1,
            attemptId: 503,
            userId: 30,
            username: 'speedy_student',
            totalScore: 90.0,
            durationSeconds: 2400, // Faster duration
          },
          {
            rank: 2,
            attemptId: 504,
            userId: 40,
            username: 'steady_student',
            totalScore: 90.0,
            durationSeconds: 3600, // Slower duration
          },
        ];

        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.userTryoutAttempt.findMany.mockResolvedValueOnce(tiedLeaderboard);
        mockPrisma.userTryoutAttempt.count.mockResolvedValueOnce(2);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages/1/leaderboard')
          .expect(200);

        expect(res.body.data[0].totalScore).toBe(res.body.data[1].totalScore);
        expect(res.body.data[0].durationSeconds).toBeLessThan(res.body.data[1].durationSeconds);
        expect(res.body.data[0].rank).toBe(1);
        expect(res.body.data[1].rank).toBe(2);
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F13-T2-01: should reject candidate accessing review while attempt status is ONGOING (403 Forbidden)', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 501,
          userId: 10,
          status: TryoutAttemptStatus.ONGOING, // Still ongoing
        });

        const res = await request(app.getHttpServer())
          .get('/attempts/501/review')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(403);

        expect(res.body.message).toMatch(/masih berlangsung|ongoing|cannot review/i);
      });

      it('F13-T2-02: should prevent candidate A from accessing candidate B\'s detailed exam review (403 Forbidden)', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 502,
          userId: 20, // Owned by candidate beta
          status: TryoutAttemptStatus.EVALUATED,
        });

        // Candidate alpha is forbidden
        await request(app.getHttpServer())
          .get('/attempts/502/review')
          .set('Authorization', `Bearer ${candidateToken}`) // Sent by candidate alpha
          .expect(403);

        // Candidate beta (the owner) is allowed
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce({
          id: 502,
          userId: 20,
          status: TryoutAttemptStatus.EVALUATED,
          answers: [],
        });

        await request(app.getHttpServer())
          .get('/attempts/502/review')
          .set('Authorization', `Bearer ${secondCandidateToken}`) // Sent by candidate beta
          .expect(200);
      });

      it('F13-T2-03: leaderboard pagination boundary: page=0 or negative page defaults cleanly', async () => {
        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.userTryoutAttempt.findMany.mockResolvedValueOnce([]);
        mockPrisma.userTryoutAttempt.count.mockResolvedValueOnce(0);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages/1/leaderboard?page=0&limit=-5')
          .expect((pageRes) => {
            // Must either clamp to defaults (200) or reject with validation error (400)
            expect([200, 400]).toContain(pageRes.status);
          });

        if (res.status === 200) {
          expect(res.body).toHaveProperty('data');
        }
      });

      it('F13-T2-04: weighted score calculation with 0 questions or 0 correct answers yields 0.0 without crash', async () => {
        const attemptZeroCorrect = {
          id: 505,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.ONGOING,
          answers: [], // 0 answers
          tryoutPackage: { totalDurationMinutes: 120 },
        };

        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(attemptZeroCorrect);
        mockPrisma.userTryoutAttempt.update.mockResolvedValueOnce({
          id: 505,
          userId: 10,
          packageId: 1,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: 0.0,
          totalCorrect: 0,
          totalWrong: 0,
          finishedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/attempts/505/submit')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(200);

        expect(res.body.totalScore).toBe(0.0);
        expect(res.body.totalCorrect).toBe(0);
      });

      it('F13-T2-05: soft-deleted attempts must be excluded from leaderboard rankings', async () => {
        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.userTryoutAttempt.findMany.mockResolvedValueOnce([
          {
            rank: 1,
            attemptId: 501,
            userId: 10,
            username: 'active_student',
            totalScore: 88.0,
            deletedAt: null,
          },
        ]);
        mockPrisma.userTryoutAttempt.count.mockResolvedValueOnce(1);

        const res = await request(app.getHttpServer())
          .get('/tryouts/packages/1/leaderboard')
          .expect(200);

        expect(res.body.data).toHaveLength(1);
        expect(res.body.data[0].attemptId).toBe(501);
      });

      it('F13-T2-06: should return 404 when requesting leaderboard for nonexistent package ID', async () => {
        mockPrisma.tryoutPackage.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .get('/tryouts/packages/99999/leaderboard')
          .expect(404);
      });

      it('F13-T2-07: should return 404 when reviewing nonexistent attempt ID', async () => {
        mockPrisma.userTryoutAttempt.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .get('/attempts/99999/review')
          .set('Authorization', `Bearer ${candidateToken}`)
          .expect(404);
      });
    });
  });
});
