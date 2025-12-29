import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { z } from "zod"

const createTaskSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
    priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE"]),
    dueDate: z.string().optional(), // ISO string from frontend
    userId: z.string().optional(), // For now, optional or mocked. In real auth, get from session
})

export async function POST(req: Request) {
    try {
        const json = await req.json()
        const body = createTaskSchema.parse(json)

        // Mock user ID if not provided (should be from auth)
        // using the demo user created in seed: cmjr5xf1j00001083x7z4ejai (example)
        // I'll fetch the first user to be safe
        let userId = body.userId
        if (!userId) {
            const demoUser = await prisma.user.findFirst()
            if (demoUser) userId = demoUser.id
        }

        if (!userId) {
            return NextResponse.json({ error: "User not found" }, { status: 400 })
        }

        const task = await prisma.task.create({
            data: {
                title: body.title,
                description: body.description,
                priority: body.priority,
                status: body.status,
                dueDate: body.dueDate ? new Date(body.dueDate) : null,
                userId: userId,
            },
        })

        return NextResponse.json(task)
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ error: error.issues }, { status: 400 })
        }
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
