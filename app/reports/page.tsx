import { DistrictsList } from '@/components/DistrictsList'
import { Suspense } from 'react'

export default async function Reports() {
  return (
    <main>
      <h1 className='text-2xl font-bold'>Reports</h1>

      <Suspense fallback={<div>Loading...</div>}>
        <DistrictsList />
      </Suspense>
    </main>
  )
}
