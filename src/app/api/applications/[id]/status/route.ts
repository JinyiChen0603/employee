import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const statusUpdateSchema = z.object({
  status: z.enum([
    "PENDING",
    "SCREENING",
    "EXAM_SCHEDULED",
    "EXAM_COMPLETED",
    "INTERVIEW_SCHEDULED",
    "INTERVIEW_COMPLETED",
    "OFFER_SENT",
    "OFFER_ACCEPTED",
    "ONBOARDING",
    "ONBOARDED",
    "REJECTED",
    "WITHDRAWN",
  ]),
  notes: z.string().optional(),
})

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json({ error: "未授权" }, { status: 401 })
    }

    const body = await request.json()
    const data = statusUpdateSchema.parse(body)

    // 获取申请信息
    const application = await prisma.application.findUnique({
      where: { id: params.id },
      include: {
        job: true,
      },
    })

    if (!application) {
      return NextResponse.json({ error: "申请不存在" }, { status: 404 })
    }

    // 权限检查
    if (
      session.user.role === "COMPANY" &&
      application.job.companyId !== session.user.id
    ) {
      return NextResponse.json({ error: "无权限" }, { status: 403 })
    }

    // 更新状态
    const updatedApplication = await prisma.application.update({
      where: { id: params.id },
      data: {
        status: data.status,
      },
    })

    // 记录状态历史
    await prisma.statusHistory.create({
      data: {
        applicationId: params.id,
        fromStatus: application.status,
        toStatus: data.status,
        notes: data.notes,
        operatorId: session.user.id,
      },
    })

    // 记录审计日志
    await prisma.auditLog.create({
      data: {
        operatorId: session.user.id,
        action: "UPDATE_APPLICATION_STATUS",
        targetType: "Application",
        targetId: params.id,
        details: {
          fromStatus: application.status,
          toStatus: data.status,
          notes: data.notes,
        },
      },
    })

    return NextResponse.json({ application: updatedApplication })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error("Update status error:", error)
    return NextResponse.json(
      { error: "更新状态失败" },
      { status: 500 }
    )
  }
}
