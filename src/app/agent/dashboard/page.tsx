import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckSquare, Clock, CheckCircle, AlertCircle } from "lucide-react"

export default function AgentDashboard() {
  // TODO: 从数据库获取实际数据
  const stats = [
    {
      title: "待审核材料",
      value: "12",
      icon: Clock,
      description: "需要处理",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "审核中",
      value: "8",
      icon: CheckSquare,
      description: "进行中",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "本周完成",
      value: "24",
      icon: CheckCircle,
      description: "已通过",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "需补件",
      value: "5",
      icon: AlertCircle,
      description: "待候选人",
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">工作台</h1>
        <p className="text-gray-600 mt-2">查看您的工作概览和待办事项</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {stat.title}
                </CardTitle>
                <div className={`w-10 h-10 rounded-full ${stat.bgColor} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* 最近任务 */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>待审核材料</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50">
                  <div>
                    <p className="font-medium">张三 - 身份证审核</p>
                    <p className="text-sm text-gray-500">前端开发工程师 · 阿里巴巴</p>
                  </div>
                  <Clock className="w-4 h-4 text-orange-500" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>客户项目</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { company: "阿里巴巴", candidates: 15, pending: 3 },
                { company: "腾讯", candidates: 12, pending: 2 },
                { company: "字节跳动", candidates: 8, pending: 1 },
              ].map((project) => (
                <div key={project.company} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <p className="font-medium">{project.company}</p>
                    <p className="text-sm text-gray-500">
                      {project.candidates} 个候选人
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-orange-600">
                      {project.pending} 待处理
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
