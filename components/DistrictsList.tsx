import { getDistricts } from '@/lib/supabase/db'

export async function DistrictsList() {
  const districts = await getDistricts()
  console.log(districts)

  return (
    <ul>
      {districts.map(({ id }) => (
        <li key={id}>{id}</li>
      ))}
    </ul>
  )
}
