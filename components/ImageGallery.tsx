'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface ImageGalleryProps {
  images: string[]
  alt?: string
}

export default function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [index, setIndex] = useState(0)

  if (!images.length)
    return (
      <div className='flex aspect-video items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-400 mt-6'>
        No images available
      </div>
    )

  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1))

  return (
    <div className='relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-sm'>
      <div className='relative aspect-video w-full'>
        <Image
          src={images[index]}
          alt={`${alt ?? 'Image'} ${index + 1} of ${images.length}`}
          fill
          className='object-contain'
          loading='eager'
        />
      </div>
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label='Previous image'
            className='absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-700 shadow-md transition hover:bg-white'
          >
            <ChevronLeft className='h-5 w-5' />
          </button>

          <button
            onClick={next}
            aria-label='Next image'
            className='absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-slate-700 shadow-md transition hover:bg-white'
          >
            <ChevronRight className='h-5 w-5' />
          </button>

          <div className='absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white'>
            {index + 1} / {images.length}
          </div>
        </>
      )}
    </div>
  )
}
