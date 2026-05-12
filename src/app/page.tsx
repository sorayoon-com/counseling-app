import Link from 'next/link'
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { BookOpen } from 'lucide-react'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/dashboard')
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <main className="max-w-2xl text-center space-y-8">
        <div className="flex justify-center text-slate-700 dark:text-slate-200 mb-8">
          <BookOpen size={64} strokeWidth={1.5} />
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          안정적이고 차분한 상담 기록,<br />
          <span className="text-slate-500">지금 시작하세요</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          내담자와의 소중한 대화를 안전하고 직관적으로 관리할 수 있는 상담일지 애플리케이션입니다.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/login" className="calm-button-primary w-full sm:w-auto px-8 py-3 text-base">
            로그인
          </Link>
          <Link href="/signup" className="calm-button-secondary w-full sm:w-auto px-8 py-3 text-base">
            회원가입
          </Link>
        </div>
      </main>
    </div>
  )
}
