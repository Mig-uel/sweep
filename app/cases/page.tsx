import CaseList from '@/components/CaseList'
import CreateCaseForm from '@/components/CreateCaseForm'
import TitleWithBackButton from '@/components/TitleWithBackButton'

export default function Cases() {
  return (
    <div className=''>
      <TitleWithBackButton title='Cases' />

      <div className='my-4'>
        <p className='text-xl font-semibold mb-4'>Create Case</p>

        <CreateCaseForm />
      </div>

      <div className='my-4'>
        <p className='text-xl font-semibold mb-4'>Open Cases</p>
        <CaseList />
      </div>
    </div>
  )
}
