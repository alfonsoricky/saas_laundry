import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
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

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req: any) {
    return req.user;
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
