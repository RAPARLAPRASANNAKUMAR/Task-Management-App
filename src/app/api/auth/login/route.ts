import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { SignJWT } from "jose"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "secret-key")

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json()

        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user || user.password !== password) { // Suggestion: use bcrypt compare in real app
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
        }

        // Create JWT
        const token = await new SignJWT({ userId: user.id, email: user.email })
            .setProtectedHeader({ alg: "HS256" })
            .setExpirationTime("24h")
            .sign(JWT_SECRET)

        // Set cookie
        const response = NextResponse.json({ success: true })
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 24, // 1 day
            path: "/",
        })

        return response
    } catch (error) {
        console.error("Login Error:", error)
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
    }
}
