import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Create a demo user
  const hashedPassword = await bcrypt.hash('demo123', 10);
  
  const demoUser = await prisma.user.create({
    data: {
      email: 'demo@example.com',
      name: 'Demo User',
      password: hashedPassword,
    },
  });

  // Create a workspace
  const workspace = await prisma.workspace.create({
    data: {
      name: 'Software Development',
      ownerId: demoUser.id,
      members: {
        create: {
          userId: demoUser.id,
          role: 'OWNER',
        },
      },
    },
  });

  // Create a board
  const board = await prisma.board.create({
    data: {
      name: 'Software',
      workspaceId: workspace.id,
    },
  });

  // Create columns
  const backlogColumn = await prisma.column.create({
    data: {
      name: 'Backlog',
      boardId: board.id,
      position: 0,
    },
  });

  const todoColumn = await prisma.column.create({
    data: {
      name: 'To Do',
      boardId: board.id,
      position: 1,
    },
  });

  const inProgressColumn = await prisma.column.create({
    data: {
      name: 'In Progress',
      boardId: board.id,
      position: 2,
    },
  });

  const codeReviewColumn = await prisma.column.create({
    data: {
      name: 'Code Review',
      boardId: board.id,
      position: 3,
    },
  });

  // Create sample cards
  await prisma.card.createMany({
    data: [
      {
        title: 'Set up project structure',
        description: 'Initialize the React and Node.js project with TypeScript',
        columnId: backlogColumn.id,
        position: 0,
        assigneeId: demoUser.id,
      },
      {
        title: 'Implement user authentication',
        description: 'Add JWT-based authentication with login and signup',
        columnId: todoColumn.id,
        position: 0,
        assigneeId: demoUser.id,
      },
      {
        title: 'Create board components',
        description: 'Build the kanban board UI with drag and drop functionality',
        columnId: inProgressColumn.id,
        position: 0,
        assigneeId: demoUser.id,
      },
      {
        title: 'Add real-time updates',
        description: 'Implement Socket.io for real-time collaboration',
        columnId: codeReviewColumn.id,
        position: 0,
        assigneeId: demoUser.id,
      },
    ],
  });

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