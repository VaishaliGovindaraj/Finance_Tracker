import LoginForm from '@/components/auth/LoginForm'

export const metadata = {
  title: 'Login | Smart Budget',
  description: 'Sign in to your Smart Budget account',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <LoginForm />
    </div>
  )
}
