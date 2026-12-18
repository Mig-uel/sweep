import ActionButton from '@/components/ActionButton'
import Year from '@/components/Year'
import {
  BriefcaseBusiness,
  Video,
  ShieldAlertIcon,
  FileSpreadsheet,
} from 'lucide-react'
import Image from 'next/image'
import { Suspense } from 'react'

export default function Home() {
  return (
    <main className='flex flex-col flex-1 w-full max-w-6xl  items-center font-sans justify-between px-4 py-8 sm:px-6 lg:px-8'>
      {/* Header Container */}
      <div className='flex flex-col items-center gap-4 sm:flex-row sm:gap-2 sm:items-center text-black self-start'>
        {/* Logo */}
        <div className=''>
          <div className='flex flex-col items-center gap-2 sm:flex-row sm:items-center'>
            <Image
              src='/dsny_logo.png'
              alt='DSNY logo'
              width={70}
              height={38}
            />
            <div className='text-5xl font-bold'>S.W.E.E.P.</div>
          </div>

          <div className='text-lg font-medium text-zinc-600 dark:text-zinc-400 ml-20'>
            Surveillance Waste Enforcement Efficiency Platform
          </div>
        </div>
      </div>

      <div className='flex flex-col items-center gap-6 text-center sm:items-start sm:text-left'>
        <h1 className='max-w-sm text-3xl font-bold leading-10 tracking-tight text-black '>
          What would you like to do?
        </h1>

        {/* Actions */}
        <div className='flex flex-col gap-4 text-base font-medium sm:flex-row'>
          <div className='flex flex-col gap-4 sm:gap-4'>
            <div className='flex flex-col gap-4 sm:flex-row'>
              {/* Action Buttons */}
              <ActionButton
                icon={<BriefcaseBusiness />}
                text='Cases'
                height='h-32'
                rounded='rounded-lg'
                link='/cases'
              />
              <ActionButton
                icon={<ShieldAlertIcon />}
                text='Impounds'
                height='h-32'
                rounded='rounded-lg'
                link='/impounds'
              />
              <ActionButton
                icon={<Video />}
                text='Cameras'
                height='h-32'
                rounded='rounded-lg'
                link='/cameras'
              />
              <ActionButton
                icon={<FileSpreadsheet />}
                text='Reports'
                height='h-32'
                rounded='rounded-lg'
                link='/reports'
              />
            </div>
          </div>
        </div>
      </div>

      <footer className='flex flex-col items-center justify-center w-full gap-4 py-8 mt-8 border-t sm:flex-row sm:justify-between'>
        <div className='text-sm text-zinc-600 dark:text-zinc-400'>
          <Suspense>
            &copy; <Year /> S.W.E.E.P. All rights reserved.
          </Suspense>
        </div>
        <div className='flex gap-4 text-sm text-zinc-600 dark:text-zinc-400'>
          <a
            href='#'
            className='hover:underline'
          >
            Privacy Policy
          </a>
          <a
            href='#'
            className='hover:underline'
          >
            Terms of Service
          </a>
        </div>
      </footer>
    </main>
  )
}
