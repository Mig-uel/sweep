import CaseList from '@/components/IncidentList'
import TitleWithBackButton from '@/components/TitleWithBackButton'
import { getCameraTypes, getDistricts } from '@/lib/supabase/db'
import { Suspense } from 'react'
import AddCameraModal from './AddCameraModal'

export default async function Cameras() {
  const districts = await getDistricts()
  const cameraTypes = await getCameraTypes()

  return (
    <div className=''>
      <div className='flex items-center justify-between'>
        <TitleWithBackButton title='Cameras' />
        <Suspense fallback={<div>Loading...</div>}>
          <AddCameraModal
            districts={districts}
            cameraTypes={cameraTypes}
          />
        </Suspense>
      </div>

      <div className='my-4'>
        <p className='text-xl font-semibold mb-4'>Open Incidents</p>
        <CaseList />
      </div>
    </div>
  )
}
