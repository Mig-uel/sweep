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
import type {
  District,
  DistrictWithBoroughOption,
  SelectOption,
  CameraType,
} from '@/types'
import { Plus } from 'lucide-react'
import { useState } from 'react'

interface AddCamerModalProps {
  districts: District[]
  cameraTypes: CameraType[]
}

const cameraBoroOptions: SelectOption[] = [
  { label: 'Manhattan', value: 'Manhattan' },
  { label: 'Brooklyn', value: 'Brooklyn' },
  { label: 'Queens', value: 'Queens' },
  { label: 'Bronx', value: 'Bronx' },
  { label: 'Staten Island', value: 'Staten Island' },
]

export default function AddCameraModal({
  districts,
  cameraTypes,
}: AddCamerModalProps) {
  const [open, setOpen] = useState(false)
  const [cameraBoro, setCameraBoro] = useState('')
  const [cameraType, setCameraType] = useState('')
  const [districtId, setDistrictId] = useState('')

  const districtOptions: DistrictWithBoroughOption[] = districts
    .filter((d) => d.borough?.toLowerCase() === cameraBoro.toLowerCase())
    .map((d) => ({
      label: d.name ?? d.id,
      value: d.id,
    }))

  const handleBoroughChange = (value: string) => {
    setCameraBoro(value)
    setDistrictId('')
    setCameraType('')
  }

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
            <Field>
              <Label>Camera Boro</Label>
              <SelectInput
                id='camera-boro'
                name='camera-boro'
                placeholder='Select Camera Boro'
                options={cameraBoroOptions}
                label='Camera Boro'
                onValueChange={handleBoroughChange}
                value={cameraBoro}
              />
            </Field>

            <>
              <Field className='flex flex-row'>
                <div>
                  <Label
                    htmlFor='camera-type'
                    className='mb-2'
                  >
                    Camera Type
                  </Label>
                  <SelectInput
                    id='camera-type'
                    name='camera-type'
                    placeholder='Select Camera Type'
                    options={cameraTypes.map((ct) => ({
                      label: ct.name,
                      value: ct.id,
                    }))}
                    label='Camera Type'
                    disabled={!cameraBoro}
                    onValueChange={setCameraType}
                    value={cameraType}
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
                    options={districtOptions}
                    label={cameraBoro}
                    disabled={!cameraBoro}
                    onValueChange={setDistrictId}
                    value={districtId}
                  />
                </div>
              </Field>

              <Field>
                <Label>Camera Name</Label>
                <Input
                  type='text'
                  placeholder='Enter camera name'
                  disabled={!cameraBoro}
                />
              </Field>
            </>
          </FieldGroup>
        </DialogContent>
      </form>
    </Dialog>
  )
}
