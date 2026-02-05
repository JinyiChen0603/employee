import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, FileCheck, Target, CheckCircle, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* 顶部导航 */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold">出题老师招聘平台</span>
          </div>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">登录</Button>
            </Link>
            <Link href="/register">
              <Button>注册</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6">
          招聘兼职出题老师
          <br />
          <span className="text-blue-600">在家办公 · 按题计费 · 自由时间</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          诚邀优秀教师加入我们的出题团队，在线提交申请，完成能力测试，即可开始兼职出题工作
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/register?role=candidate">
            <Button size="lg" className="text-lg h-12 px-8">
              立即申请成为出题老师
            </Button>
          </Link>
          <Link href="/login?role=candidate">
            <Button size="lg" variant="outline" className="text-lg h-12 px-8">
              已有账号，直接登录
            </Button>
          </Link>
        </div>
      </section>

      {/* 企业端入口 */}
      <section className="bg-gradient-to-r from-indigo-50 to-purple-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-indigo-200 shadow-lg">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-8 h-8 text-indigo-600" />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-bold mb-2">企业端登录入口</h2>
                    <p className="text-gray-600 mb-4">
                      人事HR请从这里登录，管理招聘流程、查看应聘者信息、安排测试和面试
                    </p>
                    <div className="flex gap-3 justify-center md:justify-start flex-wrap">
                      <Link href="/login?role=company">
                        <Button size="lg" variant="default" className="bg-indigo-600 hover:bg-indigo-700">
                          <Building2 className="w-4 h-4 mr-2" />
                          企业端登录
                        </Button>
                      </Link>
                      <Link href="/register?role=company">
                        <Button size="lg" variant="outline" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50">
                          注册企业账号
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 招聘优势 */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">为什么选择我们？</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* 时间自由 */}
          <Card className="border-2 hover:border-blue-500 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle>时间自由</CardTitle>
              <CardDescription>在家办公，灵活安排</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  在家即可完成工作
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  自主安排出题时间
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  不影响本职工作
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  长期稳定合作
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* 报酬可观 */}
          <Card className="border-2 hover:border-green-500 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <CardTitle>报酬可观</CardTitle>
              <CardDescription>按题计费，多劳多得</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  每题 10-50 元不等
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  根据质量评级加成
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  月结算，准时到账
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  优秀者可长期合作
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* 流程简单 */}
          <Card className="border-2 hover:border-purple-500 transition-colors">
            <CardHeader>
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <CardTitle>流程简单</CardTitle>
              <CardDescription>3步开始工作</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-100 text-purple-600 text-xs flex items-center justify-center font-medium">1</span>
                  在线填写申请信息
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-100 text-purple-600 text-xs flex items-center justify-center font-medium">2</span>
                  完成30分钟能力测试
                </li>
                <li className="flex items-center gap-2">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-purple-100 text-purple-600 text-xs flex items-center justify-center font-medium">3</span>
                  通过后即可开始出题
                </li>
              </ul>
              <Link href="/register?role=candidate">
                <Button className="w-full mt-6">
                  立即申请
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 招聘要求 */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">招聘要求</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  基本要求
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>• 本科及以上学历</p>
                <p>• 1年以上教学或出题经验</p>
                <p>• 熟悉所教学科的知识体系</p>
                <p>• 具备良好的文字表达能力</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  优先条件
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>• 在职或退休教师优先</p>
                <p>• 有命题或审题经验优先</p>
                <p>• 硕士及以上学历优先</p>
                <p>• 熟悉多个学科者优先</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">开启您的兼职出题之旅</h2>
        <p className="text-gray-600 mb-8">只需3步，即可开始在家赚钱</p>
        <Link href="/register?role=candidate">
          <Button size="lg" className="text-lg h-12 px-8">
            立即申请
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">
          <p>© 2026 出题老师招聘平台. All rights reserved.</p>
          <p className="mt-2">联系我们：400-123-4567 | hr@example.com</p>
        </div>
      </footer>
    </div>
  )
}
