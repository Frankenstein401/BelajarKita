import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AttemptService } from './attempt.service.js';
import { AttemptController } from './attempt.controller.js';

@Module({
  imports: [PrismaModule],
  controllers: [AttemptController],
  providers: [AttemptService],
  exports: [AttemptService],
})
export class AttemptModule {}
