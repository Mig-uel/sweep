import {
  BriefcaseBusiness,
  FileSpreadsheet,
  ShieldAlertIcon,
  Video,
} from 'lucide-react'
import Action from './Action'

export default function ActionsList() {
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-4 w-full lg:grid-cols-5'>
      <Action
        icon={<BriefcaseBusiness />}
        text='Incidents'
        href='/incidents'
      />
      <Action
        icon={<ShieldAlertIcon />}
        text='Impounds'
        href='/impounds'
      />
      <Action
        icon={<Video />}
        text='Cameras'
        href='/cameras'
      />
      <Action
        icon={<FileSpreadsheet />}
        text='Reports'
        href='/reports'
      />
    </div>
  )
}
