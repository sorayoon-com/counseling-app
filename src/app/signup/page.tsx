import Link from 'next/link'
import { signup } from '@/app/actions/auth'

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string }>
}) {
  const { message } = await searchParams

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md calm-card space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight">회원가입</h1>
          <p className="text-sm text-slate-500 mt-2">새로운 계정을 생성하여 상담일지를 관리하세요</p>
        </div>
        <form className="space-y-4" action={signup}>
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
            가입하기
          </button>
          {message && (
            <p className="text-sm text-red-500 text-center mt-4 bg-red-50 p-2 rounded-lg">
              {message}
            </p>
          )}
        </form>
        <div className="text-center text-sm text-slate-500">
          이미 계정이 있으신가요?{' '}
          <Link href="/login" className="underline underline-offset-4 hover:text-slate-800 dark:hover:text-slate-200">
            로그인
          </Link>
        </div>
      </div>
    </div>
  )
}
