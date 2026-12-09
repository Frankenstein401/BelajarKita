import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { TryoutAttemptStatus } from '../generated/prisma/enums.js';
import { SaveAnswerDto } from './dto/save-answer.dto.js';

@Injectable()
export class AttemptService {
  // In-flight submission lock per attemptId to prevent concurrent double evaluation from duplicate tabs
  private readonly activeSubmissions = new Set<number>();
  // In-flight start lock per userId:packageId to prevent duplicate ONGOING attempts on double-click
  private readonly activeStarts = new Set<string>();

  constructor(private readonly prisma: PrismaService) {}

  private isRecordNotFoundError(err: unknown): boolean {
    if (!err || typeof err !== 'object') return false;
    return (err as { code?: string }).code === 'P2025';
  }

  private sanitizeExamPackage(pkg: any) {
    if (!pkg) return pkg;
    return {
      ...pkg,
      subtests: Array.isArray(pkg.subtests)
        ? pkg.subtests.map((subtest: any) => ({
            ...subtest,
            questions: Array.isArray(subtest.questions)
              ? subtest.questions.map((question: any) => {
                  const { explanationText: _omitExplanation, ...restQuestion } = question;
                  return {
                    ...restQuestion,
                    options: Array.isArray(question.options)
                      ? question.options.map((option: any) => {
                          const { isCorrect: _omitCorrect, ...restOption } = option;
                          return restOption;
                        })
                      : [],
                  };
                })
              : [],
          }))
        : undefined,
    };
  }

