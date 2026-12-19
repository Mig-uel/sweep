import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { getDistricts } from '@/lib/supabase/db'
import { ImagePlus, Video } from 'lucide-react'
import { Suspense } from 'react'
import AsyncSelectInput from './forms/AsyncSelectInput'
import SelectSkeleton from './skeletons/SelectSkeleton'

const inputClass =
  'focus-visible:border-emerald-600 focus-visible:ring-emerald-600/20 [&:not(:placeholder-shown)]:border-emerald-600/50 [&:not(:placeholder-shown)]:bg-emerald-50/20'

const selectClass =
  'w-full focus-visible:border-emerald-600 focus-visible:ring-emerald-600/20 [&:not([data-placeholder])]:border-emerald-600/50 [&:not([data-placeholder])]:bg-emerald-50/20'

// TODO: Implement form submission logic and validation
export default function CreateCaseForm() {
  const districtsPromise = getDistricts().then((rows) =>
    rows.map((i) => ({ value: i.id, label: i.id })),
  )

  return (
    <form className='space-y-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm'>
      {/* Header */}
      <div className='flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4'>
        <div>
          <h2 className='text-lg font-semibold text-slate-900'>New Incident</h2>
          <p className='text-xs text-slate-500'>
            Incident number will be auto-generated when submitted.
          </p>
        </div>
        <span className='rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500'>
          ID: Auto-generated
        </span>
      </div>

      {/* 1. Incident & Camera */}
      <section className='space-y-4'>
        <h3 className='text-sm font-semibold text-slate-700'>
          Incident & Camera
        </h3>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <div className='space-y-2'>
            <Label htmlFor='district'>District</Label>
            <Suspense fallback={<SelectSkeleton />}>
              <AsyncSelectInput
                id='district'
                name='district'
                placeholder='Select District'
                optionsPromise={districtsPromise}
              />
            </Suspense>
          </div>

          <div className='space-y-2'>
            <Label htmlFor='camera'>Camera Serial</Label>
            <Select>
              <SelectTrigger
                id='camera'
                className={selectClass}
              >
                <SelectValue placeholder='Select camera' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='DSNY-BX01-11C'>DSNY-BX01-11C</SelectItem>
                <SelectItem value='DSNY-BK02-04A'>DSNY-BK02-04A</SelectItem>
                <SelectItem value='DSNY-QN05-09B'>DSNY-QN05-09B</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className='space-y-2'>
            <Label htmlFor='dump_date'>Date of Dumping</Label>
            <Input
              id='dump_date'
              type='date'
              className='focus-visible:border-emerald-600 focus-visible:ring-emerald-600/20'
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='dump_time'>Time of Dumping</Label>
            <Input
              id='dump_time'
              type='time'
              className='focus-visible:border-emerald-600 focus-visible:ring-emerald-600/20'
            />
          </div>
        </div>

        <div className='space-y-2'>
          <Label htmlFor='location'>Location of Dumping</Label>
          <Input
            id='location'
            placeholder='e.g., E 161st St & Grand Concourse'
            className={inputClass}
          />
        </div>
      </section>

      {/* 2. Vehicle Info */}
      <section className='space-y-4'>
        <h3 className='text-sm font-semibold text-slate-700'>Vehicle Info</h3>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <div className='space-y-2'>
            <Label htmlFor='license_plate'>License Plate</Label>
            <Input
              id='license_plate'
              placeholder='e.g., ABC-1234'
              className={`uppercase ${inputClass}`}
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='plate_type'>Plate Type</Label>
            <Select>
              <SelectTrigger
                id='plate_type'
                className={selectClass}
              >
                <SelectValue placeholder='Select plate type' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='passenger'>Passenger</SelectItem>
                <SelectItem value='commercial'>Commercial</SelectItem>
                <SelectItem value='livery'>Livery / TLC</SelectItem>
                <SelectItem value='taxi'>Taxi</SelectItem>
                <SelectItem value='other'>Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* 3. Dumping Details */}
      <section className='space-y-4'>
        <h3 className='text-sm font-semibold text-slate-700'>
          Dumping Details
        </h3>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-4'>
          <div className='space-y-2 sm:col-span-1'>
            <Label htmlFor='cyd_amount'>CYD Amount</Label>
            <Input
              id='cyd_amount'
              type='number'
              min='0'
              step='0.1'
              placeholder='e.g., 2.5'
              className={inputClass}
            />
          </div>

          <div className='space-y-2 sm:col-span-3'>
            <Label htmlFor='description'>Description of What Was Dumped</Label>
            <Textarea
              id='description'
              rows={3}
              placeholder='e.g., 12 black contractor bags containing construction debris...'
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* 4. Council Member */}
      <section className='space-y-4'>
        <h3 className='text-sm font-semibold text-slate-700'>Council Member</h3>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <div className='space-y-2'>
            <Label htmlFor='council_member_name'>Council Member Name</Label>
            <Input
              id='council_member_name'
              placeholder='e.g., Jane Doe'
              className={inputClass}
            />
          </div>

          <div className='space-y-2'>
            <Label htmlFor='council_member_district'>
              Council District Number
            </Label>
            <Input
              id='council_member_district'
              type='number'
              min='1'
              placeholder='e.g., 17'
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* 5. Evidence */}
      <section className='space-y-4'>
        <h3 className='text-sm font-semibold text-slate-700'>Evidence</h3>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <label className='flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-center transition hover:border-emerald-600/50 hover:bg-emerald-50/30'>
            <ImagePlus className='h-5 w-5 text-slate-500' />
            <span className='text-sm font-medium text-slate-700'>
              Attach Photos
            </span>
            <span className='text-xs text-slate-500'>
              JPG, PNG, WEBP (multiple allowed)
            </span>
            <input
              type='file'
              accept='image/*'
              multiple
              className='hidden'
            />
          </label>

          <label className='flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-5 text-center transition hover:border-emerald-600/50 hover:bg-emerald-50/30'>
            <Video className='h-5 w-5 text-slate-500' />
            <span className='text-sm font-medium text-slate-700'>
              Attach Videos
            </span>
            <span className='text-xs text-slate-500'>
              MP4, MOV (multiple allowed)
            </span>
            <input
              type='file'
              accept='video/*'
              multiple
              className='hidden'
            />
          </label>
        </div>
      </section>

      {/* Actions */}
      <div className='flex items-center justify-end gap-3 border-t border-slate-100 pt-4'>
        <Button
          type='button'
          variant='outline'
        >
          Clear
        </Button>
        <Button
          type='button'
          className='bg-emerald-700 text-white hover:bg-emerald-800'
        >
          Create Case
        </Button>
      </div>
    </form>
  )
}
