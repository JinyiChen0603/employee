import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const applicationSchema = z.object({
  jobId: z.string(),
  resumeSnapshot: z.any().optional(),
})

// 获取申请列表
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json({ error: "未授权" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const jobId = searchParams.get("jobId")
    const status = searchParams.get("status")

    const where: any = {}

    // 根据角色过滤
    if (session.user.role === "COMPANY") {
      where.job = { companyId: session.user.id }
    } else if (session.user.role === "CANDIDATE") {
      where.candidateId = session.user.id
    }

    if (jobId) {
      where.jobId = jobId
    }

    if (status) {
      where.status = status
    }

    const applications = await prisma.application.findMany({
      where,
      include: {
        job: {
          select: {
            id: true,
            title: true,
            location: true,
            salaryMin: true,
            salaryMax: true,
          },
        },
        candidate: {
          select: {
            id: true,
            name: true,
            phone: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json({ applications })
  } catch (error) {
    console.error("Get applications error:", error)
    return NextResponse.json(
      { error: "获取申请列表失败" },
      { status: 500 }
    )
  }
}

// 创建申请（求职者投递）
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || session.user.role !== "CANDIDATE") {
      return NextResponse.json({ error: "未授权" }, { status: 401 })
    }

    const body = await request.json()
    const data = applicationSchema.parse(body)

    // 检查是否已经申请过
    const existingApplication = await prisma.application.findFirst({
      where: {
        jobId: data.jobId,
        candidateId: session.user.id,
      },
    })

    if (existingApplication) {
      return NextResponse.json(
        { error: "您已经申请过该职位" },
        { status: 400 }
      )
    }

    // 创建申请
    const application = await prisma.application.create({
      data: {
        jobId: data.jobId,
        candidateId: session.user.id,
        status: "PENDING",
        resumeSnapshot: data.resumeSnapshot,
      },
      include: {
        job: true,
      },
    })

    // 记录状态历史
    await prisma.statusHistory.create({
      data: {
        applicationId: application.id,
        toStatus: "PENDING",
        notes: "候选人提交申请",
      },
    })

    return NextResponse.json({ application }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error("Create application error:", error)
    return NextResponse.json(
      { error: "申请失败" },
      { status: 500 }
    )
  }
}
