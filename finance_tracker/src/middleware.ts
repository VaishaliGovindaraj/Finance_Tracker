export { default } from 'next-auth/middleware'

export const config = {
  matcher: ['/dashboard/:path*', '/api/expenses/:path*', '/api/budgets/:path*', '/api/dashboard/:path*']
}
