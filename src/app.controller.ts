import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  async getHealth() {
    try {
      await this.prisma.user.count();
      return {
        status: 'up',
        database: 'connected',
      };
    } catch (error) {
      return {
        status: 'down',
        database: 'disconnected',
        error: error.message,
      };
    }
  }
}