  private computeRemainingSeconds(startedAt: Date | string, totalDurationMinutes: number): number {
    const startMs = new Date(startedAt).getTime();
    const deadlineMs = startMs + totalDurationMinutes * 60 * 1000;
    return Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000));
  }

  private isAttemptExpired(startedAt: Date | string, totalDurationMinutes: number): boolean {
    const startMs = new Date(startedAt).getTime();
    const deadlineMs = startMs + totalDurationMinutes * 60 * 1000;
    return Date.now() > deadlineMs;
  }

  async startAttempt(userId: number, packageId: number) {
    const pkg = await this.prisma.tryoutPackage.findUnique({
      where: { id: packageId },
    });

    if (!pkg || pkg.deletedAt) {
      throw new NotFoundException(`Paket tryout dengan ID ${packageId} tidak ditemukan`);
    }

    if (!pkg.isActive) {
      throw new BadRequestException('Paket tryout tidak aktif');
    }

    const now = new Date();
    if (pkg.startTime && now < new Date(pkg.startTime)) {
      throw new BadRequestException('Paket tryout belum dimulai (not started)');
    }
    if (pkg.endTime && now > new Date(pkg.endTime)) {
      throw new BadRequestException('Paket tryout telah berakhir (expired)');
    }

    const lockKey = `${userId}:${packageId}`;
    if (this.activeStarts.has(lockKey)) {
      throw new BadRequestException('Sesi tryout sedang disiapkan, mohon tunggu');
    }

    this.activeStarts.add(lockKey);
    try {
      const existingOngoing = await this.prisma.userTryoutAttempt.findFirst({
        where: {
          userId,
          packageId,
          status: TryoutAttemptStatus.ONGOING,
        },
      });

      if (existingOngoing) {
        return existingOngoing;
      }

      return await this.prisma.userTryoutAttempt.create({
        data: {
          userId,
          packageId,
          status: TryoutAttemptStatus.ONGOING,
          totalScore: 0,
          totalCorrect: 0,
          totalWrong: 0,
          startedAt: new Date(),
        },
      });
    } finally {
      this.activeStarts.delete(lockKey);
    }
  }

  async getMyAttempts(userId: number, page = 1, limit = 20) {
    const safePage = Math.max(1, Number(page) || 1);
    const safeLimit = Math.min(100, Math.max(1, Number(limit) || 20));
    const skip = (safePage - 1) * safeLimit;

    const where = { userId };

    const [data, total] = await Promise.all([
      this.prisma.userTryoutAttempt.findMany({
        where,
        skip,
        take: safeLimit,
        include: {
          tryoutPackage: {
            select: {
              id: true,
              uuid: true,
              title: true,
              totalDurationMinutes: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.userTryoutAttempt.count({ where }),
    ]);

    return {
      data,
      total,
      page: safePage,
      limit: safeLimit,
      totalPages: Math.ceil(total / safeLimit),
    };
  }

  async getAttemptDetail(userId: number, attemptId: number) {
    const attempt = await this.prisma.userTryoutAttempt.findUnique({
      where: { id: attemptId },
      include: {
        tryoutPackage: {
          include: {
            subtests: {
              where: { deletedAt: null },
              orderBy: { orderIndex: 'asc' },
              include: {
                questions: {
                  where: { deletedAt: null },
                  orderBy: { orderIndex: 'asc' },
                  include: {
                    options: {
                      where: { deletedAt: null },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!attempt) {
      throw new NotFoundException(`Attempt dengan ID ${attemptId} tidak ditemukan`);
    }

    if (attempt.userId !== userId) {
      throw new ForbiddenException('Anda tidak memiliki akses ke attempt ini');
    }

    let remainingSeconds: number | undefined;
    if (
      attempt.status === TryoutAttemptStatus.ONGOING &&
      attempt.startedAt &&
      attempt.tryoutPackage?.totalDurationMinutes
    ) {
      remainingSeconds = this.computeRemainingSeconds(
        attempt.startedAt,
        attempt.tryoutPackage.totalDurationMinutes,
      );
    }

    const sanitizedPackage =
      attempt.status === TryoutAttemptStatus.ONGOING
        ? this.sanitizeExamPackage(attempt.tryoutPackage)
        : attempt.tryoutPackage;

    return {
      ...attempt,
      ...(sanitizedPackage !== undefined && { tryoutPackage: sanitizedPackage }),
      ...(remainingSeconds !== undefined && { remainingSeconds }),
    };
  }

  async getAttemptExam(userId: number, attemptId: number) {
    const attempt = await this.prisma.userTryoutAttempt.findUnique({
      where: { id: attemptId },
      include: {
        tryoutPackage: {
          include: {
            subtests: {
              where: { deletedAt: null },
              orderBy: { orderIndex: 'asc' },
              include: {
                questions: {
                  where: { deletedAt: null },
                  orderBy: { orderIndex: 'asc' },
                  include: {
                    options: {
                      where: { deletedAt: null },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!attempt) {
      throw new NotFoundException(`Attempt dengan ID ${attemptId} tidak ditemukan`);
    }

    if (attempt.userId !== userId) {
      throw new ForbiddenException('Anda tidak memiliki akses ke ujian ini');
    }

    const sanitizedPackage = this.sanitizeExamPackage(attempt.tryoutPackage);
    const remainingSeconds =
      attempt.status === TryoutAttemptStatus.ONGOING &&
      attempt.startedAt &&
      attempt.tryoutPackage?.totalDurationMinutes
        ? this.computeRemainingSeconds(
            attempt.startedAt,
            attempt.tryoutPackage.totalDurationMinutes,
          )
        : 0;

    return {
      id: attempt.id,
      uuid: attempt.uuid,
      userId: attempt.userId,
      packageId: attempt.packageId,
      status: attempt.status,
      startedAt: attempt.startedAt,
      remainingSeconds,
      tryoutPackage: sanitizedPackage,
      subtests: sanitizedPackage?.subtests ?? [],
    };
  }

  async saveAnswer(userId: number, attemptId: number, dto: SaveAnswerDto) {
    const attempt = await this.prisma.userTryoutAttempt.findUnique({
      where: { id: attemptId },
      include: {
        tryoutPackage: true,
      },
    });

    if (!attempt) {
      throw new NotFoundException(`Attempt dengan ID ${attemptId} tidak ditemukan`);
    }

    if (attempt.userId !== userId) {
      throw new ForbiddenException('Anda tidak memiliki akses ke attempt ini');
    }

    if (attempt.status !== TryoutAttemptStatus.ONGOING) {
      throw new BadRequestException('Attempt sudah disubmit dan jawaban tidak dapat diubah');
    }

    if (attempt.startedAt && attempt.tryoutPackage?.totalDurationMinutes) {
      if (this.isAttemptExpired(attempt.startedAt, attempt.tryoutPackage.totalDurationMinutes)) {
        throw new BadRequestException('Waktu habis (time limit exceeded)');
      }
    }

    let isCorrect = false;

    if (dto.selectedOptionId !== undefined && dto.selectedOptionId !== null) {
      const option = await this.prisma.tryoutOption.findUnique({
        where: { id: dto.selectedOptionId },
        include: {
          question: {
            include: {
              subtest: { select: { packageId: true } },
            },
          },
        },
      });

      if (!option || option.deletedAt) {
        await this.prisma.tryoutQuestion.findUnique({
          where: { id: dto.questionId },
        });
        throw new NotFoundException('Soal atau opsi jawaban tidak ditemukan');
      }

      if (option.questionId !== dto.questionId) {
        throw new BadRequestException('Opsi tidak sesuai dengan soal');
      }

      const optionPackageId = (option as any).question?.subtest?.packageId;
      if (optionPackageId !== undefined && optionPackageId !== attempt.packageId) {
        throw new BadRequestException('Soal tidak termasuk dalam paket tryout ini');
      }

      isCorrect = Boolean(option.isCorrect);
    } else {
      const question = await this.prisma.tryoutQuestion.findUnique({
        where: { id: dto.questionId },
        include: {
          subtest: { select: { packageId: true } },
        },
      });

      if (!question || question.deletedAt) {
        throw new NotFoundException(`Soal dengan ID ${dto.questionId} tidak ditemukan`);
      }

      const questionPackageId = (question as any).subtest?.packageId;
      if (questionPackageId !== undefined && questionPackageId !== attempt.packageId) {
        throw new BadRequestException('Soal tidak termasuk dalam paket tryout ini');
      }

      isCorrect = false;
    }

    return this.prisma.userTryoutAnswer.upsert({
      where: {
        attemptId_questionId: {
          attemptId,
          questionId: dto.questionId,
        },
      },
      create: {
        attemptId,
        questionId: dto.questionId,
        selectedOptionId: dto.selectedOptionId ?? null,
        isDoubtful: dto.isDoubtful ?? false,
        isCorrect,
        answeredAt: new Date(),
      },
      update: {
        selectedOptionId: dto.selectedOptionId ?? null,
        isDoubtful: dto.isDoubtful ?? false,
        isCorrect,
        answeredAt: new Date(),
      },
    });
  }

  async getAnswers(userId: number, attemptId: number) {
    const attempt = await this.prisma.userTryoutAttempt.findUnique({
      where: { id: attemptId },
    });

    if (!attempt) {
      throw new NotFoundException(`Attempt dengan ID ${attemptId} tidak ditemukan`);
    }

    if (attempt.userId !== userId) {
      throw new ForbiddenException('Anda tidak memiliki akses ke attempt ini');
    }

    return this.prisma.userTryoutAnswer.findMany({
      where: { attemptId },
    });
  }

  calculateWeightedScore(answers: Array<{ isCorrect?: boolean; question?: { difficultyWeight?: number } | null }>) {
    let totalScore = 0;
    let totalCorrect = 0;
    let totalWrong = 0;

    for (const ans of answers) {
      if (ans.isCorrect) {
        totalCorrect += 1;
        totalScore += Number(ans.question?.difficultyWeight ?? 1.0);
      } else {
        totalWrong += 1;
      }
    }

    return {
      totalScore: Math.round(totalScore * 1000) / 1000,
      totalCorrect,
      totalWrong,
    };
  }

  async calculateFinalScore(attemptId: number) {
    const attempt = await this.prisma.userTryoutAttempt.findUnique({
      where: { id: attemptId },
      include: {
        answers: {
          include: {
            question: true,
          },
        },
      },
    });

    if (!attempt) {
      throw new NotFoundException(`Attempt dengan ID ${attemptId} tidak ditemukan`);
    }

    return this.calculateWeightedScore(attempt.answers ?? []);
  }

  async submitAttempt(userId: number, attemptId: number) {
    if (this.activeSubmissions.has(attemptId)) {
      throw new BadRequestException('Attempt sedang disubmit, mohon tunggu');
    }

    this.activeSubmissions.add(attemptId);
    try {
      return await this.prisma.$transaction(async (tx) => {
        const attempt = await tx.userTryoutAttempt.findUnique({
          where: { id: attemptId },
          include: {
            tryoutPackage: true,
            answers: {
              include: {
                question: true,
              },
            },
          },
        });

        if (!attempt) {
          throw new NotFoundException(`Attempt dengan ID ${attemptId} tidak ditemukan`);
        }

        if (attempt.userId !== userId) {
          throw new ForbiddenException('Anda tidak memiliki akses untuk mensubmit attempt ini');
        }

        if (attempt.status !== TryoutAttemptStatus.ONGOING) {
          throw new BadRequestException('Attempt sudah disubmit atau dievaluasi');
        }

        const { totalScore, totalCorrect, totalWrong } = this.calculateWeightedScore(
          attempt.answers ?? [],
        );

        try {
          return await tx.userTryoutAttempt.update({
            where: {
              id: attemptId,
              status: TryoutAttemptStatus.ONGOING,
            },
            data: {
              status: TryoutAttemptStatus.EVALUATED,
              finishedAt: new Date(),
              totalScore,
              totalCorrect,
              totalWrong,
            },
          });
        } catch (err) {
          if (this.isRecordNotFoundError(err)) {
            throw new BadRequestException('Attempt sudah disubmit atau dievaluasi');
          }
          throw err;
        }
      });
    } finally {
      this.activeSubmissions.delete(attemptId);
    }
  }

  async getReview(userId: number, attemptId: number) {
    const attempt = await this.prisma.userTryoutAttempt.findUnique({
      where: { id: attemptId },
      include: {
        tryoutPackage: true,
        answers: {
          include: {
            selectedOption: true,
            question: {
              include: {
                options: {
                  where: { deletedAt: null },
                },
              },
            },
          },
        },
      },
    });

    if (!attempt) {
      throw new NotFoundException(`Attempt dengan ID ${attemptId} tidak ditemukan`);
    }

    if (attempt.userId !== userId) {
      throw new ForbiddenException('Anda tidak memiliki akses ke review attempt ini');
    }

    if (attempt.status === TryoutAttemptStatus.ONGOING) {
      throw new ForbiddenException(
        'Attempt masih berlangsung; review dan kunci jawaban belum dapat diakses',
      );
    }

    return attempt;
  }
}
