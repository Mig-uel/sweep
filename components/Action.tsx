import Link from 'next/link'

export default function ActionButton({
  icon,
  text,
  href,
}: {
  icon?: React.ReactNode
  text: string
  href: string
}) {
  return (
    <Link
      href={href}
      className='group flex flex-row items-center justify-center gap-2.5 aspect-square w-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-emerald-600/40 hover:shadow-md'
    >
      {icon && (
        <span className='text-slate-600 transition-colors group-hover:text-emerald-700'>
          {icon}
        </span>
      )}
      <p className='text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-emerald-700'>
        {text}
      </p>
    </Link>
  )
}
