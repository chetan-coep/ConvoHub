const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  const passwordHash = await bcrypt.hash('password123', 10);

  // Seed sample users
  const users = [
    {
      username: 'alice',
      full_name: 'Alice Johnson',
      email: 'alice@example.com',
      phone: '+1234567890',
      status_message: 'Hey there! I am using ConvoHub.',
      verified: true,
    },
    {
      username: 'bob',
      full_name: 'Bob Smith',
      email: 'bob@example.com',
      phone: '+1234567891',
      status_message: 'Available for chats!',
      verified: true,
    },
    {
      username: 'charlie',
      full_name: 'Charlie Brown',
      email: 'charlie@example.com',
      phone: '+1234567892',
      status_message: 'Coding all day...',
      verified: true,
    }
  ];

  for (const userData of users) {
    const existing = await prisma.user.findUnique({
      where: { username: userData.username }
    });

    if (!existing) {
      const user = await prisma.user.create({
        data: userData
      });

      await prisma.auth.create({
        data: {
          user_id: user.user_id,
          password_hash: passwordHash
        }
      });

      console.log(`✅ Seeded user: ${user.username} (password: password123)`);
    } else {
      console.log(`ℹ️ User ${userData.username} already exists, skipping.`);
    }
  }

  console.log('🎉 Database seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
