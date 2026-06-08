import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class B2bInvoicesService {
  constructor(private prisma: PrismaService) {}

  async getUnpaidOrdersForB2b(organizationId: number, customerId: number) {
    return this.prisma.order.findMany({
      where: {
        organizationId,
        customerId,
        paymentStatus: 'UNPAID',
        customerInvoiceId: null, // Hanya yang belum di-rekap
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async createB2bInvoice(
    organizationId: number,
    customerId: number,
    orderIds: number[],
    periodMonth: number,
    periodYear: number,
  ) {
    if (orderIds.length === 0) {
      throw new BadRequestException('No orders selected');
    }

    // Ambil order yang terpilih
    const orders = await this.prisma.order.findMany({
      where: {
        id: { in: orderIds },
        organizationId,
        customerId,
        paymentStatus: 'UNPAID',
        customerInvoiceId: null,
      },
    });

    if (orders.length !== orderIds.length) {
      throw new BadRequestException('Some orders are invalid or already invoiced');
    }

    const totalAmount = orders.reduce((sum, order) => sum + Number(order.totalAmount), 0);

    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const count = await this.prisma.customerInvoice.count({ where: { organizationId } });
    const invoiceNumber = `REC-${dateStr}-${(count + 1).toString().padStart(4, '0')}`;

    return this.prisma.$transaction(async (tx) => {
      // 1. Create the aggregated invoice
      const invoice = await tx.customerInvoice.create({
        data: {
          invoiceNumber,
          organizationId,
          customerId,
          totalAmount,
          status: 'UNPAID',
          periodMonth,
          periodYear,
        },
      });

      // 2. Link all selected orders to this invoice
      await tx.order.updateMany({
        where: { id: { in: orderIds } },
        data: { customerInvoiceId: invoice.id },
      });

      return invoice;
    });
  }

  async payB2bInvoice(id: number) {
    const invoice = await this.prisma.customerInvoice.findUnique({
      where: { id },
      include: { orders: true },
    });

    if (!invoice) throw new BadRequestException('Invoice not found');
    if (invoice.status === 'PAID') throw new BadRequestException('Invoice already paid');

    return this.prisma.$transaction(async (tx) => {
      // 1. Update status Invoice
      const paidInvoice = await tx.customerInvoice.update({
        where: { id },
        data: { status: 'PAID' },
      });

      // 2. Update status semua Order di dalamnya
      await tx.order.updateMany({
        where: { customerInvoiceId: id },
        data: { paymentStatus: 'PAID' },
      });

      return paidInvoice;
    });
  }
}
