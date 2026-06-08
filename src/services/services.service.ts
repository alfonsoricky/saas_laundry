import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ServiceUnitType } from '@prisma/client';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  async createCategory(organizationId: number, name: string, description?: string) {
    const existing = await this.prisma.serviceCategory.findUnique({
      where: { organizationId_name: { organizationId, name } },
    });
    if (existing) {
      throw new BadRequestException('Kategori dengan nama ini sudah ada.');
    }
    return this.prisma.serviceCategory.create({
      data: { organizationId, name, description },
    });
  }

  async createItem(
    organizationId: number,
    categoryId: number,
    name: string,
    price: number,
    unitType: ServiceUnitType,
    estimatedDays?: number,
    estimatedHours?: number,
  ) {
    // Verifikasi kategori
    const category = await this.prisma.serviceCategory.findFirst({
      where: { id: categoryId, organizationId },
    });
    if (!category) {
      throw new BadRequestException('Kategori tidak ditemukan atau tidak dimiliki oleh Tenant ini.');
    }

    return this.prisma.serviceItem.create({
      data: {
        organizationId,
        categoryId,
        name,
        price,
        unitType,
        estimatedDays,
        estimatedHours,
      },
    });
  }

  async getCatalog(organizationId: number) {
    return this.prisma.serviceCategory.findMany({
      where: { organizationId },
      include: {
        services: true,
      },
    });
  }
}
