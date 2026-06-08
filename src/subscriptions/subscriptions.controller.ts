import { Controller, Post, Get, Body, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { SubscriptionsService } from './subscriptions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  @Post()
  subscribe(
    @Body('organizationId', ParseIntPipe) organizationId: number,
    @Body('packageId', ParseIntPipe) packageId: number,
  ) {
    return this.subscriptionsService.subscribe(organizationId, packageId);
  }

  @Get('active/:organizationId')
  getActiveSubscription(@Param('organizationId', ParseIntPipe) organizationId: number) {
    return this.subscriptionsService.getActiveSubscription(organizationId);
  }
}
