import Case from './Incident'

export default function CaseList() {
  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
      {/* Temporary hard-coded cases */}
      <Case
        id='26INC0769'
        district='BX01'
        date='Nov 29, 2026'
      />
      <Case
        id='26INC0781'
        district='BX06'
        date='Dec 15, 2026'
      />
      <Case
        id='26INC0784'
        district='BX02'
        date='Dec 15, 2026'
      />
      <Case
        id='26INC0788'
        district='BX12'
        date='Dec 18, 2026'
      />
    </div>
  )
}
