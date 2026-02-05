import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { z } from "zod"

const registerSchema = z.object({
  phone: z.string().min(11, "请输入正确的手机号"),
  password: z.string().min(6, "密码至少6位"),
  role: z.enum(["COMPANY", "CANDIDATE"]),
  name: z.string().optional(),
  companyName: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = registerSchema.parse(body)

    // 检查手机号是否已存在
    const existingUser = await prisma.user.findUnique({
      where: { phone: data.phone },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "该手机号已被注册" },
        { status: 400 }
      )
    }

    // 加密密码
    const hashedPassword = await bcrypt.hash(data.password, 10)

    // 创建用户
    const user = await prisma.user.create({
      data: {
        phone: data.phone,
        password: hashedPassword,
        role: data.role,
        name: data.name,
        companyName: data.companyName,
      },
      select: {
        id: true,
        phone: true,
        role: true,
        name: true,
      },
    })

    return NextResponse.json({ user }, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "注册失败，请稍后重试" },
      { status: 500 }
    )
  }
}
