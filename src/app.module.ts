import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { UserModule } from './user/user.module.js';
import { WalletModule } from './wallet/wallet.module.js';
import { CoinPackageModule } from './coin-package/coin-package.module.js';
import { MembershipModule } from './membership/membership.module.js';
import { CourseModule } from './course/course.module.js';
import { LessonModule } from './lesson/lesson.module.js';
import { TryoutModule } from './tryout/tryout.module.js';
import { AttemptModule } from './attempt/attempt.module.js';
import { NotificationModule } from './notification/notification.module.js';
import { DiscussionModule } from './discussion/discussion.module.js';
import { ChatModule } from './chat/chat.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    UserModule,
    WalletModule,
    CoinPackageModule,
    MembershipModule,
    CourseModule,
    LessonModule,
    TryoutModule,
    AttemptModule,
    NotificationModule,
    DiscussionModule,
    ChatModule,
  ],
})
export class AppModule {}
