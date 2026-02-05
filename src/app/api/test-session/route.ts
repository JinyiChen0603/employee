import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    return NextResponse.json({
      hasSession: !!session,
      session: session,
      user: session?.user,
      role: session?.user?.role,
    })
  } catch (error) {
    console.error("Session test error:", error)
    return NextResponse.json(
      { error: String(error) },
      { status: 500 }
    )
  }
}
