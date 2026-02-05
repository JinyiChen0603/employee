import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { prisma } from "@/lib/prisma"

// 获取单个候选人详细信息（企业端使用）
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user || session.user.role !== "COMPANY") {
      return NextResponse.json({ error: "未授权" }, { status: 401 })
    }

    const { id } = params

    // 获取简历信息
    const resume = await prisma.resume.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            phone: true,
            email: true,
            createdAt: true,
          },
        },
      },
    })

    if (!resume) {
      return NextResponse.json({ error: "候选人不存在" }, { status: 404 })
    }

    // 获取考试结果（如果有）
    const examResult = await prisma.examResult.findFirst({
      where: { 
        candidateId: resume.userId 
      },
      include: {
        exam: true,
      },
      orderBy: {
        submittedAt: "desc",
      },
    })

    // 转换为前端需要的格式
    const candidateDetail = {
      id: resume.id,
      personalInfo: {
        fullName: resume.fullName,
        phone: resume.phone,
        email: resume.email,
        education: resume.education,
        teachingYears: resume.teachingYears,
        subjects: resume.subjects,
        specialty: resume.specialty,
        selfIntro: resume.selfIntro,
        createdAt: resume.createdAt.toLocaleString("zh-CN", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
      examInfo: examResult ? {
        examId: examResult.examId,
        examTitle: examResult.exam.title,
        examDescription: examResult.exam.description,
        duration: examResult.exam.duration,
        passingScore: examResult.exam.passingScore,
        questions: examResult.exam.questions,
        score: examResult.score,
        isPassed: examResult.isPassed,
        answers: examResult.answers,
        startedAt: examResult.startedAt.toLocaleString("zh-CN"),
        submittedAt: examResult.submittedAt?.toLocaleString("zh-CN"),
        aiAnalysis: examResult.aiAnalysis,
      } : null,
    }

    return NextResponse.json({ candidate: candidateDetail })
  } catch (error) {
    console.error("Get candidate detail error:", error)
    return NextResponse.json(
      { error: "获取候选人详情失败" },
      { status: 500 }
    )
  }
}
