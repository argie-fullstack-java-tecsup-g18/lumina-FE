export type SortOption = 'none' | 'az' | 'za' | 'price_asc' | 'price_desc'

export interface SortOptionItem {
  value: SortOption
  label: string
}

export const categories = [
  'Descanso',
  'Bienestar',
  'Mindfulness',
  'Amor propio',
  'Intención',
]

export const jarTypes = [
  'Translúcido mate',
  'Ámbar pulido',
  'Transparente pulido',
]

export const sortOptions: SortOptionItem[] = [
  { value: 'none', label: 'Ninguno' },
  { value: 'az', label: 'A-Z' },
  { value: 'za', label: 'Z-A' },
  { value: 'price_asc', label: 'Precio de menor a mayor' },
  { value: 'price_desc', label: 'Precio de mayor a menor' },
]
