import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className='flex flex-1 flex-col items-center justify-center py-16 text-center'>
      <div className='w-full max-w-md space-y-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm'>
        <p className='text-7xl font-bold tracking-tight text-emerald-700'>
          404
        </p>

        <div className='space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight text-slate-900'>
            Page not found
          </h1>
          <p className='text-sm text-slate-500'>
            We couldn&apos;t find the page or record you&apos;re looking for. It
            may have been moved or the URL might be off.
          </p>
        </div>

        <div className='flex flex-col justify-center gap-2 pt-2 sm:flex-row'>
          <Button
            asChild
            className='bg-emerald-700 text-white hover:bg-emerald-800'
          >
            <Link href='/'>
              <ArrowLeft className='mr-2 h-4 w-4' />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
