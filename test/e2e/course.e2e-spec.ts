import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from '../helpers/test-app.helper.js';
import { createTestToken, createAdminToken } from '../helpers/auth.helper.js';
import { LessonBlockType, Role } from '../../src/generated/prisma/enums.js';

describe('LMS Course & Lesson E2E Suite (Milestone E2E-M2: Features 5-8)', () => {
  let app: INestApplication;
  let userToken: string;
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
    course: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    courseModule: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    lessonMaterial: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    lessonContentBlock: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    userLessonProgress: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      upsert: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
  };

  beforeAll(async () => {
    const fixture = await createTestApp({ mockPrisma });
    app = fixture.app;

    userToken = createTestToken({ id: 1, uuid: 'user-uuid-1', username: 'student_one', role: Role.USER });
    adminToken = createAdminToken({ id: 99, uuid: 'admin-uuid-99', username: 'admin_master' });
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // =========================================================================
  // Feature 5: Course CRUD & Slug Routing (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 5: Course CRUD & Slug Routing', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F5-T1-01: should return public course listing with pagination', async () => {
        const dummyCourses = [
          {
            id: 1,
            uuid: 'c-uuid-1',
            title: 'Dasar Pemrograman Web',
            slug: 'dasar-pemrograman-web',
            description: 'Belajar HTML, CSS, dan JavaScript dasar',
            category: 'Web Development',
            level: 'BEGINNER',
            isFree: true,
            thumbnailUrl: 'https://cdn.example.com/web.png',
            deletedAt: null,
          },
          {
            id: 2,
            uuid: 'c-uuid-2',
            title: 'Mastering NestJS Architecture',
            slug: 'mastering-nestjs-architecture',
            description: 'Membangun backend enterprise modular',
            category: 'Backend',
            level: 'ADVANCED',
            isFree: false,
            thumbnailUrl: 'https://cdn.example.com/nest.png',
            deletedAt: null,
          },
        ];

        mockPrisma.course.findMany.mockResolvedValueOnce(dummyCourses);
        mockPrisma.course.count.mockResolvedValueOnce(2);

        const res = await request(app.getHttpServer())
          .get('/courses?page=1&limit=10')
          .expect(200);

        expect(res.body).toMatchObject({
          data: dummyCourses,
          total: 2,
        });
      });

      it('F5-T1-02: should filter courses by category and level', async () => {
        const filteredCourse = [
          {
            id: 3,
            uuid: 'c-uuid-3',
            title: 'Struktur Data & Algoritma',
            slug: 'struktur-data-algoritma',
            description: 'Algoritma pemecahan masalah dasar',
            category: 'Computer Science',
            level: 'INTERMEDIATE',
            isFree: true,
            deletedAt: null,
          },
        ];

        mockPrisma.course.findMany.mockResolvedValueOnce(filteredCourse);
        mockPrisma.course.count.mockResolvedValueOnce(1);

        const res = await request(app.getHttpServer())
          .get('/courses?category=Computer%20Science&level=INTERMEDIATE')
          .expect(200);

        expect(res.body.data).toHaveLength(1);
        expect(res.body.data[0].category).toBe('Computer Science');
        expect(res.body.data[0].level).toBe('INTERMEDIATE');
      });

      it('F5-T1-03: should search courses by query matching title or description', async () => {
        mockPrisma.course.findMany.mockResolvedValueOnce([
          {
            id: 1,
            uuid: 'c-uuid-1',
            title: 'TypeScript Deep Dive',
            slug: 'typescript-deep-dive',
            description: 'Advanced TypeScript type gymnastics',
            category: 'Programming',
            level: 'ADVANCED',
            isFree: true,
            deletedAt: null,
          },
        ]);
        mockPrisma.course.count.mockResolvedValueOnce(1);

        const res = await request(app.getHttpServer())
          .get('/courses?search=TypeScript')
          .expect(200);

        expect(res.body.data[0].title).toContain('TypeScript');
      });

      it('F5-T1-04: should retrieve a course by unique slug with ordered modules', async () => {
        const courseDetail = {
          id: 1,
          uuid: 'c-uuid-1',
          title: 'Dasar Pemrograman Web',
          slug: 'dasar-pemrograman-web',
          description: 'Belajar web dari nol',
          category: 'Web',
          level: 'BEGINNER',
          isFree: true,
          deletedAt: null,
          modules: [
            { id: 10, title: 'Modul 1: HTML5', orderIndex: 0, deletedAt: null },
            { id: 11, title: 'Modul 2: CSS3 & Flexbox', orderIndex: 1, deletedAt: null },
          ],
        };

        mockPrisma.course.findFirst.mockResolvedValueOnce(courseDetail);

        const res = await request(app.getHttpServer())
          .get('/courses/dasar-pemrograman-web')
          .expect(200);

        expect(res.body).toMatchObject({
          slug: 'dasar-pemrograman-web',
          title: 'Dasar Pemrograman Web',
          modules: expect.arrayContaining([
            expect.objectContaining({ orderIndex: 0 }),
            expect.objectContaining({ orderIndex: 1 }),
          ]),
        });
      });

      it('F5-T1-05: should retrieve a course by ID with ordered modules', async () => {
        const courseById = {
          id: 1,
          uuid: 'c-uuid-1',
          title: 'Dasar Pemrograman Web',
          slug: 'dasar-pemrograman-web',
          description: 'Belajar web dari nol',
          category: 'Web',
          level: 'BEGINNER',
          isFree: true,
          deletedAt: null,
          modules: [
            { id: 10, title: 'Modul 1', orderIndex: 0, deletedAt: null },
          ],
        };

        mockPrisma.course.findUnique.mockResolvedValueOnce(courseById);

        const res = await request(app.getHttpServer())
          .get('/courses/id/1')
          .expect(200);

        expect(res.body).toMatchObject({
          id: 1,
          title: 'Dasar Pemrograman Web',
        });
      });

      it('F5-T1-06: should allow admin to create course with auto-slug generation', async () => {
        const newCoursePayload = {
          title: 'Pemrograman Go Modern',
          description: 'Belajar concurrency dan microservices dengan Go',
          category: 'Backend',
          level: 'INTERMEDIATE',
          isFree: true,
          thumbnailUrl: 'https://cdn.example.com/golang.png',
        };

        const createdCourse = {
          id: 5,
          uuid: 'c-uuid-5',
          ...newCoursePayload,
          slug: 'pemrograman-go-modern',
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
        };

        mockPrisma.course.findUnique.mockResolvedValueOnce(null); // slug availability check
        mockPrisma.course.create.mockResolvedValueOnce(createdCourse);

        const res = await request(app.getHttpServer())
          .post('/courses')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(newCoursePayload)
          .expect(201);

        expect(res.body).toMatchObject({
          id: 5,
          title: 'Pemrograman Go Modern',
          slug: 'pemrograman-go-modern',
          category: 'Backend',
        });
      });

      it('F5-T1-07: should allow admin to create course with explicit custom slug', async () => {
        const payloadWithSlug = {
          title: 'Docker & Kubernetes Mastery',
          slug: 'k8s-mastery-pro',
          description: 'DevOps pipeline containerization',
          category: 'DevOps',
          level: 'ADVANCED',
          isFree: false,
        };

        mockPrisma.course.findUnique.mockResolvedValueOnce(null);
        mockPrisma.course.create.mockResolvedValueOnce({
          id: 6,
          uuid: 'c-uuid-6',
          ...payloadWithSlug,
          thumbnailUrl: null,
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .post('/courses')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(payloadWithSlug)
          .expect(201);

        expect(res.body.slug).toBe('k8s-mastery-pro');
      });

      it('F5-T1-08: should allow admin to update course details', async () => {
        const updatePayload = {
          title: 'Pemrograman Go Modern 2026 Edition',
          level: 'ADVANCED',
        };

        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: 5, deletedAt: null });
        mockPrisma.course.update.mockResolvedValueOnce({
          id: 5,
          uuid: 'c-uuid-5',
          title: 'Pemrograman Go Modern 2026 Edition',
          slug: 'pemrograman-go-modern',
          description: 'Belajar concurrency dan microservices',
          category: 'Backend',
          level: 'ADVANCED',
          isFree: true,
          thumbnailUrl: 'https://cdn.example.com/golang.png',
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .patch('/courses/5')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(updatePayload)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 5,
          title: 'Pemrograman Go Modern 2026 Edition',
          level: 'ADVANCED',
        });
      });

      it('F5-T1-09: should allow admin to soft-delete course', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: 5, deletedAt: null });
        mockPrisma.course.update.mockResolvedValueOnce({
          id: 5,
          uuid: 'c-uuid-5',
          title: 'Pemrograman Go Modern',
          deletedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .delete('/courses/5')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(res.body).toHaveProperty('deletedAt');
        expect(mockPrisma.course.update).toHaveBeenCalledWith(
          expect.objectContaining({
            where: { id: 5 },
            data: expect.objectContaining({ deletedAt: expect.any(Date) }),
          }),
        );
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F5-T2-01: should reject course creation when unauthenticated (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/courses')
          .send({
            title: 'Unauthorized Course',
            description: 'No auth header',
            category: 'Testing',
            level: 'BEGINNER',
          })
          .expect(401);
      });

      it('F5-T2-02: should reject course creation by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .post('/courses')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            title: 'Forbidden Course',
            description: 'Student tries to create course',
            category: 'Testing',
            level: 'BEGINNER',
          })
          .expect(403);
      });

      it('F5-T2-03: should reject course update by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .patch('/courses/1')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ title: 'Hacked Title' })
          .expect(403);
      });

      it('F5-T2-04: should reject course deletion by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .delete('/courses/1')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(403);
      });

      it('F5-T2-05: should return 404 when querying nonexistent course slug', async () => {
        mockPrisma.course.findFirst.mockResolvedValueOnce(null);

        const res = await request(app.getHttpServer())
          .get('/courses/nonexistent-course-slug')
          .expect(404);

        expect(res.body.message).toMatch(/not found|tidak ditemukan/i);
      });

      it('F5-T2-06: should return 404 when querying nonexistent course ID', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .get('/courses/id/99999')
          .expect(404);
      });

      it('F5-T2-07: should reject course creation with empty title or missing fields (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/courses')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            title: '',
            description: 'Missing title',
          })
          .expect(400);
      });

      it('F5-T2-08: should reject course creation with non-whitelisted payload fields (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/courses')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            title: 'Course with Extra Props',
            description: 'Testing whitelist validator',
            category: 'Testing',
            level: 'BEGINNER',
            unauthorizedAdminFlag: true,
          })
          .expect(400);
      });

      it('F5-T2-09: should reject course creation if custom slug already exists (409 Conflict)', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce({
          id: 1,
          slug: 'existing-slug',
          deletedAt: null,
        });

        await request(app.getHttpServer())
          .post('/courses')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            title: 'Duplicate Slug Course',
            slug: 'existing-slug',
            description: 'Testing collision handling',
            category: 'General',
            level: 'BEGINNER',
          })
          .expect(409);
      });

      it('F5-T2-10: should return 404 when updating nonexistent course', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .patch('/courses/99999')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: 'New Title' })
          .expect(404);
      });

      it('F5-T2-11: should return 404 when deleting nonexistent course', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .delete('/courses/99999')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(404);
      });
    });
  });

  // =========================================================================
  // Feature 6: CourseModule & Reordering (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 6: CourseModule & Reordering', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F6-T1-01: should allow admin to create a module in a course', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.courseModule.create.mockResolvedValueOnce({
          id: 10,
          uuid: 'cm-uuid-10',
          courseId: 1,
          title: 'Modul 1: Sintaks Dasar',
          orderIndex: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .post('/courses/1/modules')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            title: 'Modul 1: Sintaks Dasar',
            orderIndex: 0,
          })
          .expect(201);

        expect(res.body).toMatchObject({
          id: 10,
          courseId: 1,
          title: 'Modul 1: Sintaks Dasar',
          orderIndex: 0,
        });
      });

      it('F6-T1-02: should list all active modules for a course in ascending orderIndex', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.courseModule.findMany.mockResolvedValueOnce([
          { id: 10, courseId: 1, title: 'Modul 1', orderIndex: 0, deletedAt: null },
          { id: 11, courseId: 1, title: 'Modul 2', orderIndex: 1, deletedAt: null },
          { id: 12, courseId: 1, title: 'Modul 3', orderIndex: 2, deletedAt: null },
        ]);

        const res = await request(app.getHttpServer())
          .get('/courses/1/modules')
          .expect(200);

        expect(res.body).toHaveLength(3);
        expect(res.body[0].orderIndex).toBe(0);
        expect(res.body[1].orderIndex).toBe(1);
        expect(res.body[2].orderIndex).toBe(2);
      });

      it('F6-T1-03: should allow admin to update a module title and orderIndex', async () => {
        mockPrisma.courseModule.findUnique.mockResolvedValueOnce({ id: 10, courseId: 1, deletedAt: null });
        mockPrisma.courseModule.update.mockResolvedValueOnce({
          id: 10,
          courseId: 1,
          title: 'Modul 1: Sintaks & Ekspresi Dasar',
          orderIndex: 1,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .patch('/courses/1/modules/10')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            title: 'Modul 1: Sintaks & Ekspresi Dasar',
            orderIndex: 1,
          })
          .expect(200);

        expect(res.body).toMatchObject({
          id: 10,
          title: 'Modul 1: Sintaks & Ekspresi Dasar',
          orderIndex: 1,
        });
      });

      it('F6-T1-04: should allow admin to soft-delete a module', async () => {
        mockPrisma.courseModule.findUnique.mockResolvedValueOnce({ id: 10, courseId: 1, deletedAt: null });
        mockPrisma.courseModule.update.mockResolvedValueOnce({
          id: 10,
          courseId: 1,
          deletedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .delete('/courses/1/modules/10')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(res.body).toHaveProperty('deletedAt');
      });

      it('F6-T1-05: should atomically reorder modules using ordered IDs array', async () => {
        const courseId = 1;
        const reorderPayload = { orderedIds: [12, 10, 11] };

        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: courseId, deletedAt: null });
        mockPrisma.courseModule.findMany.mockResolvedValueOnce([
          { id: 10, courseId, deletedAt: null },
          { id: 11, courseId, deletedAt: null },
          { id: 12, courseId, deletedAt: null },
        ]);

        mockPrisma.courseModule.update
          .mockResolvedValueOnce({ id: 12, orderIndex: 0 })
          .mockResolvedValueOnce({ id: 10, orderIndex: 1 })
          .mockResolvedValueOnce({ id: 11, orderIndex: 2 });

        const res = await request(app.getHttpServer())
          .post(`/courses/${courseId}/modules/reorder`)
          .set('Authorization', `Bearer ${adminToken}`)
          .send(reorderPayload)
          .expect(200);

        expect(res.body).toMatchObject({ success: true });
        expect(mockPrisma.courseModule.update).toHaveBeenCalledTimes(3);
      });

      it('F6-T1-06: should auto-assign next sequential orderIndex when creating module without orderIndex', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.courseModule.count.mockResolvedValueOnce(3); // already 3 modules (0, 1, 2)
        mockPrisma.courseModule.create.mockResolvedValueOnce({
          id: 13,
          courseId: 1,
          title: 'Modul 4: Integrasi Lanjutan',
          orderIndex: 3,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .post('/courses/1/modules')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: 'Modul 4: Integrasi Lanjutan' })
          .expect(201);

        expect(res.body.orderIndex).toBe(3);
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F6-T2-01: should reject module creation without auth (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/courses/1/modules')
          .send({ title: 'No Auth Module' })
          .expect(401);
      });

      it('F6-T2-02: should reject module creation by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .post('/courses/1/modules')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ title: 'Student Module' })
          .expect(403);
      });

      it('F6-T2-03: should reject module update by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .patch('/courses/1/modules/10')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ title: 'Hacked Title' })
          .expect(403);
      });

      it('F6-T2-04: should reject module deletion by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .delete('/courses/1/modules/10')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(403);
      });

      it('F6-T2-05: should return 404 when creating module under nonexistent course', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/courses/99999/modules')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: 'Orphan Module' })
          .expect(404);
      });

      it('F6-T2-06: should return 404 when updating nonexistent module', async () => {
        mockPrisma.courseModule.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .patch('/courses/1/modules/99999')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: 'Updated' })
          .expect(404);
      });

      it('F6-T2-07: should return 404 when deleting nonexistent module', async () => {
        mockPrisma.courseModule.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .delete('/courses/1/modules/99999')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(404);
      });

      it('F6-T2-08: should reject reorder when orderedIds contains duplicate module IDs (400 Bad Request)', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });

        await request(app.getHttpServer())
          .post('/courses/1/modules/reorder')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ orderedIds: [10, 10, 11] })
          .expect(400);
      });

      it('F6-T2-09: should reject reorder when orderedIds contains IDs belonging to different course (400 Bad Request)', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
        mockPrisma.courseModule.findMany.mockResolvedValueOnce([
          { id: 10, courseId: 1 },
          { id: 11, courseId: 1 },
        ]);

        await request(app.getHttpServer())
          .post('/courses/1/modules/reorder')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ orderedIds: [10, 999] }) // 999 is not in this course
          .expect(400);
      });

      it('F6-T2-10: should reject reorder with empty orderedIds array (400 Bad Request)', async () => {
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });

        await request(app.getHttpServer())
          .post('/courses/1/modules/reorder')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ orderedIds: [] })
          .expect(400);
      });

      it('F6-T2-11: should reject module creation with empty title (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/courses/1/modules')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: '' })
          .expect(400);
      });

      it('F6-T2-12: should reject module creation with negative orderIndex (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/courses/1/modules')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: 'Valid Title', orderIndex: -5 })
          .expect(400);
      });
    });
  });

  // =========================================================================
  // Feature 7: Lesson & Polymorphic Blocks (5 types) (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 7: Lesson & Polymorphic Blocks (5 types)', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F7-T1-01: should allow admin to create a lesson material in a module', async () => {
        mockPrisma.courseModule.findUnique.mockResolvedValueOnce({ id: 10, deletedAt: null });
        mockPrisma.lessonMaterial.create.mockResolvedValueOnce({
          id: 100,
          uuid: 'lm-uuid-100',
          moduleId: 10,
          title: 'Lesson 1: Intro to Variables',
          slug: 'lesson-1-intro-to-variables',
          estimatedReadMinutes: 10,
          orderIndex: 0,
          isPreviewFree: true,
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .post('/modules/10/lessons')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            title: 'Lesson 1: Intro to Variables',
            estimatedReadMinutes: 10,
            isPreviewFree: true,
          })
          .expect(201);

        expect(res.body).toMatchObject({
          id: 100,
          moduleId: 10,
          title: 'Lesson 1: Intro to Variables',
          slug: 'lesson-1-intro-to-variables',
          isPreviewFree: true,
        });
      });

      it('F7-T1-02: should retrieve lesson detail with polymorphic blocks ordered by orderIndex', async () => {
        const dummyLesson = {
          id: 100,
          uuid: 'lm-uuid-100',
          moduleId: 10,
          title: 'Lesson 1: Intro to Variables',
          slug: 'lesson-1-intro-to-variables',
          estimatedReadMinutes: 10,
          isPreviewFree: true,
          deletedAt: null,
          blocks: [
            { id: 501, blockType: LessonBlockType.TEXT, textContent: 'Overview', orderIndex: 0 },
            { id: 502, blockType: LessonBlockType.CODE, textContent: 'let a = 10;', orderIndex: 1 },
          ],
        };

        mockPrisma.lessonMaterial.findFirst.mockResolvedValueOnce(dummyLesson);

        const res = await request(app.getHttpServer())
          .get('/lessons/100')
          .expect(200);

        expect(res.body).toMatchObject({
          id: 100,
          title: 'Lesson 1: Intro to Variables',
          blocks: expect.arrayContaining([
            expect.objectContaining({ blockType: LessonBlockType.TEXT, orderIndex: 0 }),
            expect.objectContaining({ blockType: LessonBlockType.CODE, orderIndex: 1 }),
          ]),
        });
      });

      it('F7-T1-03: should allow admin to update lesson metadata', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.lessonMaterial.update.mockResolvedValueOnce({
          id: 100,
          title: 'Lesson 1: Variables & Constants',
          estimatedReadMinutes: 15,
          isPreviewFree: false,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .patch('/lessons/100')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            title: 'Lesson 1: Variables & Constants',
            estimatedReadMinutes: 15,
            isPreviewFree: false,
          })
          .expect(200);

        expect(res.body).toMatchObject({
          id: 100,
          title: 'Lesson 1: Variables & Constants',
          estimatedReadMinutes: 15,
          isPreviewFree: false,
        });
      });

      it('F7-T1-04: should allow admin to soft-delete lesson', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.lessonMaterial.update.mockResolvedValueOnce({
          id: 100,
          deletedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .delete('/lessons/100')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(res.body).toHaveProperty('deletedAt');
      });

      // Polymorphic Content Block Types 1 through 5:
      it('F7-T1-05: Polymorphic Block 1 - should add TEXT block with textContent', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.lessonContentBlock.create.mockResolvedValueOnce({
          id: 501,
          uuid: 'b-uuid-501',
          lessonId: 100,
          blockType: LessonBlockType.TEXT,
          textContent: 'Variabel adalah wadah penyimpanan data dalam memori komputer.',
          mediaUrl: null,
          caption: null,
          orderIndex: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: LessonBlockType.TEXT,
            textContent: 'Variabel adalah wadah penyimpanan data dalam memori komputer.',
            orderIndex: 0,
          })
          .expect(201);

        expect(res.body).toMatchObject({
          id: 501,
          blockType: LessonBlockType.TEXT,
          textContent: 'Variabel adalah wadah penyimpanan data dalam memori komputer.',
        });
      });

      it('F7-T1-06: Polymorphic Block 2 - should add IMAGE block with mediaUrl and caption', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.lessonContentBlock.create.mockResolvedValueOnce({
          id: 502,
          uuid: 'b-uuid-502',
          lessonId: 100,
          blockType: LessonBlockType.IMAGE,
          textContent: null,
          mediaUrl: 'https://cdn.example.com/memory-stack.png',
          caption: 'Visualisasi Call Stack dan Memory Heap',
          orderIndex: 1,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: LessonBlockType.IMAGE,
            mediaUrl: 'https://cdn.example.com/memory-stack.png',
            caption: 'Visualisasi Call Stack dan Memory Heap',
            orderIndex: 1,
          })
          .expect(201);

        expect(res.body).toMatchObject({
          id: 502,
          blockType: LessonBlockType.IMAGE,
          mediaUrl: 'https://cdn.example.com/memory-stack.png',
          caption: 'Visualisasi Call Stack dan Memory Heap',
        });
      });

      it('F7-T1-07: Polymorphic Block 3 - should add VIDEO block with mediaUrl and caption', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.lessonContentBlock.create.mockResolvedValueOnce({
          id: 503,
          uuid: 'b-uuid-503',
          lessonId: 100,
          blockType: LessonBlockType.VIDEO,
          textContent: null,
          mediaUrl: 'https://cdn.example.com/videos/variables-lecture.mp4',
          caption: 'Video Penjelasan Durasi 12 Menit',
          orderIndex: 2,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: LessonBlockType.VIDEO,
            mediaUrl: 'https://cdn.example.com/videos/variables-lecture.mp4',
            caption: 'Video Penjelasan Durasi 12 Menit',
            orderIndex: 2,
          })
          .expect(201);

        expect(res.body).toMatchObject({
          id: 503,
          blockType: LessonBlockType.VIDEO,
          mediaUrl: 'https://cdn.example.com/videos/variables-lecture.mp4',
        });
      });

      it('F7-T1-08: Polymorphic Block 4 - should add CODE block with code snippet and language', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.lessonContentBlock.create.mockResolvedValueOnce({
          id: 504,
          uuid: 'b-uuid-504',
          lessonId: 100,
          blockType: LessonBlockType.CODE,
          textContent: 'const courseName: string = "BelajarKita";\nconsole.log(courseName);',
          mediaUrl: null,
          caption: 'typescript',
          orderIndex: 3,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: LessonBlockType.CODE,
            textContent: 'const courseName: string = "BelajarKita";\nconsole.log(courseName);',
            caption: 'typescript',
            orderIndex: 3,
          })
          .expect(201);

        expect(res.body).toMatchObject({
          id: 504,
          blockType: LessonBlockType.CODE,
          caption: 'typescript',
        });
        expect(res.body.textContent).toContain('courseName');
      });

      it('F7-T1-09: Polymorphic Block 5 - should add CALLOUT block with calloutType and textContent', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.lessonContentBlock.create.mockResolvedValueOnce({
          id: 505,
          uuid: 'b-uuid-505',
          lessonId: 100,
          blockType: LessonBlockType.CALLOUT,
          textContent: 'Gunakan const jika variabel tidak akan direassign demi immutability.',
          mediaUrl: null,
          caption: 'WARNING',
          orderIndex: 4,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: LessonBlockType.CALLOUT,
            textContent: 'Gunakan const jika variabel tidak akan direassign demi immutability.',
            caption: 'WARNING',
            orderIndex: 4,
          })
          .expect(201);

        expect(res.body).toMatchObject({
          id: 505,
          blockType: LessonBlockType.CALLOUT,
          caption: 'WARNING',
        });
      });

      it('F7-T1-10: should allow admin to update a content block', async () => {
        mockPrisma.lessonContentBlock.findUnique.mockResolvedValueOnce({ id: 501, lessonId: 100 });
        mockPrisma.lessonContentBlock.update.mockResolvedValueOnce({
          id: 501,
          lessonId: 100,
          blockType: LessonBlockType.TEXT,
          textContent: 'Updated explanation of variables with ECMAScript 2026 syntax.',
          caption: 'Updated',
          orderIndex: 0,
        });

        const res = await request(app.getHttpServer())
          .patch('/lessons/100/blocks/501')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            textContent: 'Updated explanation of variables with ECMAScript 2026 syntax.',
            caption: 'Updated',
          })
          .expect(200);

        expect(res.body.textContent).toContain('ECMAScript 2026');
      });

      it('F7-T1-11: should allow admin to delete a content block', async () => {
        mockPrisma.lessonContentBlock.findUnique.mockResolvedValueOnce({ id: 501, lessonId: 100 });
        mockPrisma.lessonContentBlock.delete.mockResolvedValueOnce({ id: 501 });

        const res = await request(app.getHttpServer())
          .delete('/lessons/100/blocks/501')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(res.body).toMatchObject({ success: true });
      });

      it('F7-T1-12: should allow admin to reorder content blocks atomically', async () => {
        const reorderPayload = { orderedIds: [503, 501, 502] };

        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.lessonContentBlock.findMany.mockResolvedValueOnce([
          { id: 501, lessonId: 100 },
          { id: 502, lessonId: 100 },
          { id: 503, lessonId: 100 },
        ]);

        mockPrisma.lessonContentBlock.update
          .mockResolvedValueOnce({ id: 503, orderIndex: 0 })
          .mockResolvedValueOnce({ id: 501, orderIndex: 1 })
          .mockResolvedValueOnce({ id: 502, orderIndex: 2 });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/blocks/reorder')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(reorderPayload)
          .expect(200);

        expect(res.body).toMatchObject({ success: true });
        expect(mockPrisma.lessonContentBlock.update).toHaveBeenCalledTimes(3);
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F7-T2-01: should reject lesson creation without auth (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/modules/10/lessons')
          .send({ title: 'No Auth Lesson' })
          .expect(401);
      });

      it('F7-T2-02: should reject lesson creation by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .post('/modules/10/lessons')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ title: 'Student Lesson' })
          .expect(403);
      });

      it('F7-T2-03: should reject block creation by non-admin user (403 Forbidden)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            blockType: LessonBlockType.TEXT,
            textContent: 'Forbidden Block',
          })
          .expect(403);
      });

      it('F7-T2-04: should return 404 when creating lesson under nonexistent module', async () => {
        mockPrisma.courseModule.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/modules/99999/lessons')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: 'Orphan Lesson' })
          .expect(404);
      });

      it('F7-T2-05: should return 404 when querying nonexistent lesson', async () => {
        mockPrisma.lessonMaterial.findFirst.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .get('/lessons/99999')
          .expect(404);
      });

      it('F7-T2-06: should reject block creation with invalid blockType enum (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: 'AUDIO_STREAM', // Invalid enum
            textContent: 'Audio test',
          })
          .expect(400);
      });

      it('F7-T2-07: should reject TEXT block missing textContent (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: LessonBlockType.TEXT,
            textContent: '', // Empty
          })
          .expect(400);
      });

      it('F7-T2-08: should reject IMAGE block missing mediaUrl (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: LessonBlockType.IMAGE,
            caption: 'Missing URL',
          })
          .expect(400);
      });

      it('F7-T2-09: should reject VIDEO block missing mediaUrl (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: LessonBlockType.VIDEO,
            caption: 'Missing video URL',
          })
          .expect(400);
      });

      it('F7-T2-10: should reject block creation with non-whitelisted payload fields (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/blocks')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            blockType: LessonBlockType.TEXT,
            textContent: 'Valid text',
            injectedMaliciousField: 'exploit',
          })
          .expect(400);
      });

      it('F7-T2-11: should return 404 when updating nonexistent block', async () => {
        mockPrisma.lessonContentBlock.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .patch('/lessons/100/blocks/99999')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ textContent: 'New text' })
          .expect(404);
      });

      it('F7-T2-12: should return 404 when deleting nonexistent block', async () => {
        mockPrisma.lessonContentBlock.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .delete('/lessons/100/blocks/99999')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(404);
      });
    });
  });

  // =========================================================================
  // Feature 8: Lesson Progress & Completion % (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 8: Lesson Progress & Completion %', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F8-T1-01: should allow student to track watch progress (lastWatchedSecond)', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.userLessonProgress.upsert.mockResolvedValueOnce({
          id: 1,
          userId: 1,
          lessonId: 100,
          isCompleted: false,
          lastWatchedSecond: 120,
          completedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/progress')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ lastWatchedSecond: 120 })
          .expect(200);

        expect(res.body).toMatchObject({
          userId: 1,
          lessonId: 100,
          lastWatchedSecond: 120,
          isCompleted: false,
        });
      });

      it('F8-T1-02: should sequentially update student watch progress to new second timestamp', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.userLessonProgress.upsert.mockResolvedValueOnce({
          id: 1,
          userId: 1,
          lessonId: 100,
          isCompleted: false,
          lastWatchedSecond: 360,
          completedAt: null,
        });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/progress')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ lastWatchedSecond: 360 })
          .expect(200);

        expect(res.body.lastWatchedSecond).toBe(360);
      });

      it('F8-T1-03: should allow student to mark lesson completed with timestamp recorded', async () => {
        const completedTimestamp = new Date();
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.userLessonProgress.upsert.mockResolvedValueOnce({
          id: 1,
          userId: 1,
          lessonId: 100,
          isCompleted: true,
          completedAt: completedTimestamp,
        });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/complete')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          lessonId: 100,
          isCompleted: true,
          completedAt: expect.any(String),
        });
      });

      it('F8-T1-04: marking lesson completed should be idempotent', async () => {
        const completedTimestamp = new Date('2026-11-20T10:00:00Z');
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
        mockPrisma.userLessonProgress.upsert.mockResolvedValueOnce({
          id: 1,
          userId: 1,
          lessonId: 100,
          isCompleted: true,
          completedAt: completedTimestamp,
        });

        const res = await request(app.getHttpServer())
          .post('/lessons/100/complete')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body.isCompleted).toBe(true);
      });

      it('F8-T1-05: should calculate course progress: 2 of 4 lessons completed = 50%', async () => {
        const courseId = 1;
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: courseId, deletedAt: null });

        // Total 4 active lessons in course
        mockPrisma.lessonMaterial.count.mockResolvedValueOnce(4);

        // Active lesson IDs: [100, 101, 102, 103]
        mockPrisma.lessonMaterial.findMany.mockResolvedValueOnce([
          { id: 100 }, { id: 101 }, { id: 102 }, { id: 103 },
        ]);

        // 2 of them marked completed by user
        mockPrisma.userLessonProgress.count.mockResolvedValueOnce(2);

        const res = await request(app.getHttpServer())
          .get(`/courses/${courseId}/progress`)
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          courseId,
          totalLessons: 4,
          completedLessons: 2,
          percentage: 50,
          isCompleted: false,
        });
      });

      it('F8-T1-06: should calculate course progress: 4 of 4 lessons completed = 100% with isCompleted: true', async () => {
        const courseId = 1;
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: courseId, deletedAt: null });
        mockPrisma.lessonMaterial.count.mockResolvedValueOnce(4);
        mockPrisma.lessonMaterial.findMany.mockResolvedValueOnce([
          { id: 100 }, { id: 101 }, { id: 102 }, { id: 103 },
        ]);
        mockPrisma.userLessonProgress.count.mockResolvedValueOnce(4);

        const res = await request(app.getHttpServer())
          .get(`/courses/${courseId}/progress`)
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          courseId,
          totalLessons: 4,
          completedLessons: 4,
          percentage: 100,
          isCompleted: true,
        });
      });

      it('F8-T1-07: should retrieve user progress across modules in a course', async () => {
        const courseId = 1;
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: courseId, deletedAt: null });
        mockPrisma.userLessonProgress.findMany.mockResolvedValueOnce([
          { lessonId: 100, isCompleted: true, lastWatchedSecond: 300 },
          { lessonId: 101, isCompleted: false, lastWatchedSecond: 45 },
        ]);

        const res = await request(app.getHttpServer())
          .get(`/courses/${courseId}/my-progress`)
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body).toEqual(
          expect.arrayContaining([
            expect.objectContaining({ lessonId: 100, isCompleted: true }),
            expect.objectContaining({ lessonId: 101, isCompleted: false }),
          ]),
        );
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F8-T2-01: should reject progress update without authentication (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/progress')
          .send({ lastWatchedSecond: 60 })
          .expect(401);
      });

      it('F8-T2-02: should reject marking lesson complete without authentication (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/complete')
          .expect(401);
      });

      it('F8-T2-03: should reject progress query without authentication (401 Unauthorized)', async () => {
        await request(app.getHttpServer())
          .get('/courses/1/progress')
          .expect(401);
      });

      it('F8-T2-04: should return 404 when updating progress on nonexistent lesson', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/lessons/99999/progress')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ lastWatchedSecond: 60 })
          .expect(404);
      });

      it('F8-T2-05: should return 404 when marking completion on nonexistent lesson', async () => {
        mockPrisma.lessonMaterial.findUnique.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .post('/lessons/99999/complete')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(404);
      });

      it('F8-T2-06: should reject negative watch seconds (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/progress')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ lastWatchedSecond: -15 })
          .expect(400);
      });

      it('F8-T2-07: should reject non-integer watch seconds (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/progress')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ lastWatchedSecond: 'one-minute' })
          .expect(400);
      });

      it('F8-T2-08: should reject non-whitelisted payload fields in progress update (400 Bad Request)', async () => {
        await request(app.getHttpServer())
          .post('/lessons/100/progress')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            lastWatchedSecond: 60,
            forgedCompletionFlag: true,
          })
          .expect(400);
      });

      it('F8-T2-09: Boundary: Course with 0 lessons returns 0% progress without division-by-zero error', async () => {
        const emptyCourseId = 2;
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: emptyCourseId, deletedAt: null });
        mockPrisma.lessonMaterial.count.mockResolvedValueOnce(0); // 0 total lessons
        mockPrisma.lessonMaterial.findMany.mockResolvedValueOnce([]);
        mockPrisma.userLessonProgress.count.mockResolvedValueOnce(0);

        const res = await request(app.getHttpServer())
          .get(`/courses/${emptyCourseId}/progress`)
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          courseId: emptyCourseId,
          totalLessons: 0,
          completedLessons: 0,
          percentage: 0,
          isCompleted: false,
        });
      });

      it('F8-T2-10: Soft-deleted lessons must be excluded from progress calculations', async () => {
        const courseId = 1;
        mockPrisma.course.findUnique.mockResolvedValueOnce({ id: courseId, deletedAt: null });

        // Prisma query must filter deletedAt: null
        mockPrisma.lessonMaterial.count.mockResolvedValueOnce(3); // 3 active, 1 soft-deleted excluded
        mockPrisma.lessonMaterial.findMany.mockResolvedValueOnce([
          { id: 100 }, { id: 101 }, { id: 102 },
        ]);
        mockPrisma.userLessonProgress.count.mockResolvedValueOnce(3);

        const res = await request(app.getHttpServer())
          .get(`/courses/${courseId}/progress`)
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          courseId,
          totalLessons: 3,
          completedLessons: 3,
          percentage: 100,
          isCompleted: true,
        });
        expect(mockPrisma.lessonMaterial.count).toHaveBeenCalledWith(
          expect.objectContaining({
            where: expect.objectContaining({ deletedAt: null }),
          }),
        );
      });
    });
  });
});
