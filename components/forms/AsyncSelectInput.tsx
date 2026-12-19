import type { SelectOption } from '@/types'
import SelectInput from './SelectInput'

interface AsyncSelectInputProps {
  id: string
  name?: string
  placeholder: string
  optionsPromise: Promise<SelectOption[]>
}

export default async function AsyncSelectInput({
  optionsPromise,
  ...props
}: AsyncSelectInputProps) {
  const options = await optionsPromise

  return (
    <SelectInput
      options={options}
      {...props}
    />
  )
}
