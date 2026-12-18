import { createAdminClient } from '@/lib/supabase/server'
import { District } from '../../types/types'

export async function getDistricts(): Promise<District[]> {
  const supabase = createAdminClient()

  const { data } = await supabase
    .from('districts')
    .select('id, borough, name')
    .order('id', {
      ascending: true,
    })

  return data ?? []
}
