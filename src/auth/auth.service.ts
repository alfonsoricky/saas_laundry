import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { Prisma } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private prisma: PrismaService,
  ) {}

  async register(data: Prisma.UserCreateInput) {
    const user = await this.usersService.create(data);
    const { password, ...result } = user;
    return result;
  }

  async login(email: string, pass: string) {
    const user = await this.usersService.findByEmail(email);
    
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(pass, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Fetch roles dynamically from OrganizationMember
    const memberships = await this.prisma.organizationMember.findMany({
      where: { userId: user.id },
      include: { role: true, organization: true },
    });

    const roles = memberships.map(m => m.role.name);
    const orgId = memberships.length > 0 ? memberships[0].organizationId : null;

    // Fallback: check for hardcoded super admin
    if (email === 'admin@admin.com' && !roles.includes('SUPER_ADMIN')) {
      roles.push('SUPER_ADMIN');
    }

    const payload = { sub: user.id, email: user.email, roles, orgId };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        roles,
        orgId,
      }
    };
  }
}
