"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, MapPin, DollarSign, Briefcase } from "lucide-react"

// TODO: 从 API 获取真实数据
const mockJobs = [
  {
    id: "1",
    title: "前端开发工程师",
    company: "阿里巴巴",
    location: "北京",
    salaryMin: 15000,
    salaryMax: 25000,
    employmentType: "直签",
    requirements: "3-5年经验",
    createdAt: "2024-01-20",
  },
  {
    id: "2",
    title: "产品经理",
    company: "腾讯",
    location: "深圳",
    salaryMin: 20000,
    salaryMax: 35000,
    employmentType: "外包",
    requirements: "5-7年经验",
    createdAt: "2024-01-19",
  },
  {
    id: "3",
    title: "UI 设计师",
    company: "字节跳动",
    location: "上海",
    salaryMin: 12000,
    salaryMax: 20000,
    employmentType: "派遣",
    requirements: "2-4年经验",
    createdAt: "2024-01-18",
  },
]

export default function JobsPage() {
  const [jobs] = useState(mockJobs)
  const [searchQuery, setSearchQuery] = useState("")

  const handleApply = async (jobId: string) => {
    // TODO: 实现投递逻辑
    console.log("Apply to job:", jobId)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">职位搜索</h1>
        <p className="text-gray-600 mt-2">找到适合您的工作机会</p>
      </div>

      {/* 搜索栏 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="搜索职位、公司..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button>搜索</Button>
          </div>
        </CardContent>
      </Card>

      {/* 职位列表 */}
      <div className="grid gap-4">
        {jobs.map((job) => (
          <Card key={job.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                  <p className="text-gray-600 font-medium mb-3">{job.company}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {job.salaryMin / 1000}k - {job.salaryMax / 1000}k
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {job.requirements}
                    </span>
                    <Badge variant="outline">{job.employmentType}</Badge>
                  </div>
                </div>
                <Button onClick={() => handleApply(job.id)}>
                  立即投递
                </Button>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {jobs.length === 0 && (
        <Card className="p-12 text-center">
          <div className="text-gray-400 mb-4">
            <Search className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            暂无职位
          </h3>
          <p className="text-gray-600">尝试调整搜索条件</p>
        </Card>
      )}
    </div>
  )
}
