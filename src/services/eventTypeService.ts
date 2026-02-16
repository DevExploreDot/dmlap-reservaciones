import type { EventType } from '@/types/EventType-interface'
const mockEventTypes: EventType[] = [
  { id: 1, name: 'cumpleaños' },
  { id: 2, name: 'Reunion familiar' },
  { id: 3, name: 'Cena romantica' },
  { id: 4, name: 'Aniversario' },
  { id: 5, name: 'Otro' },
]
export const eventTypesService = {
  getAll(): Promise<EventType[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockEventTypes), 100)
    })
  },
}
