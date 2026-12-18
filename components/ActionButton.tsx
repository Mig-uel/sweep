import Link from 'next/link'

export default function ActionButton({
  icon,
  text,
  height = 'h-12',
  rounded = 'rounded-full',
  link,
}: {
  icon?: React.ReactNode
  text: string
  height?: string
  rounded?: string
  link: string
}) {
  return (
    <Link
      href={link}
      className={`flex ${height} w-full items-center justify-center gap-1 ${rounded} bg-foreground text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-50 hover:cursor-pointer text-xl`}
    >
      <span className='flex items-center justify-center size-4'>{icon}</span>{' '}
      {text}
    </Link>
  )
}
