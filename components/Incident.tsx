import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface CaseProps {
  id: string
  district: string
  date: string
}

export default function Case({ id, district, date }: CaseProps) {
  return (
    <Link
      href={`/incidents/${id}`}
      className='group flex flex-col justify-between aspect-square w-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-emerald-600/40 hover:shadow-md'
    >
      <div className='flex flex-col items-start gap-2'>
        <p className='text-lg font-bold tracking-tight text-slate-900'>{id}</p>
        <span className='inline-flex items-center rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600'>
          {district}
        </span>
      </div>

      <div className='flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500'>
        <span>{date}</span>
        <ArrowRight className='h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700' />
      </div>
    </Link>
  )
}
