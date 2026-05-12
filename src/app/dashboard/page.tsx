import { createClient } from '@/utils/supabase/server'
import Link from 'next/link'
import { PlusCircle, Search, Calendar, User, BookOpen } from 'lucide-react'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q } = await searchParams
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch logs and join with clients
  let query = supabase
    .from('counseling_logs')
    .select(`
      id, date, topic, details, next_steps,
      clients ( name )
    `)
    .eq('user_id', user.id)
    .order('date', { ascending: false })

  if (q) {
    // Basic search filtering (note: in a real complex app you might want full-text search)
    // For simplicity, we filter in JS below or use an inner join filter if supported.
  }

  const { data: logs } = await query

  // Filter in JS for client name search if 'q' is provided since Supabase joined queries
  // filtering can be tricky without exact syntax
  const filteredLogs = logs?.filter(log => {
    if (!q) return true
    const searchLower = q.toLowerCase()
    const clientName = (log.clients as any)?.name?.toLowerCase() || ''
    const topic = log.topic.toLowerCase()
    const dateStr = log.date
    return clientName.includes(searchLower) || topic.includes(searchLower) || dateStr.includes(searchLower)
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">상담일지 목록</h1>
          <p className="text-sm text-slate-500 mt-1">최근 작성된 상담 기록들을 확인하세요.</p>
        </div>
        
        <form className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="내담자명, 주제, 날짜 검색..."
            className="calm-input pl-10"
          />
        </form>
      </div>

      {!filteredLogs || filteredLogs.length === 0 ? (
        <div className="calm-card text-center py-16 flex flex-col items-center">
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-full mb-4">
            <BookOpen size={32} className="text-slate-400" />
          </div>
          <h3 className="text-lg font-medium">검색된 일지가 없습니다</h3>
          <p className="text-sm text-slate-500 mt-2 mb-6">첫 상담일지를 작성해보세요.</p>
          <Link href="/logs/new" className="calm-button-primary gap-2">
            <PlusCircle size={18} />
            새 일지 작성하기
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLogs.map((log) => (
            <Link href={`/logs/${log.id}`} key={log.id} className="block group">
              <div className="calm-card h-full hover:shadow-md hover:border-slate-300 dark:hover:border-slate-600 cursor-pointer flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2 text-sm font-medium bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-slate-700 dark:text-slate-300">
                    <User size={14} />
                    {(log.clients as any)?.name}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar size={12} />
                    {format(new Date(log.date), 'yyyy년 M월 d일', { locale: ko })}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors line-clamp-1">{log.topic}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-4 flex-1">
                  {log.details || '내용이 없습니다.'}
                </p>
                {log.next_steps && (
                  <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Next Steps</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-1">{log.next_steps}</p>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
      
      {/* Mobile FAB */}
      <Link href="/logs/new" className="sm:hidden fixed bottom-6 right-6 w-14 h-14 bg-slate-800 text-white rounded-full flex items-center justify-center shadow-lg shadow-slate-300 dark:shadow-slate-900 z-50">
        <PlusCircle size={24} />
      </Link>
    </div>
  )
}
