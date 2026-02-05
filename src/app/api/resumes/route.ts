import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"
import { z } from "zod"

const resumeSchema = z.object({
  fullName: z.string().min(1, "请输入姓名"),
  phone: z.string().min(1, "请输入手机号"),
  email: z.string().email("请输入有效的邮箱").optional().or(z.literal("")),
  education: z.string().optional(),
  teachingYears: z.string().optional(),
  subjects: z.array(z.string()).min(1, "请至少选择一个学科"),
  specialty: z.string().optional(),
  selfIntro: z.string().optional(),
})

// 创建或更新简历
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || session.user.role !== "CANDIDATE") {
      return NextResponse.json({ error: "未授权" }, { status: 401 })
    }

    const body = await request.json()
    const data = resumeSchema.parse(body)

    // 检查是否已有简历
    const existingResume = await prisma.resume.findFirst({
      where: {
        userId: session.user.id,
      },
    })

    let resume
    if (existingResume) {
      // 更新现有简历
      resume = await prisma.resume.update({
        where: {
          id: existingResume.id,
        },
        data: {
          fullName: data.fullName,
          phone: data.phone,
          email: data.email || null,
          education: data.education || null,
          teachingYears: data.teachingYears ? parseInt(data.teachingYears) : null,
          subjects: data.subjects,
          specialty: data.specialty || null,
          selfIntro: data.selfIntro || null,
        },
      })
    } else {
      // 创建新简历
      resume = await prisma.resume.create({
        data: {
          userId: session.user.id,
          fullName: data.fullName,
          phone: data.phone,
          email: data.email || null,
          education: data.education || null,
          teachingYears: data.teachingYears ? parseInt(data.teachingYears) : null,
          subjects: data.subjects,
          specialty: data.specialty || null,
          selfIntro: data.selfIntro || null,
          skills: [],
        },
      })
    }

    return NextResponse.json({ resume }, { status: existingResume ? 200 : 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error("Save resume error:", error)
    return NextResponse.json(
      { error: "保存失败" },
      { status: 500 }
    )
  }
}

// 获取当前用户的简历
export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json({ error: "未授权" }, { status: 401 })
    }

    const resume = await prisma.resume.findFirst({
      where: {
        userId: session.user.id,
      },
    })

    return NextResponse.json({ resume })
  } catch (error) {
    console.error("Get resume error:", error)
    return NextResponse.json(
      { error: "获取失败" },
      { status: 500 }
    )
  }
}
