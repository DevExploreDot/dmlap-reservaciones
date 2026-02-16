<template>
  <div class="space-y-4">
    <div class="flex items-center justify-between pt-1">
      <div class="flex flex-col text-left">
        <span class="text-[10px] form-label-booking uppercase tracking-ultra-wide text-primary">
          {{ currentMonthName }}
        </span>
      </div>

      <button
        @click="showFullCalendar = !showFullCalendar"
        type="button"
        class="group flex items-center gap-2 px-3 py-1.5 rounded-full border border-stone-400 bg-white hover:border-primary transition-all duration-300"
      >
        <Icon
          :icon="showFullCalendar ? 'lucide:x' : 'lucide:calendar'"
          class="w-3.5 h-3.5 text-stone-600 group-hover:text-primary"
        />
        <span
          class="text-[8px] font-bold uppercase tracking-widest text-stone-600 group-hover:text-primary"
        >
          {{ showFullCalendar ? 'Cerrar' : 'Calendario' }}
        </span>
      </button>
    </div>

    <div v-if="!showFullCalendar" class="relative w-full overflow-hidden scroll-container-wrapper">
  <div
    class="flex overflow-x-auto gap-2 py-4 px-4 snap-x scroll-smooth scrollbar-on-hover"
    :class="[onlySaturdays ? 'justify-center' : '']"
    ref="scrollContainer"
  >
    <button
      v-for="d in timelineDays"
      :key="d.dateString"
      @click="selectDate(d.dateString!)"
      type="button"
      :class="[
        'flex-shrink-0 w-14 h-14 rounded-full flex flex-col items-center justify-center transition-all duration-500 snap-center border outline-none',
        modelValue === d.dateString
          ? 'bg-primary border-primary text-white shadow-lg -translate-y-1'
          : 'bg-white border-stone-300/60 text-stone-900 hover:border-primary hover:text-stone-900 shadow-sm',
      ]"
    >
      <span class="text-[7px] font-bold uppercase tracking-ultra-wide mb-1">{{
        d.weekday
      }}</span>
      <span class="text-lg font-serif italic leading-none">{{ d.dayNumber }}</span>

      <div v-if="modelValue === d.dateString" class="mt-1 w-1 h-1 bg-white rounded-full"></div>
    </button>
    <div v-if="!onlySaturdays" class="flex-shrink-0 w-4"></div>
  </div>
</div>

    <Transition name="calendar-slide">
      <div v-if="showFullCalendar" class="w-full px-2 flex justify-center py-2">
        <div class="rounded-[2rem] p-4 w-full max-w-sm flex justify-center">
          <DatePicker
            v-model="calendarDate"
            inline
            :min-date="today"
            :disabled-days="disabledDaysArray"
            class="luxury-calendar-mini"
          />
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Icon } from '@iconify/vue'
import DatePicker from 'primevue/datepicker'

const props = defineProps({
  modelValue: String,
  onlySaturdays: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['update:modelValue'])

const today = new Date()
const showFullCalendar = ref(false)
const scrollContainer = ref<HTMLElement | null>(null)
const calendarDate = ref(props.modelValue ? new Date(props.modelValue + 'T12:00:00') : null)

const timelineDays = computed(() => {
  const days = []
  const limit = props.onlySaturdays ? 60 : 21
  for (let i = 0; i < limit; i++) {
    const d = new Date()
    d.setDate(today.getDate() + i)
    // Si onlySaturdays es true, saltamos si no es sábado (6)
    if (props.onlySaturdays && d.getDay() !== 6) continue
    days.push({
      dayNumber: d.getDate(),
      weekday: d.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', ''),
      dateString: d.toISOString().split('T')[0],
      month: d.toLocaleDateString('es-ES', { month: 'long' }),
    })
    // En modo Brunch solo mostramos los próximos 8 sábados (2 meses)
    if (props.onlySaturdays && days.length >= 8) break
  }
  return days
})

const disabledDaysArray = computed(() => {
  return props.onlySaturdays ? [0, 1, 2, 3, 4, 5] : []
})

const currentMonthName = computed(() => {
  if (showFullCalendar.value && calendarDate.value) {
    return calendarDate.value.toLocaleDateString('es-ES', { month: 'long' })
  }
  const activeDate = props.modelValue ? new Date(props.modelValue + 'T12:00:00') : today
  return activeDate.toLocaleDateString('es-ES', { month: 'long' })
})

const selectDate = (dateStr: string) => {
  emit('update:modelValue', dateStr)
}
watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal) {
      const synceDate = new Date(newVal + 'T12:00:00')
      if (!calendarDate.value || calendarDate.value.getTime() !== synceDate.getTime()) {
        calendarDate.value = synceDate
      }
    }
  },
  { immediate: true },
)
watch(calendarDate, (newVal) => {
  if (newVal instanceof Date) {
    const dateStr = newVal.toISOString().split('T')[0]
    if (dateStr !== props.modelValue) {
      emit('update:modelValue', dateStr)
    }
  }
})
</script>

