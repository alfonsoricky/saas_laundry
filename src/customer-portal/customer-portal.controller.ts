import { Controller, Get, Param, Query, ParseIntPipe, UseGuards, Request } from '@nestjs/common';
import { CustomerPortalService } from './customer-portal.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TenantRolesGuard } from '../auth/tenant-roles.guard';
import { Roles } from '../auth/roles.decorator';

@UseGuards(JwtAuthGuard, TenantRolesGuard)
@Controller('portal')
export class CustomerPortalController {
  constructor(private readonly portalService: CustomerPortalService) {}

  @Get('orders')
  @Roles('CUSTOMER')
  getMyOrders(
    @Request() req: any,
    @Query('organizationId', ParseIntPipe) organizationId: number,
  ) {
    return this.portalService.getMyOrders(req.user.userId, organizationId);
  }

  @Get('orders/:id')
  @Roles('CUSTOMER')
  getOrderDetails(
    @Request() req: any,
    @Param('id', ParseIntPipe) id: number,
    @Query('organizationId', ParseIntPipe) organizationId: number, // Tetap dibutuhkan Guard
  ) {
    return this.portalService.getOrderDetails(req.user.userId, id);
  }
}
