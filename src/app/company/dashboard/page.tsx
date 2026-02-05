"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserPlus, CheckCircle, Clock, Loader2 } from "lucide-react"

interface DashboardStats {
  weekNew: number
  pending: number
  monthPassed: number
  total: number
}

interface RecentApplication {
  name: string
  subject: string
  time: string
}

interface ProcessStat {
  label: string
  count: number
  percentage: number
}

export default function CompanyDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentApplications, setRecentApplications] = useState<RecentApplication[]>([])
  const [processStats, setProcessStats] = useState<ProcessStat[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await fetch("/api/dashboard/stats")
      if (response.ok) {
        const data = await response.json()
        setStats(data.stats)
        setRecentApplications(data.recentApplications)
        setProcessStats(data.processStats || [])
      }
    } catch (error) {
      console.error("获取数据失败:", error)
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

  const statsCards = [
    {
      title: "本周新申请",
      value: stats?.weekNew || 0,
      icon: UserPlus,
      description: "最近7天",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "待审核",
      value: stats?.pending || 0,
      icon: Clock,
      description: "等待处理",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "本月通过",
      value: stats?.monthPassed || 0,
      icon: CheckCircle,
      description: "+3 vs 上月",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "申请总数",
      value: stats?.total || 0,
      icon: Users,
      description: "累计申请",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">仪表板</h1>
        <p className="text-gray-600 mt-2">出题老师招募数据概览</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat) => {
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

      {/* 最近活动 */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>最新申请</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentApplications.length > 0 ? (
                recentApplications.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">{item.name[0]}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">{item.subject}</p>
                  </div>
                  <div className="text-sm text-gray-500">{item.time}</div>
                </div>
              ))
              ) : (
                <p className="text-center text-gray-500 py-8">暂无申请记录</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>申请流程统计</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {processStats.length > 0 ? (
                processStats.map((stage) => (
                <div key={stage.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">{stage.label}</span>
                    <span className="font-medium">{stage.count}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600"
                      style={{ width: `${stage.percentage}%` }}
                    />
                  </div>
                </div>
              ))
              ) : (
                <p className="text-center text-gray-500 py-8">暂无数据</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
