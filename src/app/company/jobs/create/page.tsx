"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CreateJobPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: "",
    location: "",
    salaryMin: "",
    salaryMax: "",
    employmentType: "直签",
    needExam: false,
    needAgent: false,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          salaryMin: parseInt(formData.salaryMin),
          salaryMax: parseInt(formData.salaryMax),
        }),
      })

      if (response.ok) {
        router.push("/company/jobs")
      }
    } catch (error) {
      console.error("Failed to create job:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href="/company/jobs">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">发布职位</h1>
        <p className="text-gray-600 mt-2">填写职位信息并发布</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>职位信息</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">职位名称 *</Label>
              <Input
                id="title"
                placeholder="例如：前端开发工程师"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">工作地点 *</Label>
              <Input
                id="location"
                placeholder="例如：北京"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="salaryMin">最低薪资（元/月）*</Label>
                <Input
                  id="salaryMin"
                  type="number"
                  placeholder="15000"
                  value={formData.salaryMin}
                  onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salaryMax">最高薪资（元/月）*</Label>
                <Input
                  id="salaryMax"
                  type="number"
                  placeholder="25000"
                  value={formData.salaryMax}
                  onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="employmentType">用工形式 *</Label>
              <select
                id="employmentType"
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
                value={formData.employmentType}
                onChange={(e) => setFormData({ ...formData, employmentType: e.target.value })}
              >
                <option value="直签">直签</option>
                <option value="外包">外包</option>
                <option value="派遣">派遣</option>
                <option value="实习">实习</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">职位描述 *</Label>
              <textarea
                id="description"
                className="w-full min-h-32 px-3 py-2 rounded-md border border-input bg-background"
                placeholder="请详细描述工作内容、工作环境等..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="requirements">任职要求 *</Label>
              <textarea
                id="requirements"
                className="w-full min-h-32 px-3 py-2 rounded-md border border-input bg-background"
                placeholder="请列出学历、技能、经验等要求..."
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                required
              />
            </div>

            <div className="space-y-4">
              <Label>流程配置</Label>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.needExam}
                    onChange={(e) => setFormData({ ...formData, needExam: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">需要笔试</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.needAgent}
                    onChange={(e) => setFormData({ ...formData, needAgent: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm">需要代理协助</span>
                </label>
              </div>
            </div>

            <div className="flex gap-4">
              <Button type="submit" size="lg" disabled={loading}>
                {loading ? "发布中..." : "发布职位"}
              </Button>
              <Link href="/company/jobs">
                <Button type="button" variant="outline" size="lg">
                  取消
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
