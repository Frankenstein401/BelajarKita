import { Module } from '@nestjs/common';
import { LessonController } from './lesson.controller.js';
import { LessonService } from './lesson.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [LessonController],
  providers: [LessonService],
  exports: [LessonService],
})
export class LessonModule {}
