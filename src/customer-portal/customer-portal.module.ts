import { Module } from '@nestjs/common';
import { CustomerPortalService } from './customer-portal.service';
import { CustomerPortalController } from './customer-portal.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [CustomerPortalService],
  controllers: [CustomerPortalController],
  exports: [CustomerPortalService],
})
export class CustomerPortalModule {}
