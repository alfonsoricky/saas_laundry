import { Controller, Get, Post, Body, Param, ParseIntPipe, UseGuards, Query } from '@nestjs/common';
import { BillingService } from './billing.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Get('invoices')
  getInvoices(@Query('organizationId', ParseIntPipe) organizationId: number) {
    return this.billingService.getInvoices(organizationId);
  }

  @Post('invoices/:id/pay')
  payInvoice(
    @Param('id', ParseIntPipe) id: number,
    @Body('paymentMethod') paymentMethod: string,
  ) {
    return this.billingService.payInvoice(id, paymentMethod);
  }
}
