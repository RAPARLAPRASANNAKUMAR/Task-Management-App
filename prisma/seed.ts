
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    // Create a user
    const user = await prisma.user.upsert({
        where: { email: 'demo@example.com' },
        update: {},
        create: {
            email: 'demo@example.com',
            name: 'Demo User',
            password: 'password123', // In real app, hash this
            tasks: {
                create: [
                    {
                        title: 'Welcome to your Task Manager',
                        description: 'This is a sample task to get you started.',
                        status: 'TODO',
                        priority: 'HIGH',
                        dueDate: new Date(new Date().setDate(new Date().getDate() + 1)), // Made due tomorrow
                    },
                    {
                        title: 'Completed Task Example',
                        description: 'This task is already done.',
                        status: 'DONE',
                        priority: 'LOW',
                    },
                    {
                        title: 'In Progress Task',
                        description: 'Currently working on this.',
                        status: 'IN_PROGRESS',
                        priority: 'MEDIUM',
                    },
                ],
            },
        },
    })

    console.log({ user })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
