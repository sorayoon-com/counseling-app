import { createClient } from '@/utils/supabase/server'
import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'
import { updateLog, deleteLog } from '@/app/actions/logs'
import { Trash2 } from 'lucide-react'
import { DeleteButton } from './DeleteButton'

export default async function LogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: log } = await supabase
    .from('counseling_logs')
    .select(`
      *,
      clients ( name )
    `)
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!log) {
    notFound()
  }

  const updateLogWithId = updateLog.bind(null, id)
  const deleteLogWithId = deleteLog.bind(null, id)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">상담일지 상세/수정</h1>
          <p className="text-sm text-slate-500 mt-1">기존 일지 내용을 확인하고 수정할 수 있습니다.</p>
        </div>
        <form action={deleteLogWithId}>
          <DeleteButton />
        </form>
      </div>

      <div className="calm-card">
        <form action={updateLogWithId} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="client_name" className="text-sm font-medium leading-none">내담자 이름 <span className="text-red-500">*</span></label>
              <input id="client_name" name="client_name" defaultValue={(log.clients as any)?.name} required className="calm-input" />
            </div>
            <div className="space-y-2">
              <label htmlFor="date" className="text-sm font-medium leading-none">상담 날짜 <span className="text-red-500">*</span></label>
              <input type="date" id="date" name="date" required defaultValue={log.date} className="calm-input" />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="topic" className="text-sm font-medium leading-none">상담 주제 <span className="text-red-500">*</span></label>
            <input id="topic" name="topic" required defaultValue={log.topic} className="calm-input" />
          </div>

          <div className="space-y-2">
            <label htmlFor="details" className="text-sm font-medium leading-none">세부 상담 내용</label>
            <textarea 
              id="details" 
              name="details" 
              defaultValue={log.details || ''}
              className="calm-input min-h-[200px] resize-y py-3" 
            ></textarea>
          </div>

          <div className="space-y-2">
            <label htmlFor="next_steps" className="text-sm font-medium leading-none">향후 계획 (Next Steps)</label>
            <textarea 
              id="next_steps" 
              name="next_steps" 
              defaultValue={log.next_steps || ''}
              className="calm-input min-h-[100px] resize-y py-3" 
            ></textarea>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 dark:border-slate-800 mt-6 pt-6">
            <Link href="/dashboard" className="calm-button-secondary">목록으로</Link>
            <button type="submit" className="calm-button-primary">수정 내용 저장</button>
          </div>
        </form>
      </div>
    </div>
  )
}
