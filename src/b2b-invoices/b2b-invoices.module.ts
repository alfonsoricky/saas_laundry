import { Module } from '@nestjs/common';
import { B2bInvoicesService } from './b2b-invoices.service';
import { B2bInvoicesController } from './b2b-invoices.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [B2bInvoicesService],
  controllers: [B2bInvoicesController],
  exports: [B2bInvoicesService],
})
export class B2bInvoicesModule {}
