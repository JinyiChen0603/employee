"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, FileText, CheckCircle } from "lucide-react"

// TODO: 从 API 获取真实数据
const mockTasks = [
  {
    id: "1",
    candidate: { name: "张三", phone: "138****1234" },
    job: { title: "前端开发工程师", company: "阿里巴巴" },
    type: "ID_CARD",
    status: "PENDING",
    createdAt: "2024-01-20 10:30",
  },
  {
    id: "2",
    candidate: { name: "李四", phone: "139****5678" },
    job: { title: "产品经理", company: "腾讯" },
    type: "DIPLOMA",
    status: "PENDING",
    createdAt: "2024-01-19 15:20",
  },
  {
    id: "3",
    candidate: { name: "王五", phone: "137****9012" },
    job: { title: "UI 设计师", company: "字节跳动" },
    type: "BANK_CARD",
    status: "PENDING",
    createdAt: "2024-01-18 09:15",
  },
]

const docTypeMap: Record<string, string> = {
  ID_CARD: "身份证",
  DIPLOMA: "学历证书",
  BANK_CARD: "银行卡",
  CONTRACT: "合同",
  HEALTH_CERT: "健康证",
  OTHER: "其他",
}

export default function TasksPage() {
  const handleApprove = (taskId: string) => {
    // TODO: 实现审核通过逻辑
    console.log("Approve task:", taskId)
  }

  const handleReject = (taskId: string) => {
    // TODO: 实现审核驳回逻辑
    console.log("Reject task:", taskId)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">任务队列</h1>
        <p className="text-gray-600 mt-2">审核候选人提交的入职材料</p>
      </div>

      {/* 任务列表 */}
      <div className="space-y-4">
        {mockTasks.map((task) => (
          <Card key={task.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                      <FileText className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">
                          {task.candidate.name}
                        </h3>
                        <Badge variant="outline">
                          {docTypeMap[task.type]}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {task.candidate.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 ml-15">
                    <span>职位: {task.job.title}</span>
                    <span>·</span>
                    <span>企业: {task.job.company}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {task.createdAt}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleReject(task.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    驳回
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleApprove(task.id)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    通过
                  </Button>
                  <Button variant="outline" size="sm">
                    查看详情
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {mockTasks.length === 0 && (
        <Card className="p-12 text-center">
          <div className="text-gray-400 mb-4">
            <CheckCircle className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            暂无待处理任务
          </h3>
          <p className="text-gray-600">所有任务都已处理完毕</p>
        </Card>
      )}
    </div>
  )
}
