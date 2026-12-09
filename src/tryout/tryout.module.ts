import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AttemptModule } from '../attempt/attempt.module.js';
import { TryoutService } from './tryout.service.js';
import { TryoutController } from './tryout.controller.js';

@Module({
  imports: [PrismaModule, AttemptModule],
  controllers: [TryoutController],
  providers: [TryoutService],
  exports: [TryoutService],
})
export class TryoutModule {}
