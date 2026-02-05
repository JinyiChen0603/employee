import { Metadata } from "next"
import CandidateLayout from "@/components/layout/CandidateLayout"

export const metadata: Metadata = {
  title: "求职端 - 招聘代理系统",
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <CandidateLayout>{children}</CandidateLayout>
}
