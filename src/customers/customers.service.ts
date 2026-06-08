import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class CustomersService {
  constructor(
    private prisma: PrismaService,
    private usersService: UsersService,
  ) {}

  async createCustomer(
    organizationId: number,
    name: string,
    phone?: string,
    address?: string,
    email?: string,
    password?: string,
  ) {
    let userId = null;

    // Jika ingin memberikan akses portal, buat User akun
    if (email && password) {
      try {
        const user = await this.usersService.create({ email, password, name });
        userId = user.id;

        // Assign CUSTOMER role to this organization
        const customerRole = await this.prisma.role.findUnique({ where: { name: 'CUSTOMER' } });
        if (customerRole) {
          await this.prisma.organizationMember.create({
            data: {
              userId,
              organizationId,
              roleId: customerRole.id,
            },
          });
        }
      } catch (err) {
        throw new BadRequestException('Failed to create customer user account: ' + err.message);
      }
    }

    return this.prisma.customer.create({
      data: {
        organizationId,
        name,
        phone,
        address,
        userId,
      },
    });
  }

  async getCustomers(organizationId: number) {
    return this.prisma.customer.findMany({
      where: { organizationId },
      include: {
        user: {
          select: { id: true, email: true },
        },
      },
    });
  }
}
