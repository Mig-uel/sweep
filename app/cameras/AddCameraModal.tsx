'use client'

import SelectInput from '@/components/forms/SelectInput'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldGroup } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { SelectOption } from '@/types'
import { Plus } from 'lucide-react'
import { useState } from 'react'

interface AddCamerModalProps {
  districts: SelectOption[]
}

export default function AddCameraModal({ districts }: AddCamerModalProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
    >
      <form>
        <DialogTrigger asChild>
          <Button className='bg-emerald-700 text-white hover:bg-emerald-800'>
            <Plus data-icon='inline-start' />
            Add Camera
          </Button>
        </DialogTrigger>

        <DialogContent className='sm:max-w-md'>
          <DialogHeader>
            <DialogTitle>Add Camera</DialogTitle>
            <DialogDescription>
              Add a new camera to DSNY CIU&apos;s surveillance fleet.
            </DialogDescription>
          </DialogHeader>

          {/* Your form goes here; call setOpen(false) after saving */}
          <FieldGroup>
            <Field className='flex flex-row'>
              <div>
                <Label
                  htmlFor='camera-type'
                  className='mb-2'
                >
                  Camera Type
                </Label>
                <Input
                  id='camera-type'
                  name='camera-type'
                  type='text'
                  placeholder='Enter camera type'
                />
              </div>
              <div>
                <Label
                  htmlFor='district'
                  className='mb-2'
                >
                  District
                </Label>
                <SelectInput
                  id='district'
                  name='district'
                  placeholder='Select District'
                  options={districts}
                />
              </div>
            </Field>

            <Field>
              <Label>Camera Name</Label>
              <Input
                type='text'
                placeholder='Enter camera name'
              />
            </Field>
          </FieldGroup>
        </DialogContent>
      </form>
    </Dialog>
  )
}
