import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BillingService {
  constructor(private prisma: PrismaService) {}

  async getInvoices(organizationId: number) {
    return this.prisma.billingInvoice.findMany({
      where: {
        subscription: {
          organizationId,
        },
      },
      include: {
        subscription: {
          include: {
            package: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async payInvoice(invoiceId: number, paymentMethod: string) {
    const invoice = await this.prisma.billingInvoice.findUnique({
      where: { id: invoiceId },
    });
    if (!invoice) throw new BadRequestException('Invoice not found');
    if (invoice.status === 'PAID') throw new BadRequestException('Invoice is already paid');

    return this.prisma.billingInvoice.update({
      where: { id: invoiceId },
      data: {
        status: 'PAID',
        paidAt: new Date(),
        paymentMethod,
      },
    });
  }
}
