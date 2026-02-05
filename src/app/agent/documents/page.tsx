"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, FileText, Download } from "lucide-react"
import { useState } from "react"

// TODO: 从 API 获取真实数据
const mockDocuments = [
  {
    id: "1",
    candidate: "张三",
    job: "前端开发工程师",
    company: "阿里巴巴",
    type: "ID_CARD",
    status: "APPROVED",
    reviewedAt: "2024-01-20 15:30",
  },
  {
    id: "2",
    candidate: "李四",
    job: "产品经理",
    company: "腾讯",
    type: "DIPLOMA",
    status: "PENDING",
    uploadedAt: "2024-01-19 10:20",
  },
  {
    id: "3",
    candidate: "王五",
    job: "UI 设计师",
    company: "字节跳动",
    type: "BANK_CARD",
    status: "REJECTED",
    reviewedAt: "2024-01-18 16:45",
    reviewNotes: "照片不清晰，请重新上传",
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

const statusMap: Record<string, { label: string; color: string }> = {
  PENDING: { label: "待审核", color: "bg-yellow-500" },
  APPROVED: { label: "已通过", color: "bg-green-500" },
  REJECTED: { label: "已驳回", color: "bg-red-500" },
  RESUBMIT_REQUIRED: { label: "需补件", color: "bg-orange-500" },
}

export default function DocumentsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">材料审核</h1>
        <p className="text-gray-600 mt-2">查看和管理所有入职材料</p>
      </div>

      {/* 搜索栏 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="搜索候选人、职位、企业..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline">筛选</Button>
          </div>
        </CardContent>
      </Card>

      {/* 文档列表 */}
      <div className="space-y-4">
        {mockDocuments.map((doc) => (
          <Card key={doc.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CardTitle className="text-lg">{doc.candidate}</CardTitle>
                    <Badge variant="outline">{docTypeMap[doc.type]}</Badge>
                    <Badge className={statusMap[doc.status].color}>
                      {statusMap[doc.status].label}
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>职位: {doc.job}</p>
                    <p>企业: {doc.company}</p>
                    <p>
                      {doc.status === "PENDING"
                        ? `上传于 ${doc.uploadedAt}`
                        : `审核于 ${doc.reviewedAt}`}
                    </p>
                    {doc.reviewNotes && (
                      <p className="text-red-600">备注: {doc.reviewNotes}</p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-1" />
                    下载
                  </Button>
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-1" />
                    查看
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* 统计信息 */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {mockDocuments.filter((d) => d.status === "PENDING").length}
              </div>
              <div className="text-sm text-gray-600 mt-1">待审核</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {mockDocuments.filter((d) => d.status === "APPROVED").length}
              </div>
              <div className="text-sm text-gray-600 mt-1">已通过</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {mockDocuments.filter((d) => d.status === "REJECTED").length}
              </div>
              <div className="text-sm text-gray-600 mt-1">已驳回</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {mockDocuments.length}
              </div>
              <div className="text-sm text-gray-600 mt-1">总计</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
