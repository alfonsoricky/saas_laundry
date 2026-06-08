import { Controller, Get, Post, Body, Query, UseGuards, Request, ParseIntPipe, BadRequestException } from '@nestjs/common';
import { ServicesService } from './services.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TenantRolesGuard } from '../auth/tenant-roles.guard';
import { Roles } from '../auth/roles.decorator';
import { ServiceUnitType } from '@prisma/client';

@UseGuards(JwtAuthGuard, TenantRolesGuard)
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post('categories')
  @Roles('OWNER', 'MANAGER')
  createCategory(
    @Body('organizationId', ParseIntPipe) organizationId: number,
    @Body('name') name: string,
    @Body('description') description?: string
  ) {
    return this.servicesService.createCategory(organizationId, name, description);
  }

  @Post('items')
  createItem(
    @Body('organizationId', ParseIntPipe) organizationId: number,
    @Body('categoryId', ParseIntPipe) categoryId: number,
    @Body('name') name: string,
    @Body('price') price: number,
    @Body('unitType') unitType: ServiceUnitType,
    @Body('estimatedDays') estimatedDays?: number,
    @Body('estimatedHours') estimatedHours?: number,
  ) {
    return this.servicesService.createItem(
      organizationId,
      categoryId,
      name,
      price,
      unitType,
      estimatedDays,
      estimatedHours
    );
  }

  @Get()
  getCatalog(@Query('organizationId') organizationIdStr: string) {
    if (!organizationIdStr) {
      throw new BadRequestException('organizationId query parameter is required');
    }
    const organizationId = parseInt(organizationIdStr, 10);
    return this.servicesService.getCatalog(organizationId);
  }
}
