const { PrismaClient } = require('@prisma/client');
const { comparePassword } = require('./src/lib/auth');

async function main() {
  const prisma = new PrismaClient();
  try {
    const user = await prisma.user.findUnique({ where: { email: 'admin@example.com' } });
    console.log('found-user', Boolean(user));
    const ok = await comparePassword('admin123', user.password);
    console.log('compare-result', ok);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
