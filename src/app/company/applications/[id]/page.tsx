"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Loader2, 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  GraduationCap,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  Award
} from "lucide-react"

interface PersonalInfo {
  fullName: string
  phone: string
  email: string | null
  education: string | null
  teachingYears: number | null
  subjects: string[]
  specialty: string | null
  selfIntro: string | null
  createdAt: string
}

interface Question {
  id: number
  type: string
  question: string
  options?: string[]
  answer: string
  score: number
}

interface ExamInfo {
  examId: string
  examTitle: string
  examDescription: string | null
  duration: number
  passingScore: number
  questions: Question[]
  score: number
  isPassed: boolean
  answers: any
  startedAt: string
  submittedAt: string | null
  aiAnalysis: any
}

interface CandidateDetail {
  id: string
  personalInfo: PersonalInfo
  examInfo: ExamInfo | null
}

export default function CandidateDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [candidate, setCandidate] = useState<CandidateDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCandidateDetail()
  }, [params.id])

  const fetchCandidateDetail = async () => {
    try {
      const response = await fetch(`/api/candidates/${params.id}`)
      if (response.ok) {
        const data = await response.json()
        setCandidate(data.candidate)
      } else {
        console.error("获取候选人详情失败")
      }
    } catch (error) {
      console.error("获取候选人详情失败:", error)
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

  if (!candidate) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 mb-4">未找到候选人信息</p>
        <Button onClick={() => router.back()}>返回</Button>
      </div>
    )
  }

  const { personalInfo, examInfo } = candidate

  return (
    <div className="space-y-6 max-w-6xl">
      {/* 返回按钮 */}
      <div>
        <Button variant="ghost" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回列表
        </Button>
        <h1 className="text-3xl font-bold">候选人详情</h1>
        <p className="text-gray-600 mt-2">{personalInfo.fullName} 的完整信息</p>
      </div>

      {/* 个人信息卡片 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            个人信息
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">姓名</label>
                <p className="text-lg font-semibold">{personalInfo.fullName}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  手机号
                </label>
                <p className="text-lg">{personalInfo.phone}</p>
              </div>

              {personalInfo.email && (
                <div>
                  <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                    <Mail className="w-4 h-4" />
                    邮箱
                  </label>
                  <p className="text-lg">{personalInfo.email}</p>
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <GraduationCap className="w-4 h-4" />
                  学历
                </label>
                <p className="text-lg">{personalInfo.education || "未填写"}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  教学年限
                </label>
                <p className="text-lg">
                  {personalInfo.teachingYears ? `${personalInfo.teachingYears} 年` : "未填写"}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">擅长学科</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {personalInfo.subjects.map((subject) => (
                    <Badge key={subject} variant="secondary" className="text-base px-3 py-1">
                      {subject}
                    </Badge>
                  ))}
                </div>
              </div>

              {personalInfo.specialty && (
                <div>
                  <label className="text-sm font-medium text-gray-500">专业方向/专长</label>
                  <p className="text-lg mt-1">{personalInfo.specialty}</p>
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-gray-500">申请时间</label>
                <p className="text-lg mt-1">{personalInfo.createdAt}</p>
              </div>
            </div>

            {personalInfo.selfIntro && (
              <div className="md:col-span-2">
                <label className="text-sm font-medium text-gray-500">自我介绍</label>
                <p className="text-gray-700 mt-2 leading-relaxed whitespace-pre-wrap">
                  {personalInfo.selfIntro}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 测试信息卡片 */}
      {examInfo ? (
        <>
          {/* 测试成绩概览 */}
          <Card className={examInfo.isPassed ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {examInfo.isPassed ? (
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  ) : (
                    <XCircle className="w-12 h-12 text-red-600" />
                  )}
                  <div>
                    <h3 className="text-2xl font-bold">
                      测试得分：{examInfo.score} 分
                    </h3>
                    <p className="text-gray-600">
                      及格线：{examInfo.passingScore} 分
                    </p>
                  </div>
                </div>
                <Badge 
                  className={`text-lg px-4 py-2 ${
                    examInfo.isPassed ? "bg-green-500" : "bg-red-500"
                  }`}
                >
                  {examInfo.isPassed ? "✓ 通过" : "✗ 未通过"}
                </Badge>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4 pt-4 border-t">
                <div>
                  <label className="text-sm text-gray-600">开始时间</label>
                  <p className="font-medium">{examInfo.startedAt}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">提交时间</label>
                  <p className="font-medium">{examInfo.submittedAt || "未提交"}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">考试时长</label>
                  <p className="font-medium">{examInfo.duration} 分钟</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 题目和答题详情 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                答题详情
              </CardTitle>
              <p className="text-sm text-gray-600 mt-2">
                {examInfo.examTitle} {examInfo.examDescription && `- ${examInfo.examDescription}`}
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {examInfo.questions.map((question, index) => {
                  const userAnswer = examInfo.answers?.[index]
                  const isCorrect = userAnswer === question.answer
                  
                  return (
                    <div key={question.id} className="border-b pb-6 last:border-b-0">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
                            {index + 1}
                          </span>
                          <h4 className="font-semibold text-lg">第 {index + 1} 题</h4>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{question.type}</Badge>
                          <Badge variant="outline">{question.score} 分</Badge>
                          {isCorrect ? (
                            <Badge className="bg-green-500">✓ 正确</Badge>
                          ) : (
                            <Badge className="bg-red-500">✗ 错误</Badge>
                          )}
                        </div>
                      </div>

                      <div className="ml-11">
                        <p className="text-gray-800 mb-4">{question.question}</p>

                        {question.options && question.options.length > 0 && (
                          <div className="space-y-2 mb-4">
                            {question.options.map((option, optIndex) => {
                              const optionLabel = String.fromCharCode(65 + optIndex)
                              const isUserChoice = userAnswer === optionLabel
                              const isCorrectAnswer = question.answer === optionLabel
                              
                              return (
                                <div
                                  key={optIndex}
                                  className={`p-3 rounded-lg border ${
                                    isCorrectAnswer
                                      ? "border-green-500 bg-green-50"
                                      : isUserChoice
                                      ? "border-red-500 bg-red-50"
                                      : "border-gray-200"
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    <span className="font-semibold">{optionLabel}.</span>
                                    <span>{option}</span>
                                    {isCorrectAnswer && (
                                      <Badge className="bg-green-500 ml-auto">正确答案</Badge>
                                    )}
                                    {isUserChoice && !isCorrectAnswer && (
                                      <Badge className="bg-red-500 ml-auto">考生选择</Badge>
                                    )}
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-4 mt-4 p-4 bg-gray-50 rounded-lg">
                          <div>
                            <label className="text-sm font-medium text-gray-600">考生答案</label>
                            <p className="text-lg font-semibold text-blue-600">
                              {userAnswer || "未作答"}
                            </p>
                          </div>
                          <div>
                            <label className="text-sm font-medium text-gray-600">正确答案</label>
                            <p className="text-lg font-semibold text-green-600">
                              {question.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <Award className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              暂无测试记录
            </h3>
            <p className="text-gray-600">该候选人尚未完成能力测试</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
