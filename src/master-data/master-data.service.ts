import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MasterDataService {
  constructor(private prisma: PrismaService) {}

  async getProvinces() {
    return this.prisma.province.findMany({ include: { cities: true } });
  }

  async getCitiesByProvince(provinceId: number) {
    return this.prisma.city.findMany({ where: { provinceId } });
  }

}
