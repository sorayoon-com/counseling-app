import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { logout } from '@/app/actions/auth'
import { BookOpen, LogOut, PlusCircle } from 'lucide-react'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border bg-white dark:bg-slate-900 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 font-medium text-lg hover:opacity-80 transition-opacity">
            <BookOpen size={24} className="text-primary" />
            <span>상담일지</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/logs/new" className="calm-button-primary h-9 px-3 text-sm gap-1 hidden sm:flex">
              <PlusCircle size={16} />
              새 일지 작성
            </Link>
            <form action={logout}>
              <button type="submit" className="text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 flex items-center gap-1 text-sm p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <LogOut size={18} />
                <span className="hidden sm:inline">로그아웃</span>
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
