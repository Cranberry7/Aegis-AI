
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';
const prisma = new PrismaClient();
const hash = crypto.createHash('sha256').update('password').digest('hex');
async function main() {
    await prisma.user.updateMany({ data: { password: hash } });
}
main();
