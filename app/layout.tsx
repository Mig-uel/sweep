import type { Metadata } from 'next'
import { Questrial, Geist, Inter } from 'next/font/google'
import './globals.css'
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const questrial = Questrial({
  weight: ['400'],
  fallback: ['system-ui', 'arial'],
  preload: true,
  variable: '--font-questrial',
})

export const metadata: Metadata = {
  title: 'S.W.E.E.P.',
  description:
    'S.W.E.E.P. is a web application for the Camera Investigation Unit (CIU) of DSNY. It is designed to help the CIU manage and track their investigations, as well as provide a platform for collaboration and communication between team members.',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className={cn("h-full", "antialiased", questrial.variable, "font-sans", inter.variable)}
    >
      <body className='min-h-full flex flex-col'>
        <main className='flex flex-col flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
          {children}
        </main>
      </body>
    </html>
  )
}
