import { ref, computed } from 'vue'
import { bookingService } from '@/services/linktree/bookingService'
import type { BookingRequest, BookingResponse } from '@/types/Linktree/Booking-interfaceRequest'
import axios from 'axios'

export function useReservation() {
  const isSubmitting = ref(false)
  const activeStep = ref(1)

  const form = ref({
    guests: 2,
    date: null as string | null,
    time: null as string | null,
    customer: { name: '', phone: '', note: '' },
  })

  const generateReferenceCode = (fullName: string): string => {
    // 1. Limpiamos espacios y dividimos
    const names = fullName.trim().split(/\s+/)
    let initials = 'CN' // Valor por defecto

    if (names.length >= 2) {
      // Tomamos primera letra del primer nombre y primera del último
      const firstInitial = names[0]?.[0] || 'X'
      const lastInitial = names[names.length - 1]?.[0] || 'X'
      initials = (firstInitial + lastInitial).toUpperCase()
    } else if (names.length === 1 && names[0] && names[0].length > 0) {
      // Si solo puso un nombre, tomamos las dos primeras letras
      initials = names[0].substring(0, 2).toUpperCase()
    } else {
      initials = 'XX'
    }

    // Aseguramos que siempre sean 2 letras (por si puso un nombre de una sola letra)
    if (initials.length < 2) initials = initials.padEnd(2, 'X')

    // 2. Generar 3 números aleatorios
    const randomNumbers = Math.floor(100 + Math.random() * 900).toString() // Genera de 100 a 999

    // Resultado: CN-JP502 (Exactamente 5 caracteres tras el guion)
    return `${initials}${randomNumbers}`
  }

  const isStepValid = computed(() => {
    if (activeStep.value === 1) return form.value.guests > 0
    if (activeStep.value === 2) return !!form.value.date
    if (activeStep.value === 3) return !!form.value.time
    if (activeStep.value === 4)
      return form.value.customer.name.length > 2 && form.value.customer.phone.length >= 8
    return false
  })

  const formattedDateShort = computed(() => {
    if (!form.value.date) return ''
    const date = new Date(form.value.date + 'T00:00:00')
    return date
      .toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
      .replace('.', '')
      .toUpperCase()
  })

  const autoNext = (next: number) => {
    setTimeout(() => {
      activeStep.value = next
    }, 700)
  }

  const handleConfirmBooking = async (): Promise<BookingResponse | undefined> => {
    // 1. Guardas de seguridad iniciales
    if (isSubmitting.value) return

    const { date, time, customer } = form.value
    if (!date || !time || !customer.name) return

    isSubmitting.value = true

    // 2. Preparación de datos (Payload)
    const cleanTime = time.length === 5 ? `${time}:00` : time

    const playLoad: BookingRequest = {
      customer_name: customer.name.trim(),
      phone_number: customer.phone.trim(),
      guest_count: Number(form.value.guests),
      booking_date: date,
      booking_time: cleanTime,
      notes: customer.note || '',
      codigo: generateReferenceCode(customer.name),
    }

    console.log('Enviando Payload:', playLoad)

    try {
      const responseData = await bookingService.createBooking(playLoad)
      return responseData
    } catch (error: unknown) {
      // 3. Manejo de errores estricto sin 'any'
      if (axios.isAxiosError(error)) {
        // Si el servidor es Laravel/PHP, el error detallado suele venir en error.response?.data
        console.error('Error del Servidor (500):', error.response?.data)

        // Opcional: Lanzar un error con el mensaje que viene del backend
        const serverMessage =
          error.response?.data?.message || 'Error interno en el servidor de reservas'
        throw new Error(serverMessage)
      }

      if (error instanceof Error) {
        console.error('Error de aplicación:', error.message)
        throw error
      }

      throw new Error('Ocurrió un error desconocido')
    } finally {
      isSubmitting.value = false
    }
  }
  return {
    form,
    activeStep,
    isSubmitting,
    isStepValid,
    formattedDateShort,
    autoNext,
    handleConfirmBooking,
  }
}
