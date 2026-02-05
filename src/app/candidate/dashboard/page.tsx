"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GraduationCap, FileText, CheckCircle, Loader2 } from "lucide-react"

export default function CandidateDashboard() {
  const router = useRouter()
  const [step, setStep] = useState<"loading" | "form" | "submitted">("loading")
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    education: "",
    teachingYears: "",
    subjects: [] as string[],
    expertise: "",
    selfIntro: "",
  })

  useEffect(() => {
    checkExistingResume()
  }, [])

  const checkExistingResume = async () => {
    try {
      const response = await fetch("/api/resumes")
      if (response.ok) {
        const data = await response.json()
        if (data.resume) {
          // 已有简历，直接跳转到申请状态页
          router.push("/candidate/applications")
        } else {
          setStep("form")
        }
      } else {
        setStep("form")
      }
    } catch (error) {
      console.error("检查简历失败:", error)
      setStep("form")
    }
  }

  const subjects = [
    "数学", "物理", "化学", "生物", "语文", "英语", 
    "历史", "地理", "政治", "计算机", "其他"
  ]

  const handleSubjectToggle = (subject: string) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter(s => s !== subject)
        : [...prev.subjects, subject]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const response = await fetch("/api/resumes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          education: formData.education,
          teachingYears: formData.teachingYears,
          subjects: formData.subjects,
          specialty: formData.expertise,
          selfIntro: formData.selfIntro,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        alert(error.error || "提交失败，请重试")
        return
      }

      // 显示提交成功状态
      setStep("submitted")
    } catch (error) {
      console.error("提交失败:", error)
      alert("提交失败，请检查网络连接")
    }
  }

  const handleStartExam = () => {
    router.push("/candidate/exam/start")
  }

  if (step === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  if (step === "submitted") {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center py-12">
          <CardContent className="space-y-6">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">信息提交成功！</h2>
              <p className="text-gray-600">
                您的申请信息已提交，接下来请完成测试题以评估您的出题能力
              </p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
              <h3 className="font-semibold text-blue-900 mb-2">测试说明：</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• 测试时间：30 分钟</li>
                <li>• 题目类型：学科知识 + 出题能力评估</li>
                <li>• 通过标准：70 分以上</li>
                <li>• 提交后不可修改，请认真作答</li>
              </ul>
            </div>
            <Button size="lg" onClick={handleStartExam} className="w-full max-w-xs">
              开始测试
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 欢迎横幅 */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-8 text-center">
        <GraduationCap className="w-16 h-16 mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2">申请成为兼职出题老师</h1>
        <p className="text-blue-100">
          填写您的个人信息，完成测试后即可开始出题工作
        </p>
      </div>

      {/* 申请表单 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            基本信息
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 个人信息 */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">真实姓名 *</Label>
                <Input
                  id="fullName"
                  placeholder="请输入真实姓名"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">联系电话 *</Label>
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
                <Label htmlFor="email">电子邮箱 *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="请输入邮箱地址"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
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
                  <option value="本科">本科</option>
                  <option value="硕士">硕士</option>
                  <option value="博士">博士</option>
                  <option value="其他">其他</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="teachingYears">教学/出题经验（年）*</Label>
              <Input
                id="teachingYears"
                type="number"
                placeholder="例如：3"
                value={formData.teachingYears}
                onChange={(e) => setFormData({ ...formData, teachingYears: e.target.value })}
                required
                min="0"
              />
            </div>

            {/* 擅长学科 */}
            <div className="space-y-2">
              <Label>擅长学科（可多选）*</Label>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                {subjects.map((subject) => (
                  <button
                    key={subject}
                    type="button"
                    onClick={() => handleSubjectToggle(subject)}
                    className={`py-2 px-4 rounded-lg border-2 transition-all ${
                      formData.subjects.includes(subject)
                        ? "border-blue-600 bg-blue-50 text-blue-700 font-medium"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
              {formData.subjects.length === 0 && (
                <p className="text-sm text-red-500">请至少选择一个学科</p>
              )}
            </div>

            {/* 专业方向 */}
            <div className="space-y-2">
              <Label htmlFor="expertise">专业方向/特长 *</Label>
              <Input
                id="expertise"
                placeholder="例如：高中数学竞赛、初中物理实验、小学语文阅读理解"
                value={formData.expertise}
                onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
                required
              />
            </div>

            {/* 自我介绍 */}
            <div className="space-y-2">
              <Label htmlFor="selfIntro">自我介绍 *</Label>
              <textarea
                id="selfIntro"
                className="w-full min-h-32 px-3 py-2 rounded-md border border-input bg-background"
                placeholder="请简要介绍您的教学经验、出题经验和优势（100-500字）"
                value={formData.selfIntro}
                onChange={(e) => setFormData({ ...formData, selfIntro: e.target.value })}
                required
                minLength={100}
                maxLength={500}
              />
              <p className="text-sm text-gray-500">
                {formData.selfIntro.length} / 500 字
              </p>
            </div>

            {/* 提交按钮 */}
            <div className="flex gap-4">
              <Button 
                type="submit" 
                size="lg" 
                className="flex-1"
                disabled={formData.subjects.length === 0}
              >
                提交申请信息
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* 提示信息 */}
      <Card className="bg-amber-50 border-amber-200">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-amber-900 mb-2">💡 温馨提示：</h3>
          <ul className="text-sm text-amber-800 space-y-1">
            <li>• 请确保填写信息真实有效，便于后续联系</li>
            <li>• 提交后将进入测试环节，请预留 30 分钟完成测试</li>
            <li>• 测试通过后，我们会尽快与您联系安排出题任务</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
