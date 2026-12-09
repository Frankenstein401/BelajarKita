import { Module } from '@nestjs/common';
import { MembershipService } from './membership.service.js';
import { MembershipController } from './membership.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [MembershipController],
  providers: [MembershipService],
  exports: [MembershipService],
})
export class MembershipModule {}
