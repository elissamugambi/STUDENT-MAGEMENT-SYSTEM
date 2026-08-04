const { PrismaClient } = require('@prisma/client');

async function main() {
  const prisma = new PrismaClient();
  try {
    console.log('Connecting to database...');
    await prisma.$connect();
    const userCount = await prisma.user.count();
    console.log('Connected. user count =', userCount);
    await prisma.$disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Database connection failed:', err);
    try { await prisma.$disconnect(); } catch (e) {}
    process.exit(1);
  }
}

main();
