import Link from 'next/link'
import { login } from '@/app/actions/auth'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string }>
}) {
  const { message } = await searchParams

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md calm-card space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight">환영합니다</h1>
          <p className="text-sm text-slate-500 mt-2">이메일과 비밀번호로 로그인해주세요</p>
        </div>
        <form className="space-y-4" action={login}>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none" htmlFor="email">
              이메일 주소
            </label>
            <input
              className="calm-input"
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none" htmlFor="password">
              비밀번호
            </label>
            <input
              className="calm-input"
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
            />
          </div>
          <button className="calm-button-primary w-full" type="submit">
            로그인
          </button>
          {message && (
            <p className="text-sm text-red-500 text-center mt-4 bg-red-50 p-2 rounded-lg">
              {message}
            </p>
          )}
        </form>
        <div className="text-center text-sm text-slate-500">
          계정이 없으신가요?{' '}
          <Link href="/signup" className="underline underline-offset-4 hover:text-slate-800 dark:hover:text-slate-200">
            회원가입
          </Link>
        </div>
      </div>
    </div>
  )
}
