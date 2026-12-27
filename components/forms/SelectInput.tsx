import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectLabel,
  SelectGroup,
} from '@/components/ui/select'
import type { SelectOption } from '@/types'

interface SelectInputProps {
  id: string
  name?: string
  placeholder: string
  options: SelectOption[]
  value?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  label?: string
}

const selectClass =
  'w-full focus-visible:border-emerald-600 focus-visible:ring-emerald-600/20 [&:not([data-placeholder])]:border-emerald-600/50 [&:not([data-placeholder])]:bg-emerald-50/20'

export default function SelectInput({
  id,
  name,
  placeholder,
  options,
  value,
  onValueChange,
  disabled,
  label,
}: SelectInputProps) {
  return (
    <Select
      name={name}
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      <SelectTrigger
        id={id}
        className={selectClass}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {label && <SelectLabel>{label}</SelectLabel>}
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
