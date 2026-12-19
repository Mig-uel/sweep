import CaseList from '@/components/IncidentList'
import CreateCaseForm from '@/components/CreateCaseForm'
import TitleWithBackButton from '@/components/TitleWithBackButton'

export default function Cases() {
  return (
    <div className=''>
      <TitleWithBackButton title='Incidents' />

      <div className='my-4'>
        <p className='text-xl font-semibold mb-4'>Create Incident</p>

        <CreateCaseForm />
      </div>

      <div className='my-4'>
        <p className='text-xl font-semibold mb-4'>Open Incidents</p>
        <CaseList />
      </div>
    </div>
  )
}
