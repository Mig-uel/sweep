import ImageGallery from '@/components/ImageGallery'
import TitleWithBackButton from '@/components/TitleWithBackButton'

export default async function CasePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const caseId = (await params).id

  return (
    <div className=''>
      <TitleWithBackButton title={`Case #${caseId}`} />

      {/* Temporary hard-coded images */}
      <ImageGallery
        images={['/illegal-dumping-1.jpg', '/illegal-dumping-2.jpg']}
        alt={`Case #${caseId} Images`}
      />
    </div>
  )
}
