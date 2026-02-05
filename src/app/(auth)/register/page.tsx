"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Target } from "lucide-react"

export default function RegisterPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const defaultRole = searchParams.get("role") || "candidate"
  
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
    confirmPassword: "",
    role: defaultRole.toUpperCase(),
    name: "",
    companyName: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("两次密码不一致")
      return
    }

    if (formData.password.length < 6) {
      setError("密码至少6位")
      return
    }

    setLoading(true)

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: formData.phone,
          password: formData.password,
          role: formData.role,
          name: formData.name || undefined,
          companyName: formData.companyName || undefined,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "注册失败")
        return
      }

      // 注册成功，跳转到登录页
      router.push(`/login?role=${defaultRole}`)
    } catch (error) {
      setError("注册失败，请稍后重试")
    } finally {
      setLoading(false)
    }
  }

  const getRoleTitle = () => {
    switch (formData.role) {
      case "COMPANY":
        return "企业人事注册"
      default:
        return "申请成为出题老师"
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Target className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <CardTitle className="text-2xl">注册账号</CardTitle>
          <CardDescription>{getRoleTitle()}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 角色选择 */}
            <div className="space-y-2">
              <Label>用户类型</Label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "CANDIDATE", label: "出题老师" },
                  { value: "COMPANY", label: "企业" },
                ].map((role) => (
                  <Button
                    key={role.value}
                    type="button"
                    variant={formData.role === role.value ? "default" : "outline"}
                    onClick={() => setFormData({ ...formData, role: role.value })}
                    className="w-full"
                  >
                    {role.label}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">手机号</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="请输入手机号"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            {formData.role === "COMPANY" && (
              <div className="space-y-2">
                <Label htmlFor="companyName">企业名称</Label>
                <Input
                  id="companyName"
                  placeholder="请输入企业名称"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                />
              </div>
            )}


            <div className="space-y-2">
              <Label htmlFor="name">姓名（可选）</Label>
              <Input
                id="name"
                placeholder="请输入姓名"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">密码</Label>
              <Input
                id="password"
                type="password"
                placeholder="至少6位"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">确认密码</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="再次输入密码"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
              />
            </div>

            {error && (
              <div className="text-sm text-red-500 text-center">{error}</div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "注册中..." : "注册"}
            </Button>

            <div className="text-center text-sm text-gray-600">
              已有账号？{" "}
              <Link
                href={`/login?role=${defaultRole}`}
                className="text-blue-600 hover:underline"
              >
                立即登录
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
