import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { OrganizationsService } from './organizations.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Post()
  create(@Request() req: any, @Body('name') name: string) {
    return this.organizationsService.create(req.user.userId, name);
  }

  @Get()
  findAll(@Request() req: any) {
    return this.organizationsService.findAllForUser(req.user.userId);
  }
}
