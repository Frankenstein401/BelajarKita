import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { UserModule } from '../user/user.module.js';
import { WalletModule } from '../wallet/wallet.module.js';
import { DiscussionController } from './discussion.controller.js';
import { DiscussionService } from './discussion.service.js';

@Module({
  imports: [PrismaModule, WalletModule, UserModule, NotificationModule],
  controllers: [DiscussionController],
  providers: [DiscussionService],
  exports: [DiscussionService],
})
export class DiscussionModule {}
