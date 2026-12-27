export interface District {
  id: string
  borough: string
  name: string | null
}

export interface SelectOption {
  value: string
  label: string
}

export interface DistrictWithBoroughOption extends SelectOption {
  borough?: string
}

export interface CameraType {
  id: string
  name: string
}
