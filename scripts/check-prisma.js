const { PrismaClient } = require('@prisma/client');

(async function main() {
  const client = new PrismaClient();
  try {
    console.log('Prisma health-check: connecting...');
    await client.$connect();
    // simple query that works across providers
    const now = new Date().toISOString();
    console.log(`Connected. Time: ${now}`);
    await client.$disconnect();
    console.log('Prisma health-check: success');
    process.exit(0);
  } catch (err) {
    console.error('Prisma health-check: failed', err);
    try { await client.$disconnect(); } catch (e) {}
    process.exit(2);
  }
})();
