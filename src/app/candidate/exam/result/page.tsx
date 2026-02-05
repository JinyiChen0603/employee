"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, XCircle, Award, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function ExamResultPage() {
  // TODO: 从后端获取实际成绩
  const mockResult = {
    score: 85,
    totalQuestions: 5,
    correctCount: 4,
    isPassed: true,
    passingScore: 70,
    timeUsed: "25分30秒",
    rank: "优秀",
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* 结果卡片 */}
      <Card className={`${
        mockResult.isPassed 
          ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-200" 
          : "bg-gradient-to-br from-red-50 to-rose-50 border-red-200"
      }`}>
        <CardContent className="pt-8 pb-8 text-center">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
            mockResult.isPassed ? "bg-green-500" : "bg-red-500"
          }`}>
            {mockResult.isPassed ? (
              <CheckCircle className="w-10 h-10 text-white" />
            ) : (
              <XCircle className="w-10 h-10 text-white" />
            )}
          </div>
          
          <h1 className="text-3xl font-bold mb-2">
            {mockResult.isPassed ? "🎉 恭喜您通过测试！" : "很遗憾，未通过测试"}
          </h1>
          
          <p className={`text-lg mb-6 ${
            mockResult.isPassed ? "text-green-700" : "text-red-700"
          }`}>
            {mockResult.isPassed 
              ? "您的出题能力达到了我们的要求，我们会尽快与您联系" 
              : `及格分数为 ${mockResult.passingScore} 分，建议您进一步学习后重新测试`
            }
          </p>

          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-sm">
            <span className="text-gray-600">您的得分：</span>
            <span className="text-4xl font-bold text-blue-600">{mockResult.score}</span>
            <span className="text-gray-600">/ 100</span>
          </div>
        </CardContent>
      </Card>

      {/* 详细信息 */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold">测试统计</h3>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">正确题数</span>
                <span className="font-medium">{mockResult.correctCount} / {mockResult.totalQuestions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">用时</span>
                <span className="font-medium">{mockResult.timeUsed}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">评级</span>
                <span className="font-medium text-blue-600">{mockResult.rank}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-600" />
              </div>
              <h3 className="font-semibold">下一步</h3>
            </div>
            <div className="space-y-3 text-sm text-gray-700">
              {mockResult.isPassed ? (
                <>
                  <p>✓ 我们将在 1-2 个工作日内通过您预留的联系方式与您沟通</p>
                  <p>✓ 请保持电话畅通，留意邮件通知</p>
                  <p>✓ 通过后将安排出题培训和任务分配</p>
                </>
              ) : (
                <>
                  <p>• 建议复习相关知识后再次尝试</p>
                  <p>• 30天后可重新申请测试</p>
                  <p>• 可查看错题解析提升能力</p>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 操作按钮 */}
      <Card>
        <CardContent className="pt-6 flex gap-4 justify-center">
          <Link href="/candidate/dashboard">
            <Button variant="outline" size="lg">
              返回首页
            </Button>
          </Link>
          {mockResult.isPassed ? (
            <Button size="lg" disabled>
              等待通知
            </Button>
          ) : (
            <Button size="lg" variant="outline">
              查看错题
            </Button>
          )}
        </CardContent>
      </Card>

      {/* 提示信息 */}
      {mockResult.isPassed && (
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-blue-900 mb-2">📌 重要提示：</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• 请确保您填写的联系方式准确有效</li>
              <li>• 我们可能会通过电话或邮件进行进一步沟通</li>
              <li>• 正式出题前会有专门的培训和指导</li>
              <li>• 如有疑问，请联系客服：400-123-4567</li>
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
