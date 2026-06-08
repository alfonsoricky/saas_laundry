import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SystemConfigService {
  constructor(private prisma: PrismaService) {}

  async getAllConfigs() {
    return this.prisma.systemConfig.findMany();
  }

  async getConfig(key: string) {
    return this.prisma.systemConfig.findUnique({ where: { key } });
  }

  async updateConfig(key: string, value: string) {
    return this.prisma.systemConfig.update({
      where: { key },
      data: { value },
    });
  }
}
