import { Controller, Get, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { SystemConfigService } from './system-config.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('system-config')
export class SystemConfigController {
  constructor(private readonly systemConfigService: SystemConfigService) {}

  @Get()
  getAllConfigs() {
    return this.systemConfigService.getAllConfigs();
  }

  @Get(':key')
  getConfig(@Param('key') key: string) {
    return this.systemConfigService.getConfig(key);
  }

  // TODO: Add RoleGuard to ensure only SUPER_ADMIN can patch this
  @Patch(':key')
  updateConfig(@Param('key') key: string, @Body('value') value: string) {
    return this.systemConfigService.updateConfig(key, value);
  }
}
