import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const jobSchema = z.object({
  title: z.string().min(1, "职位名称不能为空"),
  description: z.string().min(1, "职位描述不能为空"),
  requirements: z.string().min(1, "任职要求不能为空"),
  location: z.string().optional(),
  salaryMin: z.number().positive().optional(),
  salaryMax: z.number().positive().optional(),
  employmentType: z.string(),
  needExam: z.boolean().default(false),
  needInterview: z.boolean().default(true),
  needAgent: z.boolean().default(false),
})

// 获取职位列表
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json({ error: "未授权" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")

    const where: any = {}

    // 企业用户只能看自己的职位
    if (session.user.role === "COMPANY") {
      where.companyId = session.user.id
    }

    if (status) {
      where.status = status
    }

    const jobs = await prisma.job.findMany({
      where,
      include: {
        company: {
          select: {
            id: true,
            name: true,
            companyName: true,
          },
        },
        _count: {
          select: {
            applications: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json({ jobs })
  } catch (error) {
    console.error("Get jobs error:", error)
    return NextResponse.json(
      { error: "获取职位列表失败" },
      { status: 500 }
    )
  }
}

// 创建职位
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || session.user.role !== "COMPANY") {
      return NextResponse.json({ error: "未授权" }, { status: 401 })
    }

    const body = await request.json()
    const data = jobSchema.parse(body)

    const job = await prisma.job.create({
      data: {
        ...data,
        companyId: session.user.id,
        status: "OPEN",
      },
    })

    return NextResponse.json({ job }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error("Create job error:", error)
    return NextResponse.json(
      { error: "创建职位失败" },
      { status: 500 }
    )
  }
}
