"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, MapPin, DollarSign, Users, Eye } from "lucide-react"

// TODO: 从 API 获取真实数据
const mockJobs = [
  {
    id: "1",
    title: "前端开发工程师",
    location: "北京",
    salaryMin: 15000,
    salaryMax: 25000,
    employmentType: "直签",
    status: "OPEN",
    viewCount: 156,
    applicationCount: 24,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "产品经理",
    location: "上海",
    salaryMin: 20000,
    salaryMax: 35000,
    employmentType: "外包",
    status: "OPEN",
    viewCount: 89,
    applicationCount: 12,
    createdAt: "2024-01-10",
  },
  {
    id: "3",
    title: "UI 设计师",
    location: "深圳",
    salaryMin: 12000,
    salaryMax: 20000,
    employmentType: "派遣",
    status: "CLOSED",
    viewCount: 234,
    applicationCount: 45,
    createdAt: "2024-01-05",
  },
]

export default function JobsPage() {
  const [jobs] = useState(mockJobs)

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "OPEN":
        return <Badge className="bg-green-500">招聘中</Badge>
      case "CLOSED":
        return <Badge variant="secondary">已关闭</Badge>
      case "FILLED":
        return <Badge variant="outline">已招满</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">职位管理</h1>
          <p className="text-gray-600 mt-2">管理您发布的所有职位</p>
        </div>
        <Link href="/company/jobs/create">
          <Button size="lg">
            <Plus className="w-4 h-4 mr-2" />
            发布职位
          </Button>
        </Link>
      </div>

      {/* 职位列表 */}
      <div className="grid gap-4">
        {jobs.map((job) => (
          <Card key={job.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-xl">{job.title}</CardTitle>
                    {getStatusBadge(job.status)}
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {job.salaryMin / 1000}k - {job.salaryMax / 1000}k
                    </span>
                    <Badge variant="outline">{job.employmentType}</Badge>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex gap-6 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {job.viewCount} 浏览
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {job.applicationCount} 申请
                  </span>
                  <span>发布于 {job.createdAt}</span>
                </div>
                <div className="flex gap-2">
                  <Link href={`/company/jobs/${job.id}/applications`}>
                    <Button variant="outline" size="sm">
                      查看申请
                    </Button>
                  </Link>
                  <Link href={`/company/jobs/${job.id}/edit`}>
                    <Button variant="outline" size="sm">
                      编辑
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {jobs.length === 0 && (
        <Card className="p-12 text-center">
          <div className="text-gray-400 mb-4">
            <Briefcase className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            还没有发布职位
          </h3>
          <p className="text-gray-600 mb-6">开始发布您的第一个职位吧</p>
          <Link href="/company/jobs/create">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              发布职位
            </Button>
          </Link>
        </Card>
      )}
    </div>
  )
}
