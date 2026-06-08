import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async createOrder(
    organizationId: number,
    customerId: number,
    items: { serviceItemId: number; quantity: number }[],
  ) {
    // Verifikasi customer
    const customer = await this.prisma.customer.findFirst({
      where: { id: customerId, organizationId },
    });
    if (!customer) throw new BadRequestException('Customer not found');

    // Generate Invoice Number INV-YYYYMMDD-XXXX
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const count = await this.prisma.order.count({ where: { organizationId } });
    const invoiceNumber = `INV-${dateStr}-${(count + 1).toString().padStart(4, '0')}`;

    // Hitung total dan persiapkan data item
    let totalAmount = 0;
    const orderItemsData = [];

    for (const item of items) {
      const service = await this.prisma.serviceItem.findFirst({
        where: { id: item.serviceItemId, organizationId },
      });
      if (!service) throw new BadRequestException(`Service item ${item.serviceItemId} not found`);

      const price = Number(service.price);
      const subtotal = price * item.quantity;
      totalAmount += subtotal;

      orderItemsData.push({
        serviceItemId: item.serviceItemId,
        quantity: item.quantity,
        price,
        subtotal,
      });
    }

    return this.prisma.order.create({
      data: {
        invoiceNumber,
        organizationId,
        customerId,
        totalAmount,
        paymentStatus: 'UNPAID',
        orderStatus: 'DITERIMA', // Default status
        items: {
          create: orderItemsData,
        },
      },
      include: {
        items: true,
      },
    });
  }

  async getOrders(organizationId: number) {
    return this.prisma.order.findMany({
      where: { organizationId },
      include: {
        customer: true,
        items: {
          include: { serviceItem: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateOrderStatus(id: number, orderStatus: string) {
    return this.prisma.order.update({
      where: { id },
      data: { orderStatus },
    });
  }

  async updatePaymentStatus(id: number, paymentStatus: string) {
    return this.prisma.order.update({
      where: { id },
      data: { paymentStatus },
    });
  }

  // --- PHASE 5: Advanced B2B Operations ---

  async updateItemStatus(itemId: number, itemStatus: string, note?: string) {
    return this.prisma.orderItem.update({
      where: { id: itemId },
      data: { itemStatus, note },
    });
  }

  async splitItem(itemId: number, quantityToSplit: number, newStatus: string, newNote?: string) {
    const originalItem = await this.prisma.orderItem.findUnique({
      where: { id: itemId },
    });

    if (!originalItem) throw new BadRequestException('Order item not found');
    if (quantityToSplit <= 0 || quantityToSplit >= originalItem.quantity) {
      throw new BadRequestException('Invalid split quantity');
    }

    const price = Number(originalItem.price);
    const newQty = quantityToSplit;
    const remainingQty = originalItem.quantity - quantityToSplit;

    return this.prisma.$transaction(async (tx) => {
      // 1. Kurangi qty item asli
      await tx.orderItem.update({
        where: { id: itemId },
        data: {
          quantity: remainingQty,
          subtotal: remainingQty * price,
        },
      });

      // 2. Buat item baru dengan qty pecahan dan status khusus
      const newItem = await tx.orderItem.create({
        data: {
          orderId: originalItem.orderId,
          serviceItemId: originalItem.serviceItemId,
          quantity: newQty,
          price: price,
          subtotal: newQty * price,
          itemStatus: newStatus,
          note: newNote,
        },
      });

      // 3. Recalculate Order Total (just in case)
      const allItems = await tx.orderItem.findMany({ where: { orderId: originalItem.orderId } });
      const newTotal = allItems.reduce((acc, curr) => acc + Number(curr.subtotal), 0);

      await tx.order.update({
        where: { id: originalItem.orderId },
        data: { totalAmount: newTotal },
      });

      return newItem;
    });
  }
}
