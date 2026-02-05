"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, CheckCircle, AlertCircle, FileText, Award, Loader2 } from "lucide-react"
import Link from "next/link"

interface ApplicationData {
  id: string
  status: string
  submittedAt: string
  examStartedAt?: string
  examCompletedAt?: string
  examScore?: number
  subjects: string[]
  specialty?: string
}

const statusConfig = {
  SUBMITTED: {
    label: "信息已提交",
    color: "bg-blue-500",
    icon: FileText,
    description: "您的申请信息已提交，等待安排测试",
  },
  EXAM_SCHEDULED: {
    label: "待测试",
    color: "bg-yellow-500",
    icon: Clock,
    description: "请在规定时间内完成能力测试",
  },
  EXAM_COMPLETED: {
    label: "测试已完成",
    color: "bg-purple-500",
    icon: CheckCircle,
    description: "测试已提交，正在评分中，请耐心等待",
  },
  PASSED: {
    label: "已通过",
    color: "bg-green-500",
    icon: Award,
    description: "恭喜！您已通过测试，我们会尽快与您联系",
  },
  REJECTED: {
    label: "未通过",
    color: "bg-red-500",
    icon: AlertCircle,
    description: "很遗憾，本次测试未通过，30天后可重新申请",
  },
}

export default function ApplicationsPage() {
  const [application, setApplication] = useState<ApplicationData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchApplicationStatus()
  }, [])

  const fetchApplicationStatus = async () => {
    try {
      const response = await fetch("/api/resumes")
      if (response.ok) {
        const data = await response.json()
        if (data.resume) {
          // 转换为应用数据格式
          setApplication({
            id: data.resume.id,
            status: "SUBMITTED", // 默认状态
            submittedAt: new Date(data.resume.createdAt).toLocaleString("zh-CN", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            }),
            subjects: data.resume.subjects || [],
            specialty: data.resume.specialty,
          })
        }
      }
    } catch (error) {
      console.error("获取申请状态失败:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  if (!application) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">申请状态</h1>
          <p className="text-gray-600 mt-2">查看您的申请进度</p>
        </div>

        <Card className="p-12 text-center">
          <div className="text-gray-400 mb-4">
            <FileText className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            还没有申请记录
          </h3>
          <p className="text-gray-600 mb-6">请先填写申请信息</p>
          <Link href="/candidate/dashboard">
            <Button>去申请</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const currentStatus = statusConfig[application.status as keyof typeof statusConfig]
  const StatusIcon = currentStatus.icon

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">申请状态</h1>
        <p className="text-gray-600 mt-2">查看您的出题老师申请进度</p>
      </div>

      {/* 当前状态卡片 */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${currentStatus.color.replace('bg-', 'bg-').replace('-500', '-100')}`}>
              <StatusIcon className={`w-7 h-7 ${currentStatus.color.replace('bg-', 'text-')}`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold">{currentStatus.label}</h2>
                <Badge className={currentStatus.color}>
                  {application.status === "PASSED" && "通过"}
                  {application.status === "REJECTED" && "未通过"}
                  {application.status === "EXAM_COMPLETED" && "评分中"}
                  {application.status === "EXAM_SCHEDULED" && "待测试"}
                  {application.status === "SUBMITTED" && "已提交"}
                </Badge>
              </div>
              <p className="text-gray-600 mb-4">{currentStatus.description}</p>
              
              {application.status === "EXAM_SCHEDULED" && (
                <Link href="/candidate/exam/start">
                  <Button size="lg">开始测试</Button>
                </Link>
              )}
              
              {application.status === "EXAM_COMPLETED" && application.examScore && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg inline-block">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-700">测试得分：</span>
                    <span className="text-2xl font-bold text-blue-600">{application.examScore}</span>
                    <span className="text-gray-600">/ 100</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 进度时间轴 */}
      <Card>
        <CardHeader>
          <CardTitle>申请进度</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* 提交申请 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
              </div>
              <div className="flex-1 pb-6">
                <h3 className="font-semibold mb-1">提交申请信息</h3>
                <p className="text-sm text-gray-600 mb-2">
                  已完成 • {application.submittedAt}
                </p>
                <div className="text-sm text-gray-500">
                  <p>擅长学科：{application.subjects.join("、")}</p>
                  {application.specialty && <p>专业方向：{application.specialty}</p>}
                </div>
              </div>
            </div>

            {/* 完成测试 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  mockApplication.examCompletedAt ? "bg-green-500" : "bg-gray-300"
                }`}>
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                {mockApplication.status !== "SUBMITTED" && (
                  <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                )}
              </div>
              <div className="flex-1 pb-6">
                <h3 className="font-semibold mb-1">完成能力测试</h3>
                {application.examCompletedAt ? (
                  <>
                    <p className="text-sm text-gray-600 mb-2">
                      已完成 • {application.examCompletedAt}
                    </p>
                    <div className="text-sm text-gray-500">
                      <p>用时：28分30秒</p>
                      {application.examScore && (
                        <p>得分：{application.examScore} 分</p>
                      )}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-gray-400">待完成</p>
                )}
              </div>
            </div>

            {/* 结果通知 */}
            {application.status !== "SUBMITTED" && application.status !== "EXAM_SCHEDULED" && (
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    application.status === "PASSED" || application.status === "REJECTED"
                      ? "bg-green-500"
                      : "bg-gray-300"
                  }`}>
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">结果通知</h3>
                  {application.status === "PASSED" ? (
                    <>
                      <p className="text-sm text-green-600 mb-2">已通过 • 2024-01-22 10:00</p>
                      <div className="text-sm text-gray-500">
                        <p>我们会在 1-2 个工作日内与您联系</p>
                        <p>请保持电话畅通</p>
                      </div>
                    </>
                  ) : application.status === "REJECTED" ? (
                    <>
                      <p className="text-sm text-red-600 mb-2">未通过 • 2024-01-22 10:00</p>
                      <div className="text-sm text-gray-500">
                        <p>30天后可重新申请</p>
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-gray-400">评分中，请耐心等待</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 操作提示 */}
      {application.status === "EXAM_COMPLETED" && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">正在评分</h3>
                <p className="text-sm text-blue-800">
                  我们正在对您的测试进行评分，通常会在 1-2 个工作日内完成。评分完成后会通过邮件和短信通知您，请注意查收。
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {application.status === "PASSED" && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Award className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-900 mb-1">后续安排</h3>
                <p className="text-sm text-green-800 mb-2">
                  恭喜通过测试！接下来我们会：
                </p>
                <ul className="text-sm text-green-800 space-y-1 ml-4">
                  <li>• 1-2 个工作日内与您电话联系</li>
                  <li>• 安排线上培训（出题规范、质量标准）</li>
                  <li>• 分配首批出题任务</li>
                  <li>• 说明薪资结算流程</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
