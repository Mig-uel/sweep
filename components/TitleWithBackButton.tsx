'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function TitleWithBackButton({ title }: { title: string }) {
  const pathname = usePathname()
  const parentPath =
    pathname.split('/').filter(Boolean).slice(0, -1).join('/') || '/'

  return (
    <div className='flex items-center gap-3'>
      <Link
        href={parentPath}
        className='rounded-full border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition-all hover:border-emerald-600/40 hover:shadow-md'
      >
        <ArrowLeft className='h-4 w-4' />
      </Link>
      <h1 className='text-3xl font-bold'>{title}</h1>
    </div>
  )
}
