"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, FileText } from "lucide-react"

export default function ResumePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    education: "",
    workYears: "",
    expectedSalary: "",
    skills: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: 提交简历数据
    console.log("Submit resume:", formData)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold">简历管理</h1>
        <p className="text-gray-600 mt-2">完善您的简历信息，提高求职成功率</p>
      </div>

      {/* 简历文件上传 */}
      <Card>
        <CardHeader>
          <CardTitle>简历文件</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer">
            <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-sm text-gray-600 mb-2">
              点击上传或拖拽文件到此处
            </p>
            <p className="text-xs text-gray-500">
              支持 PDF、Word 格式，大小不超过 10MB
            </p>
            <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
          </div>
        </CardContent>
      </Card>

      {/* 基本信息 */}
      <Card>
        <CardHeader>
          <CardTitle>基本信息</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">姓名 *</Label>
                <Input
                  id="fullName"
                  placeholder="请输入姓名"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">手机号 *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="请输入手机号"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">邮箱</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="请输入邮箱"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="education">最高学历 *</Label>
                <select
                  id="education"
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  required
                >
                  <option value="">请选择</option>
                  <option value="高中">高中</option>
                  <option value="大专">大专</option>
                  <option value="本科">本科</option>
                  <option value="硕士">硕士</option>
                  <option value="博士">博士</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="workYears">工作年限</Label>
                <Input
                  id="workYears"
                  type="number"
                  placeholder="年"
                  value={formData.workYears}
                  onChange={(e) => setFormData({ ...formData, workYears: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expectedSalary">期望薪资</Label>
                <Input
                  id="expectedSalary"
                  placeholder="例如：15k-20k"
                  value={formData.expectedSalary}
                  onChange={(e) => setFormData({ ...formData, expectedSalary: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">技能标签</Label>
              <Input
                id="skills"
                placeholder="多个技能用逗号分隔，例如：React, TypeScript, Node.js"
                value={formData.skills}
                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
              />
            </div>

            <Button type="submit" size="lg">
              <FileText className="w-4 h-4 mr-2" />
              保存简历
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* 入职材料 */}
      <Card>
        <CardHeader>
          <CardTitle>入职材料（预上传）</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label>身份证</Label>
              <div className="mt-2 border rounded-lg p-4 hover:border-blue-500 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <Upload className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">上传身份证照片</span>
                </div>
              </div>
            </div>
            <div>
              <Label>学历证书</Label>
              <div className="mt-2 border rounded-lg p-4 hover:border-blue-500 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <Upload className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">上传学历证书</span>
                </div>
              </div>
            </div>
            <div>
              <Label>银行卡</Label>
              <div className="mt-2 border rounded-lg p-4 hover:border-blue-500 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <Upload className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">上传银行卡照片</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-gray-500">
              提示：这些材料会在您接受 Offer 后提交给企业或代理公司
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
