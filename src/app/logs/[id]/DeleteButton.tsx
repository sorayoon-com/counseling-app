'use client'

import { Trash2 } from 'lucide-react'

export function DeleteButton() {
  return (
    <button 
      type="submit" 
      onClick={(e) => {
        if (!confirm('정말로 이 상담일지를 삭제하시겠습니까?')) {
          e.preventDefault()
        }
      }}
      className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
    >
      <Trash2 size={16} />
      <span className="hidden sm:inline">삭제</span>
    </button>
  )
}
