// src/composables/Events/useEventStepper.ts
import { ref, computed, watch } from 'vue'
import { EventServices } from '@/services/Events/eventService'
import type { EventBookingResponse, EventCreateRequest } from '@/types/Events/Event-Create'
import type { EventType } from '@/types/Events/events-type'
import type { EquipamentItem, SelectedQty } from '@/types/Events/EquipamentItem'
import { useRouter } from 'vue-router'

export function useEventStepper() {
  const activeStep = ref(1)
  const isSubmitting = ref(false)
  const isFinished = ref(false)
  const eventType = ref<EventType[]>([])
  const equipamentItem = ref<EquipamentItem[]>([])

  const router = useRouter()

  const form = ref({
    date: undefined as string | undefined,
    guests: 2,
    startTime: '',
    endTime: '',
    eventType: '',
    selectedScreen: null as number | null,
    equipmentQuantities: [] as Array<{ id: number; quantity: number }>,
    name: '',
    phone: '',
    note: '',
  })

  // --- Lógica de persistencia ---
  const loadPersistedData = () => {
    const savedForm = sessionStorage.getItem('cuina_event_form')
    const savedStep = sessionStorage.getItem('cuina_event_step')
    const savedFinished = sessionStorage.getItem('cuina_is_finished')

    if (savedForm) form.value = JSON.parse(savedForm)
    if (savedStep) activeStep.value = parseInt(savedStep)
    if (savedFinished === 'true') isFinished.value = true
  }

  const persistData = () => {
    watch(
      form,
      (newForm) => {
        sessionStorage.setItem('cuina_event_form', JSON.stringify(newForm))
      },
      { deep: true },
    )

    watch(activeStep, (newStep) => {
      sessionStorage.setItem('cuina_event_step', newStep.toString())
    })
  }

  // Función para calcular hora actual redondeada
  const getCurrentRoundedTime = () => {
    const now = new Date()
    const minutes = now.getMinutes()
    const hours = now.getHours()

    let roundedMinutes = 30
    let roundedHours = hours

    if (minutes <= 30) {
      roundedMinutes = 30
    } else {
      roundedMinutes = 0
      roundedHours = hours + 1
    }

    // Si es después de las 22:30, usar 9:00
    if (roundedHours >= 23 || (roundedHours === 22 && roundedMinutes === 30)) {
      return '09:00'
    }

    return `${roundedHours.toString().padStart(2, '0')}:${roundedMinutes.toString().padStart(2, '0')}`
  }

  // Función para verificar si es hoy
  const isToday = (dateString: string) => {
    const now = new Date()
    // Creamos la fecha a partir del string pero forzamos que sea local
    // split('-') evita que JS lo trate como UTC
    const [year = 0, month = 0, day = 0] = dateString.split('-').map(Number)
    const selectedDate = new Date(year, month - 1, day)

    return (
      now.getFullYear() === selectedDate.getFullYear() &&
      now.getMonth() === selectedDate.getMonth() &&
      now.getDate() === selectedDate.getDate()
    )
  }

  // Función para verificar si es fecha futura

  // Watch para cuando cambia la fecha - SOLUCIÓN CORREGIDA
  // Dentro del watch de form.value.date
  watch(
    () => form.value.date,
    (newDate, oldDate) => {
      if (!newDate) return

      // Solo inicializar si cambia la fecha o si no hay horas establecidas
      if (newDate !== oldDate || (!form.value.startTime && !form.value.endTime)) {
        if (isToday(newDate)) {
          const start = getCurrentRoundedTime()
          form.value.startTime = start

          // CALCULAR CIERRE (2 horas después)
          const [h = 0, m = 0] = start.split(':').map(Number)
          const endH = h + 2
          if (endH >= 23) {
            form.value.endTime = '23:00'
          } else {
            form.value.endTime = `${endH.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
          }
        } else {
          // FECHA FUTURA
          form.value.startTime = '09:00'
          form.value.endTime = '11:00'
    
        }
      }
    },
  )
  const updateEndTimeAuto = (startTime: string) => {
    if (!startTime) return
    const [hours = 0, minutes = 0] = startTime.split(':').map(Number)
    let totalMinutes = hours * 60 + minutes + 120
    const maxiMinutes = 1410
    if (totalMinutes > maxiMinutes) totalMinutes = maxiMinutes
    const endH = Math.floor(totalMinutes / 60)
    const endM = totalMinutes % 60
    form.value.endTime = `${endH.toString().padStart(2, '0')}:${endM === 0 ? '00' : '30'}`
  }

  // --- Validaciones ---
  const isStepValid = computed(() => {
    switch (activeStep.value) {
      case 1:
        return !!form.value.date && !!form.value.startTime && !!form.value.endTime
      case 2:
        return form.value.eventType !== ''
      case 3:
        return true // Equipamiento opcional suele ser mejor UX
      case 4:
        return form.value.name.trim().length > 2 && form.value.phone.length >= 8
      default:
        return false
    }
  })

  const handleConfirm = async (): Promise<EventBookingResponse | null> => {
    isSubmitting.value = true
    try {
      // Usamos un objeto temporal para acumular cantidades
      const dynamicCheckList: Record<string, number> = {}

      form.value.equipmentQuantities.forEach((selection: SelectedQty) => {
        let finalName = ''

        // 1. Determinar el nombre correcto
        if (selection.name) {
          // Normalizamos: quitamos espacios extra y aseguramos que diga "Pantalla " con espacio
          const cleanName = selection.name.replace('Pantalla', '').trim()
          finalName = `Pantalla ${cleanName}`
        } else {
          const item = equipamentItem.value.find((i) => i.id === selection.id)
          if (item) finalName = item.name
        }

        // 2. AGREGAR O SUMAR (Aquí está la magia)
        if (finalName) {
          const currentQty = dynamicCheckList[finalName] ?? 0
          dynamicCheckList[finalName] = currentQty + selection.quantity
        }
      })

      const payload: EventCreateRequest = {
        name: form.value.name,
        phone: `591${form.value.phone}`,
        amount: 0,
        event: form.value.eventType,
        date: form.value.date || '',
        check_list: dynamicCheckList, // Aquí ya va todo sumado y sin repetidos
        amount_guests: form.value.guests,
        start_time:
          form.value.startTime.length === 5 ? `${form.value.startTime}:00` : form.value.startTime,
        end_time: form.value.endTime.length === 5 ? `${form.value.endTime}:00` : form.value.endTime,
      }

      const response = await EventServices.storeEvent(payload)
      isFinished.value = true
      sessionStorage.setItem('cuina_is_finished', 'true')
      return response
    } catch (error) {
      console.error('Error:', error)
      return null
    } finally {
      isSubmitting.value = false
    }
  }

  const resetStepper = () => {
    sessionStorage.removeItem('cuina_event_form')
    sessionStorage.removeItem('cuina_event_step')
    sessionStorage.removeItem('cuina_is_finished')
    router.replace('/')

    isFinished.value = false
    activeStep.value = 1
    form.value = {
      date: undefined,
      guests: 2,
      startTime: '',
      endTime: '',
      eventType: '',
      selectedScreen: null,
      equipmentQuantities: [],
      name: '',
      phone: '',
      note: '',
    }
  }

  return {
    form,
    activeStep,
    isSubmitting,
    isFinished,
    isStepValid,
    eventType,
    equipamentItem,
    handleConfirm,
    updateEndTimeAuto,
    loadPersistedData,
    persistData,
    resetStepper,
  }
}
