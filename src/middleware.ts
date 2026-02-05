export { default } from "next-auth/middleware"

export const config = {
  matcher: ["/company/:path*", "/candidate/:path*", "/agent/:path*"],
}
