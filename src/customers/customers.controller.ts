import { Controller, Get, Post, Body, Query, ParseIntPipe, UseGuards } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TenantRolesGuard } from '../auth/tenant-roles.guard';
import { Roles } from '../auth/roles.decorator';

@UseGuards(JwtAuthGuard, TenantRolesGuard)
@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Post()
  @Roles('OWNER', 'MANAGER', 'STAFF')
  createCustomer(
    @Body('organizationId', ParseIntPipe) organizationId: number,
    @Body('name') name: string,
    @Body('phone') phone?: string,
    @Body('address') address?: string,
    @Body('email') email?: string,
    @Body('password') password?: string,
  ) {
    return this.customersService.createCustomer(organizationId, name, phone, address, email, password);
  }

  @Get()
  @Roles('OWNER', 'MANAGER', 'STAFF')
  getCustomers(@Query('organizationId', ParseIntPipe) organizationId: number) {
    return this.customersService.getCustomers(organizationId);
  }
}
