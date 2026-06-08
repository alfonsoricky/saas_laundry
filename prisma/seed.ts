import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import "dotenv/config";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Start seeding...');

  const roles = [
    { name: 'SUPER_ADMIN', description: 'System Administrator (SaaS Owner)' },
    { name: 'OWNER', description: 'Tenant Owner' },
    { name: 'MANAGER', description: 'Tenant Manager' },
    { name: 'STAFF', description: 'Tenant Staff' },
    { name: 'CUSTOMER', description: 'End-Customer with Portal Access' },
  ];

  for (const r of roles) {
    const role = await prisma.role.upsert({
      where: { name: r.name },
      update: {},
      create: r,
    });
    console.log(`Created/Verified role: ${role.name}`);
  }

  // --- Seed Provinces & Cities ---
  const provinces = [
    { name: 'DKI Jakarta', cities: ['Jakarta Pusat', 'Jakarta Selatan', 'Jakarta Timur'] },
    { name: 'Bali', cities: ['Denpasar', 'Badung', 'Gianyar'] },
    { name: 'Jawa Barat', cities: ['Bandung', 'Bogor', 'Depok'] },
  ];

  for (const p of provinces) {
    const province = await prisma.province.upsert({
      where: { name: p.name },
      update: {},
      create: { name: p.name },
    });
    console.log(`Created/Verified province: ${province.name}`);

    for (const c of p.cities) {
      const existingCity = await prisma.city.findFirst({ where: { name: c, provinceId: province.id } });
      if (!existingCity) {
        await prisma.city.create({ data: { name: c, provinceId: province.id } });
        console.log(`Created city: ${c}`);
      }
    }
  }


  // --- Seed System Config ---
  const configs = [
    { key: 'PLATFORM_FEE_PERCENTAGE', value: '5', description: 'Persentase potongan platform dari setiap transaksi Tenant' },
    { key: 'MAINTENANCE_MODE', value: 'false', description: 'Set true untuk mematikan layanan secara global' },
  ];

  for (const c of configs) {
    const config = await prisma.systemConfig.upsert({
      where: { key: c.key },
      update: {},
      create: c,
    });
    console.log(`Created/Verified config: ${config.key}`);
  }

  // --- PHASE 3: SAAS Features & Packages ---
  const features = [
    { code: 'MAX_OUTLETS', name: 'Maksimal Outlet', description: 'Batas jumlah outlet/cabang yang bisa dikelola' },
    { code: 'UNLIMITED_TRANSACTIONS', name: 'Transaksi Tanpa Batas', description: 'Bebas membuat pesanan' },
    { code: 'WA_NOTIFICATION', name: 'Notifikasi WhatsApp', description: 'Kirim struk dan pengingat via WA' },
    { code: 'FINANCIAL_REPORT', name: 'Laporan Keuangan', description: 'Akses ke laporan rugi/laba dan analitik' }
  ];

  for (const f of features) {
    const feat = await prisma.feature.upsert({
      where: { code: f.code },
      update: {},
      create: f,
    });
    console.log(`Created/Verified feature: ${feat.code}`);
  }

  const packages = [
    { name: 'Basic Plan', price: 50000, billingCycle: 'MONTHLY', description: 'Cocok untuk laundry pemula (1 Outlet)' },
    { name: 'Pro Plan', price: 150000, billingCycle: 'MONTHLY', description: 'Cocok untuk laundry dengan banyak cabang' }
  ];

  for (const pkg of packages) {
    const p = await prisma.package.upsert({
      where: { name: pkg.name },
      update: {},
      create: pkg,
    });
    console.log(`Created/Verified package: ${p.name}`);

    // Link features to package
    const allFeatures = await prisma.feature.findMany();
    for (const f of allFeatures) {
      // Basic plan gets only MAX_OUTLETS and UNLIMITED_TRANSACTIONS
      if (p.name === 'Basic Plan' && (f.code === 'WA_NOTIFICATION' || f.code === 'FINANCIAL_REPORT')) {
        continue;
      }
      
      const existingLink = await prisma.packageFeature.findFirst({
        where: { packageId: p.id, featureId: f.id }
      });
      if (!existingLink) {
        await prisma.packageFeature.create({
          data: { packageId: p.id, featureId: f.id }
        });
      }
    }
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
