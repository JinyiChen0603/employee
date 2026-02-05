import { Metadata } from "next"
import CompanyLayout from "@/components/layout/CompanyLayout"

export const metadata: Metadata = {
  title: "企业端 - 招聘代理系统",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <CompanyLayout>{children}</CompanyLayout>
}
