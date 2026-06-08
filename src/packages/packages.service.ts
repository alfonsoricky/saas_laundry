import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PackagesService {
  constructor(private prisma: PrismaService) {}

  async getAllPackages() {
    return this.prisma.package.findMany({
      include: {
        features: {
          include: {
            feature: true,
          },
        },
      },
    });
  }

  async getPackageById(id: number) {
    return this.prisma.package.findUnique({
      where: { id },
      include: {
        features: {
          include: {
            feature: true,
          },
        },
      },
    });
  }
}
