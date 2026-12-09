import { Module } from '@nestjs/common';
import { CoinPackageService } from './coin-package.service.js';
import { CoinPackageController } from './coin-package.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [CoinPackageController],
  providers: [CoinPackageService],
  exports: [CoinPackageService],
})
export class CoinPackageModule {}
