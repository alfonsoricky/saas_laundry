import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { OrganizationsModule } from './organizations/organizations.module';
import { MasterDataModule } from './master-data/master-data.module';
import { SystemConfigModule } from './system-config/system-config.module';
import { ServicesModule } from './services/services.module';
import { PackagesModule } from './packages/packages.module';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { BillingModule } from './billing/billing.module';
import { CustomersModule } from './customers/customers.module';
import { OrdersModule } from './orders/orders.module';
import { CustomerPortalModule } from './customer-portal/customer-portal.module';
import { B2bInvoicesModule } from './b2b-invoices/b2b-invoices.module';

@Module({
  imports: [
    PrismaModule, 
    UsersModule, 
    AuthModule, 
    OrganizationsModule,
    MasterDataModule,
    SystemConfigModule,
    ServicesModule,
    PackagesModule,
    SubscriptionsModule,
    BillingModule,
    CustomersModule,
    OrdersModule,
    CustomerPortalModule,
    B2bInvoicesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
