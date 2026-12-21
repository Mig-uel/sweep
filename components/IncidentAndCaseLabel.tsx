import { Label } from './ui/label'

export default function IncidentAndCaseLabel({ text }: { text: string }) {
  return <Label className='text-xl mb-4 font-semibold'>{text}</Label>
}
