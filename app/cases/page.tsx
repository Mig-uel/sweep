import CaseList from '@/components/CaseList'
import TitleWithBackButton from '@/components/TitleWithBackButton'

export default function Cases() {
  return (
    <div className=''>
      <TitleWithBackButton title='Cases' />

      <div className='my-4'>
        <p className='text-xl font-semibold'>Create Case</p>
      </div>

      <div className='my-4'>
        <p className='text-xl font-semibold mb-4'>Open Cases</p>
        <CaseList />
      </div>
    </div>
  )
}
