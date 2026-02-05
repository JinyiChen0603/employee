"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Clock, AlertCircle, CheckCircle } from "lucide-react"

// 模拟测试题数据
const mockQuestions = [
  {
    id: 1,
    type: "single",
    question: "以下哪个选项最能体现出题的SMART原则？",
    options: [
      "题目越难越好，能筛选出优秀学生",
      "题目应具体、可衡量、可实现、相关性强、有时间限制",
      "题目应该涵盖所有知识点",
      "题目应该尽可能简单"
    ],
    answer: 1,
  },
  {
    id: 2,
    type: "single",
    question: "在设计选择题时，以下哪种干扰项设置最不合理？",
    options: [
      "基于常见错误的干扰项",
      "与正确答案相似但有细微差别的选项",
      "完全无关的选项",
      "基于学生易混淆概念的选项"
    ],
    answer: 2,
  },
  {
    id: 3,
    type: "single",
    question: "以下哪个不是评估题目质量的重要维度？",
    options: [
      "题目的难度适中性",
      "题目的区分度",
      "题目的字数多少",
      "题目与教学目标的一致性"
    ],
    answer: 2,
  },
  {
    id: 4,
    type: "multiple",
    question: "优秀的主观题应该具备哪些特征？（多选）",
    options: [
      "评分标准明确清晰",
      "能考查学生的高阶思维能力",
      "答案具有一定开放性",
      "题目越长越好"
    ],
    answer: [0, 1, 2],
  },
  {
    id: 5,
    type: "essay",
    question: "请设计一道小学三年级数学应用题，要求：\n1. 涉及加减混合运算\n2. 贴近生活实际\n3. 包含标准答案和评分标准\n4. 字数不超过200字",
    answer: null, // 主观题由人工评判
  },
]

export default function ExamStartPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, any>>({})
  const [timeLeft, setTimeLeft] = useState(30 * 60) // 30分钟
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  // 倒计时
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          handleSubmit() // 时间到自动提交
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleAnswerChange = (questionId: number, value: any) => {
    setAnswers({ ...answers, [questionId]: value })
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // TODO: 提交答案到后端评分
    console.log("提交答案:", answers)

    // 模拟评分
    await new Promise(resolve => setTimeout(resolve, 1000))

    // 跳转到结果页
    router.push("/candidate/exam/result")
  }

  const question = mockQuestions[currentQuestion]
  const isAnswered = answers[question.id] !== undefined

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 顶部信息栏 */}
      <div className="bg-white border rounded-lg p-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-lg">
              剩余时间: <span className={timeLeft < 300 ? "text-red-600" : "text-blue-600"}>
                {formatTime(timeLeft)}
              </span>
            </span>
          </div>
          <div className="text-gray-600">
            题目进度: {currentQuestion + 1} / {mockQuestions.length}
          </div>
        </div>
        <Button 
          variant="outline" 
          onClick={() => setShowConfirm(true)}
          disabled={isSubmitting}
        >
          交卷
        </Button>
      </div>

      {/* 题目导航 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">答题卡</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 flex-wrap">
            {mockQuestions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(index)}
                className={`w-10 h-10 rounded-lg font-medium transition-all ${
                  index === currentQuestion
                    ? "bg-blue-600 text-white"
                    : answers[q.id] !== undefined
                    ? "bg-green-100 text-green-700 border-2 border-green-300"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-3">
            <span className="text-green-600">●</span> 已答 {Object.keys(answers).length} 题
            <span className="ml-4 text-gray-400">○</span> 未答 {mockQuestions.length - Object.keys(answers).length} 题
          </p>
        </CardContent>
      </Card>

      {/* 题目内容 */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle>
              第 {currentQuestion + 1} 题
              <span className="ml-3 text-sm font-normal text-gray-500">
                {question.type === "single" && "（单选题）"}
                {question.type === "multiple" && "（多选题）"}
                {question.type === "essay" && "（问答题）"}
              </span>
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* 题目 */}
          <div className="text-lg whitespace-pre-wrap">
            {question.question}
          </div>

          {/* 选项 */}
          {question.type === "single" && (
            <div className="space-y-3">
              {question.options?.map((option, index) => (
                <label
                  key={index}
                  className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    answers[question.id] === index
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    checked={answers[question.id] === index}
                    onChange={() => handleAnswerChange(question.id, index)}
                    className="mt-1"
                  />
                  <span className="flex-1">{option}</span>
                </label>
              ))}
            </div>
          )}

          {question.type === "multiple" && (
            <div className="space-y-3">
              {question.options?.map((option, index) => {
                const selected = Array.isArray(answers[question.id]) 
                  ? answers[question.id].includes(index)
                  : false
                
                return (
                  <label
                    key={index}
                    className={`flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selected
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={(e) => {
                        const currentAnswers = Array.isArray(answers[question.id]) 
                          ? [...answers[question.id]]
                          : []
                        
                        if (e.target.checked) {
                          handleAnswerChange(question.id, [...currentAnswers, index])
                        } else {
                          handleAnswerChange(
                            question.id,
                            currentAnswers.filter(i => i !== index)
                          )
                        }
                      }}
                      className="mt-1"
                    />
                    <span className="flex-1">{option}</span>
                  </label>
                )
              })}
            </div>
          )}

          {question.type === "essay" && (
            <div className="space-y-2">
              <Label>您的答案：</Label>
              <textarea
                className="w-full min-h-64 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:outline-none"
                placeholder="请在此输入您的答案..."
                value={answers[question.id] || ""}
                onChange={(e) => handleAnswerChange(question.id, e.target.value)}
              />
              <p className="text-sm text-gray-500">
                {(answers[question.id] || "").length} 字
              </p>
            </div>
          )}

          {/* 导航按钮 */}
          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
            >
              上一题
            </Button>
            
            {currentQuestion < mockQuestions.length - 1 ? (
              <Button
                onClick={() => setCurrentQuestion(currentQuestion + 1)}
              >
                下一题
              </Button>
            ) : (
              <Button
                onClick={() => setShowConfirm(true)}
                disabled={isSubmitting}
                className="bg-green-600 hover:bg-green-700"
              >
                提交试卷
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* 提交确认对话框 */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                确认提交
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-gray-700">
                <p className="mb-2">您确定要提交试卷吗？</p>
                <p className="text-sm text-gray-500">
                  • 已完成: {Object.keys(answers).length} / {mockQuestions.length} 题
                  <br />
                  • 剩余时间: {formatTime(timeLeft)}
                  <br />
                  • 提交后将无法修改
                </p>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowConfirm(false)}
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  再检查一下
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "提交中..." : "确认提交"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
