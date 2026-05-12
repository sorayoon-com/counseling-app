import Link from 'next/link'
import { BookOpen, ChevronLeft } from 'lucide-react'

export default function LogsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border bg-white dark:bg-slate-900 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
            <ChevronLeft size={18} />
            <span>대시보드로 돌아가기</span>
          </Link>
          <div className="flex items-center gap-2 font-medium">
            <BookOpen size={20} className="text-primary" />
            <span>상담일지</span>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
