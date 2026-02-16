<template>
  <div class="flex justify-center w-full">
    <div class="grid grid-cols-2 gap-4 w-full max-w-sm relative">
      <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-[1px] bg-stone-100 hidden md:block">
      </div>

      <div class="flex flex-col gap-2">
        <label class="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 ml-1">
          Llegada
        </label>
        <div class="relative group">
          <select
            :value="startTime"
            @change="updateStart(($event.target as HTMLSelectElement).value)"
            class="w-full bg-stone-100/50 border border-stone-200 rounded-xl py-2 px-4 text-sm text-stone-900 appearance-none outline-none transition-all cursor-pointer
                   hover:border-primary
                   focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10">
            <option value="" disabled>--:--</option>
            <option v-for="time in timeSlots" :key="time" :value="time">
              {{ time }}
            </option>
          </select>
          <div
            class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-primary group-hover:text-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-2">
        <label class="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 ml-1">
          Cierre
        </label>
        <div class="relative group">
          <select
            :value="endTime"
            @change="$emit('update:endTime', ($event.target as HTMLSelectElement).value)"
            class="w-full bg-stone-100/50 border border-stone-200 rounded-xl py-2 px-4 text-sm text-stone-900 appearance-none outline-none transition-all cursor-pointer
                   hover:border-primary
                   focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10">
            <option value="" disabled>--:--</option>
            <option v-for="time in filteredEndSlots" :key="time" :value="time">
              {{ time }}
            </option>
          </select>
          <div
            class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-primary group-hover:text-primary transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  startTime: string
  endTime: string
  selectedDate: string
}>()

const emit = defineEmits(['update:startTime', 'update:endTime'])

// 1. Generar todos los slots posibles (9:00 a 23:00)
const allTimeSlots = computed(() => {
  const slots = []
  for (let hour = 9; hour <= 23; hour++) {
    for (const min of ['00', '30']) {
      const time = `${hour.toString().padStart(2, '0')}:${min}`
      if (time !== '23:30') slots.push(time)
    }
  }
  return slots
})

// 2. Slots de inicio (Llegada)
const timeSlots = computed(() => {
  if (!props.selectedDate) return []

  const now = new Date()

  // SOLUCIÓN AL DESFASE: Extraer año, mes y día manualmente
  // props.selectedDate viene como "2026-02-10"
  const [year = 0, month = 0, day] = props.selectedDate.split('-').map(Number)

  // Crear objeto fecha en hora LOCAL (mes es 0-indexed en JS, por eso -1)
  const selected = new Date(year, month - 1, day)
  selected.setHours(0, 0, 0, 0)

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const isToday = selected.getTime() === today.getTime()

  if (isToday) {
    // FILTRAR PARA HOY: Solo mostrar horas que no han pasado
    const currentHour = now.getHours()
    const currentMinute = now.getMinutes()

    return allTimeSlots.value.filter(time => {
      const [h = 0, m = 0] = time.split(':').map(Number)
      // Retorna true si la hora es mayor a la actual
      // O si la hora es igual pero los minutos son mayores/iguales
      return h > currentHour || (h === currentHour && m >= currentMinute)
    })
  }

  // PARA CUALQUIER OTRA FECHA (FUTURA): Mostrar todo
  return allTimeSlots.value
})

// 3. Slots de cierre (mínimo 30min después de inicio)
const filteredEndSlots = computed(() => {
  if (!props.startTime) return []
  const startIndex = allTimeSlots.value.indexOf(props.startTime)
  return allTimeSlots.value.slice(startIndex + 1)
})

const updateStart = (newStart: string) => {
  if (!newStart) return
  emit('update:startTime', newStart)

  // El Composable ya tiene lógica, pero aquí forzamos el refresco visual de +2 horas
  const startIndex = allTimeSlots.value.indexOf(newStart)
  if (startIndex >= 0) {
    // 4 slots = 2 horas (porque van de 30 en 30 min)
    const endIndex = Math.min(startIndex + 4, allTimeSlots.value.length - 1)
    emit('update:endTime', allTimeSlots.value[endIndex])
  }
}
</script>
