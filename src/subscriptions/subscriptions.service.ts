import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SubscriptionsService {
  constructor(private prisma: PrismaService) {}

  async subscribe(organizationId: number, packageId: number) {
    // 1. Dapatkan paketnya
    const pkg = await this.prisma.package.findUnique({ where: { id: packageId } });
    if (!pkg) {
      throw new BadRequestException('Package not found');
    }

    // 2. Cek apakah ada subscription aktif
    const activeSub = await this.prisma.subscription.findFirst({
      where: {
        organizationId,
        status: 'ACTIVE',
      },
    });

    if (activeSub) {
      throw new BadRequestException('Organization already has an active subscription');
    }

    // 3. Buat langganan baru (mulai hari ini, berlaku 1 bulan/tahun)
    const startDate = new Date();
    const endDate = new Date();
    if (pkg.billingCycle === 'MONTHLY') {
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    // Gunakan transaksi agar Invoice juga otomatis terbentuk
    return this.prisma.$transaction(async (tx) => {
      const subscription = await tx.subscription.create({
        data: {
          organizationId,
          packageId,
          status: 'ACTIVE',
          startDate,
          endDate,
          nextBillingDate: endDate,
        },
      });

      const invoice = await tx.billingInvoice.create({
        data: {
          subscriptionId: subscription.id,
          amount: pkg.price,
          status: 'PENDING',
          dueDate: startDate, // Bayar sekarang
        },
      });

      return { subscription, invoice };
    });
  }

  async getActiveSubscription(organizationId: number) {
    return this.prisma.subscription.findFirst({
      where: { organizationId, status: 'ACTIVE' },
      include: {
        package: {
          include: {
            features: {
              include: { feature: true },
            },
          },
        },
      },
    });
  }
}
