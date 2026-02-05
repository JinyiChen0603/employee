import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"

// 获取所有候选人列表（企业端使用）
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    console.log("=== Candidates API Session Debug ===")
    console.log("Session exists:", !!session)
    console.log("User:", session?.user)
    console.log("Role:", session?.user?.role)
    
    if (!session?.user) {
      console.log("No session or user found")
      return NextResponse.json({ error: "未登录" }, { status: 401 })
    }
    
    if (session.user.role !== "COMPANY") {
      console.log("Wrong role:", session.user.role)
      return NextResponse.json({ error: "无权限访问" }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search")

    // 构建查询条件
    const where: any = {}

    if (search) {
      where.OR = [
        { fullName: { contains: search, mode: "insensitive" } },
        { subjects: { hasSome: [search] } },
        { specialty: { contains: search, mode: "insensitive" } },
      ]
    }

    // 获取所有候选人的简历
    const resumes = await prisma.resume.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            phone: true,
            email: true,
            role: true,
            createdAt: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    // 转换为前端需要的格式
    const candidates = resumes.map(resume => ({
      id: resume.id,
      candidate: {
        name: resume.fullName,
        phone: resume.phone,
        subjects: resume.subjects,
        specialty: resume.specialty,
      },
      status: "SUBMITTED", // 默认状态，后续可以关联Application表
      createdAt: resume.createdAt.toLocaleString("zh-CN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      examScore: null, // 后续可以从ExamResult表获取
      education: resume.education,
      teachingYears: resume.teachingYears,
      selfIntro: resume.selfIntro,
    }))

    return NextResponse.json({ candidates })
  } catch (error) {
    console.error("Get candidates error:", error)
    return NextResponse.json(
      { error: "获取候选人列表失败" },
      { status: 500 }
    )
  }
}
