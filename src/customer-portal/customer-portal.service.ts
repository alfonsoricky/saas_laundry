import { Injectable, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CustomerPortalService {
  constructor(private prisma: PrismaService) {}

  async getMyOrders(userId: number, organizationId: number) {
    // Cari customer profile user ini di organisasi terkait
    const customer = await this.prisma.customer.findFirst({
      where: { userId, organizationId },
    });

    if (!customer) {
      throw new ForbiddenException('Anda belum terdaftar sebagai pelanggan di Laundry ini.');
    }

    return this.prisma.order.findMany({
      where: { customerId: customer.id, organizationId },
      include: {
        items: {
          include: { serviceItem: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getOrderDetails(userId: number, orderId: number) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: {
        customer: true,
        items: {
          include: { serviceItem: true },
        },
        organization: {
          select: { name: true, slug: true },
        },
      },
    });

    if (!order) throw new BadRequestException('Order not found');

    if (order.customer.userId !== userId) {
      throw new ForbiddenException('Anda tidak memiliki akses ke pesanan ini.');
    }

    return order;
  }
}
