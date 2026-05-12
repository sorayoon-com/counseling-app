import { createLog } from '@/app/actions/logs'
import { format } from 'date-fns'
import Link from 'next/link'

export default function NewLogPage() {
  const today = format(new Date(), 'yyyy-MM-dd')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">새 상담일지 작성</h1>
        <p className="text-sm text-slate-500 mt-1">새로운 상담 기록을 상세하게 남겨주세요.</p>
      </div>

      <div className="calm-card">
        <form action={createLog} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="client_name" className="text-sm font-medium leading-none">내담자 이름 <span className="text-red-500">*</span></label>
              <input id="client_name" name="client_name" required className="calm-input" placeholder="홍길동" />
            </div>
            <div className="space-y-2">
              <label htmlFor="date" className="text-sm font-medium leading-none">상담 날짜 <span className="text-red-500">*</span></label>
              <input type="date" id="date" name="date" required defaultValue={today} className="calm-input" />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="topic" className="text-sm font-medium leading-none">상담 주제 <span className="text-red-500">*</span></label>
            <input id="topic" name="topic" required className="calm-input" placeholder="직장 내 스트레스 및 번아웃" />
          </div>

          <div className="space-y-2">
            <label htmlFor="details" className="text-sm font-medium leading-none">세부 상담 내용</label>
            <textarea 
              id="details" 
              name="details" 
              className="calm-input min-h-[200px] resize-y py-3" 
              placeholder="상담 중 나눈 주요 대화 내용, 내담자의 반응 및 감정 상태 등을 기록하세요..."
            ></textarea>
          </div>

          <div className="space-y-2">
            <label htmlFor="next_steps" className="text-sm font-medium leading-none">향후 계획 (Next Steps)</label>
            <textarea 
              id="next_steps" 
              name="next_steps" 
              className="calm-input min-h-[100px] resize-y py-3" 
              placeholder="다음 회기까지의 과제, 상담사가 준비할 사항 등을 기록하세요."
            ></textarea>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Link href="/dashboard" className="calm-button-secondary">취소</Link>
            <button type="submit" className="calm-button-primary">저장하기</button>
          </div>
        </form>
      </div>
    </div>
  )
}
