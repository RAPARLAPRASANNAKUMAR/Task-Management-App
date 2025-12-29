import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    try {
        const { email, password, name } = await req.json()

        if (!email || !password) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 })
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 })
        }

        const user = await prisma.user.create({
            data: {
                email,
                password, // In real app, hash this
                name,
            },
        })

        return NextResponse.json({ success: true, user })
    } catch (error) {
        console.error("Register Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
