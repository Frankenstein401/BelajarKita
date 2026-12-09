import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { QuestionType, TryoutAttemptStatus } from '../generated/prisma/enums.js';
import { CreateProgramDto } from './dto/create-program.dto.js';
import { UpdateProgramDto } from './dto/update-program.dto.js';
import { CreatePackageDto } from './dto/create-package.dto.js';
import { UpdatePackageDto } from './dto/update-package.dto.js';
import { QueryPackageDto } from './dto/query-package.dto.js';
import { CreateSubtestDto } from './dto/create-subtest.dto.js';
import { UpdateSubtestDto } from './dto/update-subtest.dto.js';
import { CreateQuestionDto } from './dto/create-question.dto.js';
import { UpdateQuestionDto } from './dto/update-question.dto.js';
import { UpdateOptionDto } from './dto/update-option.dto.js';
import { QueryLeaderboardDto } from './dto/query-leaderboard.dto.js';
import { slugify } from '../common/utils/slugify.util.js';

@Injectable()
export class TryoutService {
  constructor(private readonly prisma: PrismaService) {}

  private isUniqueConstraintError(err: unknown): boolean {
    if (!err || typeof err !== 'object') return false;
    return (err as { code?: string }).code === 'P2002';
  }

  // =========================================================================
  // LearningProgram CRUD
  // =========================================================================

  async getPrograms(page = 1, limit = 20) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(100, Math.max(1, Number(limit) || 20));
    const skip = (safePage - 1) * safeLimit;

    const where = { isActive: true, deletedAt: null };

    const [data, total] = await Promise.all([
      this.prisma.learningProgram.findMany({
        where,
        skip,
        take: safeLimit,
        orderBy: { id: 'asc' },
      }),
      this.prisma.learningProgram.count({ where }),
    ]);

