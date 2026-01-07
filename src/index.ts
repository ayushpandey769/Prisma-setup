import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from 'dotenv';

dotenv.config({
    path: './.env'
})

const adapter = new PrismaPg({ 
  connectionString: "postgresql://postgres:12345@localhost:5432/users" 
});
const prisma = new PrismaClient({ adapter });

  const user = await prisma.user.create({
    data: {
      name: 'Harsh',
      email: 'Harsh@example.com',
    },
  });

  console.log('✅ User created successfully:');
  console.log(user);

