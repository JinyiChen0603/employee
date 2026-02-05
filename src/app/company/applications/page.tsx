"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, Loader2 } from "lucide-react"
import Link from "next/link"

const statusMap: Record<string, { label: string; color: string }> = {
  SUBMITTED: { label: "待审核", color: "bg-gray-500" },
  EXAM_SCHEDULED: { label: "待测试", color: "bg-yellow-500" },
  EXAM_COMPLETED: { label: "测试完成", color: "bg-purple-500" },
  PASSED: { label: "已通过", color: "bg-green-500" },
  REJECTED: { label: "未通过", color: "bg-red-500" },
}

interface Candidate {
  id: string
  candidate: {
    name: string
    phone: string
    subjects: string[]
    specialty: string | null
  }
  status: string
  createdAt: string
  examScore: number | null
  education?: string | null
  teachingYears?: number | null
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Candidate[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    fetchCandidates()
  }, [])

  const fetchCandidates = async () => {
    try {
      const response = await fetch("/api/candidates")
      if (response.ok) {
        const data = await response.json()
        setApplications(data.candidates || [])
      } else {
        console.error("获取候选人失败")
      }
    } catch (error) {
      console.error("获取候选人失败:", error)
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">候选人管理</h1>
        <p className="text-gray-600 mt-2">查看和管理出题老师申请</p>
      </div>

      {/* 搜索和筛选 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="搜索老师姓名、学科..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              筛选
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* 申请列表 */}
      <div className="space-y-4">
        {applications.map((application) => (
          <Card key={application.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-lg font-medium text-blue-600">
                        {application.candidate.name[0]}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">
                        {application.candidate.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {application.candidate.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600 ml-15">
                    <span className="flex items-center gap-1">
                      <span className="text-gray-500">学科:</span>
                      <span className="font-medium">{application.candidate.subjects.join("、")}</span>
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <span className="text-gray-500">专长:</span>
                      <span>{application.candidate.specialty}</span>
                    </span>
                    <span>·</span>
                    <span>提交于 {application.createdAt}</span>
                    {application.examScore && (
                      <>
                        <span>·</span>
                        <span className="text-green-600 font-medium">
                          测试得分: {application.examScore}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={statusMap[application.status].color}>
                    {statusMap[application.status].label}
                  </Badge>
                  <Link href={`/company/applications/${application.id}`}>
                    <Button variant="outline" size="sm">
                      查看详情
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {applications.length === 0 && (
        <Card className="p-12 text-center">
          <div className="text-gray-400 mb-4">
            <Search className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            暂无申请
          </h3>
          <p className="text-gray-600">等待出题老师提交申请</p>
        </Card>
      )}
    </div>
  )
}
