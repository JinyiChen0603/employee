import { Metadata } from "next"
import AgentLayout from "@/components/layout/AgentLayout"

export const metadata: Metadata = {
  title: "代理端 - 招聘代理系统",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AgentLayout>{children}</AgentLayout>
}
