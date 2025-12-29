import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { jwtVerify } from "jose"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "secret-key")

export async function middleware(req: NextRequest) {
    const token = req.cookies.get("token")?.value
    const { pathname } = req.nextUrl

    // Public paths
    if (
        pathname.startsWith("/api/auth") ||
        pathname === "/login" ||
        pathname === "/register" ||
        pathname.startsWith("/_next") ||
        pathname === "/favicon.ico"
    ) {
        return NextResponse.next()
    }

    if (!token) {
        return NextResponse.redirect(new URL("/login", req.url))
    }

    try {
        await jwtVerify(token, JWT_SECRET)
        return NextResponse.next()
    } catch (error) {
        return NextResponse.redirect(new URL("/login", req.url))
    }
}

export const config = {
    matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
}