<style scoped>
/* Scrollbar configuración base */
.scrollbar-on-hover::-webkit-scrollbar {
  height: 6px;
}

.scrollbar-on-hover::-webkit-scrollbar-track {
  background: transparent;
  border-radius: 10px;
  transition: background 0.3s ease;
}

.scrollbar-on-hover::-webkit-scrollbar-thumb {
  background: transparent;
  border-radius: 10px;
  transition: background 0.3s ease;
}

/* 🆕 HOVER EN EL CONTENEDOR PADRE (.scroll-container-wrapper) ACTIVA EL SCROLLBAR */
.scroll-container-wrapper:hover .scrollbar-on-hover::-webkit-scrollbar-track {
  background: #F5F5F4;
}

.scroll-container-wrapper:hover .scrollbar-on-hover::-webkit-scrollbar-thumb {
  background: #D6D3D1;
}

.scroll-container-wrapper:hover .scrollbar-on-hover::-webkit-scrollbar-thumb:hover {
  background: #C27B2E;
}

/* Firefox */
.scrollbar-on-hover {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
  transition: scrollbar-color 0.3s ease;
}

.scroll-container-wrapper:hover .scrollbar-on-hover {
  scrollbar-color: #D6D3D1 #F5F5F4;
}

.font-serif {
  font-family: 'Playfair Display', serif;
}

/* 2. Animación de transición del calendario */
.calendar-slide-enter-active,
.calendar-slide-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.calendar-slide-enter-from,
.calendar-slide-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

/* 3. RESET TOTAL DE PRIMEVUE V4 (Adiós Verde) */
:deep(.luxury-calendar-mini) {
  /* Variables de colores para forzar el tema Negro/Dorado */
  --p-datepicker-header-background: transparent;
  --p-datepicker-background: transparent;
  --p-datepicker-border-color: transparent;

  /* Color del día seleccionado (Negro) */
  --p-datepicker-date-selected-background: #1c1917 !important;
  --p-datepicker-date-selected-color: #ffffff !important;

  /* Color del hover */
  --p-datepicker-date-hover-background: #f5f5f4 !important;
  --p-datepicker-date-hover-color: #1c1917 !important;

  /* Color del "Hoy" (Dorado) */
  --p-datepicker-today-color: #c27b2e !important;

  /* Color de enfoque (Focus) */
  --p-datepicker-date-focus-ring-color: rgba(194, 123, 46, 0.2) !important;
}

/* 4. SOBREESCRITURA DE CLASES (Para asegurar que no quede verde) */

/* El círculo del día seleccionado */
:deep(.p-datepicker-date-selected) {
  background-color: #1c1917 !important;
  color: #ffffff !important;
}

/* El círculo de hoy */
:deep(.p-datepicker-today .p-datepicker-date) {
  color: #c27b2e !important;
  font-weight: 800 !important;
  /* Opcional: un borde sutil para hoy */
  box-shadow: inset 0 0 0 1px #c27b2e !important;
}

/* Días que no están en el mes actual */
:deep(.p-datepicker-day-other-month) {
  opacity: 0.3;
}

/* 5. DISEÑO DE CABECERA (Mes y Año) */
:deep(.p-datepicker-header) {
  background: transparent !important;
  border: none !important;
  padding: 0 0 1rem 0 !important;
}

:deep(.p-datepicker-title) {
  font-family: 'Inter', sans-serif !important;
  font-size: 0.75rem !important;
  text-transform: uppercase !important;
  letter-spacing: 0.2em !important;
  font-weight: 800 !important;
  color: #1c1917 !important;
}

/* 6. TAMAÑO Y FORMA DE LOS DÍAS */
:deep(.p-datepicker-day-cell) {
  padding: 2px !important;
}

:deep(.p-datepicker-date) {
  width: 2.2rem !important;
  height: 2.2rem !important;
  border-radius: 50% !important;
  /* Círculos perfectos */
  font-size: 0.8rem !important;
  font-family: 'Inter', sans-serif !important;
  transition: all 0.2s ease !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

/* 7. DÍAS DE LA SEMANA (L M M J V S D) */
:deep(.p-datepicker-weekday) {
  font-size: 0.65rem !important;
  font-weight: 700 !important;
  color: #a8a29e !important;
  /* stone-400 */
  text-transform: uppercase !important;
  padding-bottom: 0.5rem !important;
}

/* Flechas de navegación */
:deep(.p-datepicker-prev-button),
:deep(.p-datepicker-next-button) {
  width: 2rem !important;
  height: 2rem !important;
  color: #78716c !important;
  border-radius: 50% !important;
}

:deep(.p-datepicker-prev-button:hover),
:deep(.p-datepicker-next-button:hover) {
  background: #f5f5f4 !important;
  color: #1c1917 !important;
}
</style>