    return {
      data,
      total,
      page: safePage,
      limit: safeLimit,
      totalPages: Math.ceil(total / safeLimit),
    };
  }

  async createProgram(dto: CreateProgramDto) {
    const slug = dto.slug?.trim() ? slugify(dto.slug) : slugify(dto.name);
    if (!slug) {
      throw new BadRequestException('Slug program tidak valid');
    }

    const existing = await this.prisma.learningProgram.findUnique({
      where: { slug },
    });
    if (existing) {
      throw new ConflictException('Slug program sudah digunakan');
    }

    try {
      return await this.prisma.learningProgram.create({
        data: {
          name: dto.name,
          slug,
          description: dto.description ?? null,
          isActive: dto.isActive ?? true,
        },
      });
    } catch (err) {
      if (this.isUniqueConstraintError(err)) {
        throw new ConflictException('Nama atau slug program sudah digunakan');
      }
      throw err;
    }
  }

  async updateProgram(id: number, dto: UpdateProgramDto) {
    const existing = await this.prisma.learningProgram.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Program belajar dengan ID ${id} tidak ditemukan`);
    }

    const nextSlug = dto.slug?.trim() ? slugify(dto.slug) : undefined;
    if (nextSlug && nextSlug !== existing.slug) {
      const conflict = await this.prisma.learningProgram.findUnique({
        where: { slug: nextSlug },
      });
      if (conflict && conflict.id !== id) {
        throw new ConflictException('Slug program sudah digunakan');
      }
    }

    try {
      return await this.prisma.learningProgram.update({
        where: { id },
        data: {
          ...(dto.name !== undefined && { name: dto.name }),
          ...(nextSlug !== undefined && { slug: nextSlug }),
          ...(dto.description !== undefined && { description: dto.description }),
          ...(dto.isActive !== undefined && { isActive: dto.isActive }),
        },
      });
    } catch (err) {
      if (this.isUniqueConstraintError(err)) {
        throw new ConflictException('Nama atau slug program sudah digunakan');
      }
      throw err;
    }
  }

  // =========================================================================
  // TryoutPackage CRUD
  // =========================================================================

  async getPackages(query: QueryPackageDto) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const where: any = {
      deletedAt: null,
      isActive: query.isActive !== undefined ? query.isActive : true,
    };

    if (query.programId !== undefined) {
      where.programId = query.programId;
    }
    if (query.programSlug !== undefined) {
      where.program = { slug: query.programSlug };
    }
    if (query.isFree !== undefined) {
      where.isFree = query.isFree;
    }

    const [data, total] = await Promise.all([
      this.prisma.tryoutPackage.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.tryoutPackage.count({ where }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getPackageDetail(id: number) {
    const pkg = await this.prisma.tryoutPackage.findUnique({
      where: { id },
      include: {
        program: true,
        subtests: {
          where: { deletedAt: null },
          orderBy: { orderIndex: 'asc' },
        },
      },
    });

    if (!pkg || pkg.deletedAt) {
      throw new NotFoundException(`Paket tryout dengan ID ${id} tidak ditemukan`);
    }

    return pkg;
  }

  async createPackage(dto: CreatePackageDto) {
    if (dto.startTime && dto.endTime) {
      const start = new Date(dto.startTime);
      const end = new Date(dto.endTime);
      if (end < start) {
        throw new BadRequestException('Waktu berakhir (endTime) tidak boleh lebih awal dari startTime');
      }
    }

    const program = await this.prisma.learningProgram.findUnique({
      where: { id: dto.programId },
    });

    if (!program || program.deletedAt) {
      throw new NotFoundException(`Program belajar dengan ID ${dto.programId} tidak ditemukan`);
    }

    return this.prisma.tryoutPackage.create({
      data: {
        programId: dto.programId,
        title: dto.title,
        description: dto.description,
        totalDurationMinutes: dto.totalDurationMinutes,
        isFree: dto.isFree ?? false,
        startTime: dto.startTime ? new Date(dto.startTime) : null,
        endTime: dto.endTime ? new Date(dto.endTime) : null,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async updatePackage(id: number, dto: UpdatePackageDto) {
    const existing = await this.prisma.tryoutPackage.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Paket tryout dengan ID ${id} tidak ditemukan`);
    }

    const effectiveStart = dto.startTime ? new Date(dto.startTime) : existing.startTime;
    const effectiveEnd = dto.endTime ? new Date(dto.endTime) : existing.endTime;
    if (effectiveStart && effectiveEnd && effectiveEnd < effectiveStart) {
      throw new BadRequestException('Waktu berakhir (endTime) tidak boleh lebih awal dari startTime');
    }

    if (dto.programId !== undefined && dto.programId !== existing.programId) {
      const program = await this.prisma.learningProgram.findUnique({
        where: { id: dto.programId },
      });
      if (!program || program.deletedAt) {
        throw new NotFoundException(`Program belajar dengan ID ${dto.programId} tidak ditemukan`);
      }
    }

    return this.prisma.tryoutPackage.update({
      where: { id },
      data: {
        ...(dto.programId !== undefined && { programId: dto.programId }),
        ...(dto.title !== undefined && { title: dto.title }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.totalDurationMinutes !== undefined && {
          totalDurationMinutes: dto.totalDurationMinutes,
        }),
        ...(dto.isFree !== undefined && { isFree: dto.isFree }),
        ...(dto.startTime !== undefined && { startTime: new Date(dto.startTime) }),
        ...(dto.endTime !== undefined && { endTime: new Date(dto.endTime) }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
    });
  }

  async deletePackage(id: number) {
    const existing = await this.prisma.tryoutPackage.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Paket tryout dengan ID ${id} tidak ditemukan`);
    }

    await this.prisma.tryoutPackage.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { message: 'Paket tryout berhasil dihapus' };
  }

  // =========================================================================
  // TryoutSubtest CRUD
  // =========================================================================

  async createSubtest(packageId: number, dto: CreateSubtestDto) {
    const pkg = await this.prisma.tryoutPackage.findUnique({
      where: { id: packageId },
    });

    if (!pkg || pkg.deletedAt) {
      throw new NotFoundException(`Paket tryout dengan ID ${packageId} tidak ditemukan`);
    }

    return this.prisma.tryoutSubtest.create({
      data: {
        packageId,
        subtestName: dto.subtestName,
        durationMinutes: dto.durationMinutes,
        questionCount: dto.questionCount ?? 0,
        orderIndex: dto.orderIndex ?? 0,
      },
    });
  }

  async getSubtests(packageId: number) {
    const pkg = await this.prisma.tryoutPackage.findUnique({
      where: { id: packageId },
    });

    if (!pkg || pkg.deletedAt) {
      throw new NotFoundException(`Paket tryout dengan ID ${packageId} tidak ditemukan`);
    }

    return this.prisma.tryoutSubtest.findMany({
      where: { packageId, deletedAt: null },
      orderBy: { orderIndex: 'asc' },
    });
  }

  async updateSubtest(id: number, dto: UpdateSubtestDto) {
    const existing = await this.prisma.tryoutSubtest.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Subtes tryout dengan ID ${id} tidak ditemukan`);
    }

    return this.prisma.tryoutSubtest.update({
      where: { id },
      data: {
        ...(dto.subtestName !== undefined && { subtestName: dto.subtestName }),
        ...(dto.durationMinutes !== undefined && { durationMinutes: dto.durationMinutes }),
        ...(dto.questionCount !== undefined && { questionCount: dto.questionCount }),
        ...(dto.orderIndex !== undefined && { orderIndex: dto.orderIndex }),
      },
    });
  }

  async deleteSubtest(id: number) {
    const existing = await this.prisma.tryoutSubtest.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Subtes tryout dengan ID ${id} tidak ditemukan`);
    }

    await this.prisma.tryoutSubtest.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { message: 'Subtes tryout berhasil dihapus' };
  }

  // =========================================================================
  // TryoutQuestion & TryoutOption CRUD
  // =========================================================================

  async createQuestion(subtestId: number, dto: CreateQuestionDto) {
    if (!dto.options || dto.options.length === 0) {
      throw new BadRequestException('Soal harus memiliki minimal satu pilihan jawaban');
    }

    const qType = dto.questionType ?? QuestionType.MULTIPLE_CHOICE;
    const correctCount = dto.options.filter((opt) => Boolean(opt.isCorrect)).length;

    if (qType === QuestionType.MULTIPLE_CHOICE && correctCount !== 1) {
      throw new BadRequestException(
        'Soal MULTIPLE_CHOICE harus memiliki tepat satu pilihan jawaban yang benar',
      );
    }

    if (qType === QuestionType.COMPLEX_MULTIPLE_CHOICE && correctCount < 1) {
      throw new BadRequestException(
        'Soal COMPLEX_MULTIPLE_CHOICE harus memiliki minimal satu pilihan jawaban yang benar',
      );
    }

    const subtest = await this.prisma.tryoutSubtest.findUnique({
      where: { id: subtestId },
    });

    if (!subtest || subtest.deletedAt) {
      throw new NotFoundException(`Subtes tryout dengan ID ${subtestId} tidak ditemukan`);
    }

    return this.prisma.tryoutQuestion.create({
      data: {
        subtestId,
        questionText: dto.questionText,
        imageUrl: dto.imageUrl ?? null,
        questionType: qType,
        explanationText: dto.explanationText ?? null,
        difficultyWeight: dto.difficultyWeight ?? 1.0,
        orderIndex: dto.orderIndex ?? 0,
        options: {
          create: dto.options.map((opt) => ({
            optionLabel: opt.optionLabel,
            optionText: opt.optionText,
            imageUrl: opt.imageUrl ?? null,
            isCorrect: Boolean(opt.isCorrect),
          })),
        },
      },
      include: {
        options: true,
      },
    });
  }

  async getQuestionsBySubtest(subtestId: number) {
    const subtest = await this.prisma.tryoutSubtest.findUnique({
      where: { id: subtestId },
    });

    if (!subtest || subtest.deletedAt) {
      throw new NotFoundException(`Subtes tryout dengan ID ${subtestId} tidak ditemukan`);
    }

    const questions = await this.prisma.tryoutQuestion.findMany({
      where: { subtestId, deletedAt: null },
      include: {
        options: {
          where: { deletedAt: null },
        },
      },
      orderBy: { orderIndex: 'asc' },
    });

    // Sanitize answer keys and explanations on public preview endpoint
    return questions.map((q: any) => {
      const { explanationText: _omitExplanation, ...restQ } = q;
      return {
        ...restQ,
        options: Array.isArray(q.options)
          ? q.options.map((opt: any) => {
              const { isCorrect: _omitCorrect, ...restOpt } = opt;
              return restOpt;
            })
          : [],
      };
    });
  }

  async updateQuestion(id: number, dto: UpdateQuestionDto) {
    const existing = await this.prisma.tryoutQuestion.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Soal tryout dengan ID ${id} tidak ditemukan`);
    }

    return this.prisma.tryoutQuestion.update({
      where: { id },
      data: {
        ...(dto.questionText !== undefined && { questionText: dto.questionText }),
        ...(dto.imageUrl !== undefined && { imageUrl: dto.imageUrl }),
        ...(dto.questionType !== undefined && { questionType: dto.questionType }),
        ...(dto.explanationText !== undefined && { explanationText: dto.explanationText }),
        ...(dto.difficultyWeight !== undefined && { difficultyWeight: dto.difficultyWeight }),
        ...(dto.orderIndex !== undefined && { orderIndex: dto.orderIndex }),
      },
    });
  }

  async deleteQuestion(id: number) {
    const existing = await this.prisma.tryoutQuestion.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Soal tryout dengan ID ${id} tidak ditemukan`);
    }

    await this.prisma.tryoutQuestion.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return { message: 'Soal tryout berhasil dihapus' };
  }

  async updateOption(id: number, dto: UpdateOptionDto) {
    const existing = await this.prisma.tryoutOption.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Opsi jawaban dengan ID ${id} tidak ditemukan`);
    }

    return this.prisma.tryoutOption.update({
      where: { id },
      data: {
        ...(dto.optionLabel !== undefined && { optionLabel: dto.optionLabel }),
        ...(dto.optionText !== undefined && { optionText: dto.optionText }),
        ...(dto.imageUrl !== undefined && { imageUrl: dto.imageUrl }),
        ...(dto.isCorrect !== undefined && { isCorrect: dto.isCorrect }),
      },
    });
  }

  // =========================================================================
  // Leaderboard (Weighted Score DESC, Duration Milliseconds ASC)
  // =========================================================================

  async getLeaderboard(packageId: number, query: QueryLeaderboardDto) {
    const pkg = await this.prisma.tryoutPackage.findUnique({
      where: { id: packageId },
    });

    if (!pkg || pkg.deletedAt) {
      throw new NotFoundException(`Paket tryout dengan ID ${packageId} tidak ditemukan`);
    }

    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));

    const where = {
      packageId,
      status: { in: [TryoutAttemptStatus.SUBMITTED, TryoutAttemptStatus.EVALUATED] },
      user: { deletedAt: null },
    };

    const [attempts, total] = await Promise.all([
      this.prisma.userTryoutAttempt.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              uuid: true,
              username: true,
            },
          },
        },
        orderBy: [{ totalScore: 'desc' }, { finishedAt: 'asc' }],
      }),
      this.prisma.userTryoutAttempt.count({ where }),
    ]);

    const normalized = (attempts ?? [])
      .filter((row: any) => !row.deletedAt)
      .map((row: any) => {
        let durationMs = 0;
        if (typeof row.durationMs === 'number') {
          durationMs = Math.max(0, row.durationMs);
        } else if (row.finishedAt && row.startedAt) {
          durationMs = Math.max(
            0,
            new Date(row.finishedAt).getTime() - new Date(row.startedAt).getTime(),
          );
        } else if (typeof row.durationSeconds === 'number') {
          durationMs = Math.max(0, row.durationSeconds * 1000);
        }

        const durationSeconds =
          typeof row.durationSeconds === 'number'
            ? row.durationSeconds
            : Math.round(durationMs / 1000);

        return {
          attemptId: row.attemptId ?? row.id,
          userId: row.userId,
          username: row.username ?? row.user?.username ?? null,
          totalScore: Number(row.totalScore ?? 0),
          totalCorrect: row.totalCorrect ?? 0,
          totalWrong: row.totalWrong ?? 0,
          durationSeconds,
          durationMs,
          startedAt: row.startedAt,
          finishedAt: row.finishedAt,
        };
      });

    // Strict tie-breaking: Score DESC, then Duration in milliseconds ASC
    normalized.sort((a, b) => {
      if (b.totalScore !== a.totalScore) {
        return b.totalScore - a.totalScore;
      }
      return a.durationMs - b.durationMs;
    });

    const skip = (page - 1) * limit;
    const paged = normalized.slice(skip, skip + limit).map((item, idx) => ({
      rank: skip + idx + 1,
      ...item,
    }));

    const effectiveTotal = Math.max(total ?? 0, normalized.length);

    return {
      data: paged,
      rankings: paged,
      total: effectiveTotal,
      page,
      limit,
      totalPages: Math.ceil(effectiveTotal / limit),
    };
  }
}
