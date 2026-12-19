import { Loader2 } from 'lucide-react'

export default function SelectSkeleton() {
  return (
    <div className='flex h-9 w-full items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm text-slate-500'>
      <Loader2 className='h-4 w-4 animate-spin text-emerald-700' />
      <span>Loading...</span>
    </div>
  )
}
