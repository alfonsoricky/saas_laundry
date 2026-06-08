import { Controller, Get, Post, Body, Param, Query, ParseIntPipe, UseGuards } from '@nestjs/common';
import { B2bInvoicesService } from './b2b-invoices.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TenantRolesGuard } from '../auth/tenant-roles.guard';
import { Roles } from '../auth/roles.decorator';

@UseGuards(JwtAuthGuard, TenantRolesGuard)
@Controller('b2b-invoices')
export class B2bInvoicesController {
  constructor(private readonly invoicesService: B2bInvoicesService) {}

  @Get('unpaid-orders')
  @Roles('OWNER', 'MANAGER', 'STAFF')
  getUnpaidOrders(
    @Query('organizationId', ParseIntPipe) organizationId: number,
    @Query('customerId', ParseIntPipe) customerId: number,
  ) {
    return this.invoicesService.getUnpaidOrdersForB2b(organizationId, customerId);
  }

  @Post()
  @Roles('OWNER', 'MANAGER')
  createInvoice(
    @Body('organizationId', ParseIntPipe) organizationId: number,
    @Body('customerId', ParseIntPipe) customerId: number,
    @Body('orderIds') orderIds: number[],
    @Body('periodMonth', ParseIntPipe) periodMonth: number,
    @Body('periodYear', ParseIntPipe) periodYear: number,
  ) {
    return this.invoicesService.createB2bInvoice(organizationId, customerId, orderIds, periodMonth, periodYear);
  }

  @Post(':id/pay')
  @Roles('OWNER', 'MANAGER')
  payInvoice(
    @Param('id', ParseIntPipe) id: number,
    @Body('organizationId', ParseIntPipe) organizationId: number, // Digunakan oleh Guard
  ) {
    return this.invoicesService.payB2bInvoice(id);
  }
}
