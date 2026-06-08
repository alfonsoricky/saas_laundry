import { Controller, Get, Post, Body, Param, Query, ParseIntPipe, UseGuards, Patch } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TenantRolesGuard } from '../auth/tenant-roles.guard';
import { Roles } from '../auth/roles.decorator';

@UseGuards(JwtAuthGuard, TenantRolesGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @Roles('OWNER', 'MANAGER', 'STAFF')
  createOrder(
    @Body('organizationId', ParseIntPipe) organizationId: number,
    @Body('customerId', ParseIntPipe) customerId: number,
    @Body('items') items: { serviceItemId: number; quantity: number }[],
  ) {
    return this.ordersService.createOrder(organizationId, customerId, items);
  }

  @Get()
  @Roles('OWNER', 'MANAGER', 'STAFF')
  getOrders(@Query('organizationId', ParseIntPipe) organizationId: number) {
    return this.ordersService.getOrders(organizationId);
  }

  @Patch(':id/status')
  @Roles('OWNER', 'MANAGER', 'STAFF')
  updateOrderStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('organizationId', ParseIntPipe) organizationId: number, // Digunakan oleh TenantRolesGuard
    @Body('status') status: string,
  ) {
    return this.ordersService.updateOrderStatus(id, status);
  }

  @Patch(':id/payment')
  @Roles('OWNER', 'MANAGER', 'STAFF')
  updatePaymentStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('organizationId', ParseIntPipe) organizationId: number, 
    @Body('status') status: string,
  ) {
    return this.ordersService.updatePaymentStatus(id, status);
  }

  // --- PHASE 5: Advanced B2B Operations ---

  @Patch('items/:itemId/status')
  @Roles('OWNER', 'MANAGER', 'STAFF')
  updateItemStatus(
    @Param('itemId', ParseIntPipe) itemId: number,
    @Body('organizationId', ParseIntPipe) organizationId: number, // Digunakan oleh Guard
    @Body('status') status: string,
    @Body('note') note?: string,
  ) {
    return this.ordersService.updateItemStatus(itemId, status, note);
  }

  @Post(':id/items/:itemId/split')
  @Roles('OWNER', 'MANAGER') // Staff mungkin butuh izin khusus atau manager saja
  splitItem(
    @Param('itemId', ParseIntPipe) itemId: number,
    @Body('organizationId', ParseIntPipe) organizationId: number, // Digunakan oleh Guard
    @Body('quantity') quantity: number,
    @Body('newStatus') newStatus: string,
    @Body('note') note?: string,
  ) {
    return this.ordersService.splitItem(itemId, quantity, newStatus, note);
  }
}
